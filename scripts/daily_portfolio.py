"""Record real public-repository metadata once per Korean calendar day."""
import argparse
from datetime import datetime, timedelta, timezone
import json
import os
from pathlib import Path
import re
import time
import urllib.error
import urllib.parse
import urllib.request

OWNER = 'PUVKID'
KST = timezone(timedelta(hours=9))
NAME = re.compile(r'^[A-Za-z0-9_.-]+$')
SHA = re.compile(r'^[0-9a-f]{40}$')


class GitHub:
    def __init__(self, token=None):
        self.token = token

    def get(self, path):
        if not path.startswith(('/users/PUVKID/repos?', '/repos/PUVKID/')):
            raise ValueError('Only public PUVKID repository metadata is allowed')
        headers = {'Accept': 'application/vnd.github+json',
                   'X-GitHub-Api-Version': '2022-11-28',
                   'User-Agent': 'PUVKID-daily-portfolio'}
        if self.token:
            headers['Authorization'] = 'Bearer ' + self.token
        for attempt in range(3):
            try:
                request = urllib.request.Request('https://api.github.com' + path,
                                                 headers=headers)
                with urllib.request.urlopen(request, timeout=25) as response:
                    return json.load(response)
            except urllib.error.HTTPError as error:
                if error.code not in (429, 500, 502, 503, 504) or attempt == 2:
                    raise RuntimeError(f'GitHub HTTP {error.code}; no report published') from None
            except (TimeoutError, urllib.error.URLError):
                if attempt == 2:
                    raise RuntimeError('GitHub unavailable; no report published') from None
            time.sleep(2 ** attempt)


def public_repositories(api):
    found = {}
    for page in range(1, 21):
        batch = api.get(f'/users/{OWNER}/repos?type=owner&sort=full_name&per_page=100&page={page}')
        if not isinstance(batch, list):
            raise ValueError('Expected repository list')
        for item in batch:
            name = item['name']
            if (item.get('private') is not False or item.get('visibility') != 'public'
                    or item['owner']['login'] != OWNER):
                raise ValueError('Unexpected non-public or non-owned repository')
            if not NAME.fullmatch(name) or name in found:
                raise ValueError('Unexpected repository name or duplicate')
            found[name] = item
        if len(batch) < 100:
            return [found[name] for name in sorted(found, key=str.casefold)
                    if name != OWNER and not found[name].get('fork')
                    and not found[name].get('archived')
                    and not found[name].get('disabled')]
    raise ValueError('Repository pagination exceeded the checked limit')


def find_english_readme(api, name, entries):
    """Check only the English subtree pinned by the observed root tree."""
    english_tree = next((item for item in entries
                         if item['path'] == 'en' and item['type'] == 'tree'), None)
    sha = english_tree.get('sha') if english_tree else None
    if not isinstance(sha, str) or not SHA.fullmatch(sha):
        return False
    try:
        tree = api.get(f'/repos/{OWNER}/{name}/git/trees/{sha}')
    except (RuntimeError, ValueError):
        return False
    if (not isinstance(tree, dict) or tree.get('truncated') is not False
            or tree.get('sha') != sha or not isinstance(tree.get('tree'), list)):
        return False
    return any(isinstance(item, dict) and item.get('path') == 'README.md'
               and item.get('type') == 'blob' and item.get('mode') == '100644'
               for item in tree['tree'])


def collect(api, now, english_readmes=None):
    projects = []
    for repository in public_repositories(api):
        name = repository['name']
        branch = repository['default_branch']
        commit = api.get(f'/repos/{OWNER}/{name}/commits/' + urllib.parse.quote(branch, safe=''))
        head = commit['sha']
        tree_sha = commit['commit']['tree']['sha']
        if not SHA.fullmatch(head) or not SHA.fullmatch(tree_sha):
            raise ValueError('Invalid immutable commit or tree')
        tree = api.get(f'/repos/{OWNER}/{name}/git/trees/{tree_sha}')
        if tree.get('truncated') is not False or tree.get('sha') != tree_sha:
            raise ValueError('Incomplete root tree; no report published')
        entries = tree['tree']
        readmes = sorted(item['path'] for item in entries
                         if item['type'] == 'blob'
                         and item['path'].casefold() == 'readme.md')
        rounds = sorted((item['path'] for item in entries
                         if item['type'] == 'tree'
                         and (re.fullmatch(r'\d+차', item['path'])
                              or item['path'] in ('최종', 'final'))),
                        key=lambda label: (0, int(label[:-1]))
                        if re.fullmatch(r'\d+차', label) else (1, label))
        projects.append({'repository': f'{OWNER}/{name}', 'default_branch': branch,
                         'head': head, 'tree': tree_sha,
                         'commit_url': f'https://github.com/{OWNER}/{name}/commit/{head}',
                         'root_readmes': readmes, 'root_round_folders': rounds})
        if english_readmes is not None and find_english_readme(api, name, entries):
            english_readmes.add(f'{OWNER}/{name}')
    if not projects:
        raise ValueError('No public projects found; no report published')
    return {'schema_version': 1,
            'date_kst': now.astimezone(KST).date().isoformat(),
            'observed_at': now.isoformat(timespec='seconds'),
            'method': 'GitHub REST public metadata and immutable root trees',
            'scope': 'Active owned public repositories; forks, archived repositories and profile excluded',
            'limits': 'Metadata observation only. No code tests, training, local-drive upload, or manuscript review.',
            'projects': projects}


def markdown(report, english=False, english_readmes=()):
    date = report['date_kst']
    rows = [('# Daily Project Status' if english else '# 매일 프로젝트 현황'), '',
            ('[한국어](../../docs/daily.md) · **English**' if english else
             '**한국어** · [English](../en/docs/daily.md)'), '',
            (f'**Observed date: {date} (KST)**' if english else f'**확인 날짜: {date} (한국 시간)**'), '',
            ('GitHub Actions checks public repository heads, root README files and root revision folders.'
             if english else 'GitHub Actions에서 공개 저장소의 최신 커밋·루트 README·차수 폴더를 확인합니다.'), '',
            ('| Project | Observed commit | Root revisions | README |' if english else
             '| 프로젝트 | 확인한 커밋 | 루트 차수 | README |'), '|---|---|---|---|']
    for item in report['projects']:
        full = item['repository']; name = full.split('/')[1]
        folders = item['root_round_folders']
        if english:
            folders = ['Final' if folder in ('최종', 'final') else folder.removesuffix('차')
                       for folder in folders]
        rounds = ', '.join(folders) or '—'
        readme = ('Present' if english else '있음') if item['root_readmes'] else ('Not in root' if english else '루트에 없음')
        project_url = f'https://github.com/{full}'
        if english and full in english_readmes:
            project_url += f'/blob/{item["head"]}/en/README.md'
        rows.append(f'| [{name}]({project_url}) | [{item["head"][:7]}]({item["commit_url"]}) | {rounds} | {readme} |')
    rows += ['', ('**This is an automated metadata check, not a code-test or research-performance result.**'
                  if english else '**자동 현황 기록입니다. 코드 검사 통과나 연구 성과를 뜻하지 않습니다.**'), '',
             ('Only root revision folders are listed; nested research rounds are not exhaustively inspected.'
              if english else '루트 폴더에 있는 차수만 표시하며, 하위 연구 폴더의 모든 차수를 검사하지 않습니다.'), '',
             ('[Operation and limits](daily-automation.md) · [Machine-readable snapshot](../../docs/status/latest.json) · [Daily history](../../docs/status/history)'
              if english else '[동작과 범위](자동게시.md) · [원본 수치](status/latest.json) · [날짜별 기록](status/history)'), '']
    return '\n'.join(rows)


def run(root, api, now):
    if now.tzinfo is None:
        raise ValueError('A timezone-aware observation time is required')
    date = now.astimezone(KST).date().isoformat()
    target = root / f'docs/status/history/{date}.json'
    if target.exists():
        previous = json.loads(target.read_text(encoding='utf-8'))
        if previous.get('schema_version') != 1 or previous.get('date_kst') != date or not previous.get('projects'):
            raise ValueError('Existing daily snapshot is invalid')
        print('Daily snapshot already exists; no duplicate publication.')
        return False
    english_readmes = set()
    report = collect(api, now, english_readmes)
    data = json.dumps(report, ensure_ascii=False, indent=2) + '\n'
    outputs = {f'docs/status/history/{date}.json': data,
               'docs/status/latest.json': data,
               'docs/daily.md': markdown(report),
               'en/docs/daily.md': markdown(report, english=True, english_readmes=english_readmes)}
    # Finish all reads and rendering before touching the report files.
    for relative, text in outputs.items():
        path = root / relative
        if path.is_symlink():
            raise ValueError('Report output must not be a symbolic link')
    for relative, text in outputs.items():
        path = root / relative
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_text(text, encoding='utf-8', newline='\n')
    print(f'Observed {len(report["projects"])} public projects for {date}.')
    return True


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--root', type=Path, default=Path('.'))
    args = parser.parse_args()
    run(args.root.resolve(), GitHub(os.environ.get('GITHUB_TOKEN')),
        datetime.now(timezone.utc))
