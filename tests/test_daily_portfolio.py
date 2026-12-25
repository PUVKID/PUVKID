import importlib.util
from datetime import datetime, timezone
import json
from pathlib import Path
import tempfile
import unittest

SPEC = importlib.util.spec_from_file_location('daily', Path(__file__).parents[1] / 'scripts/daily_portfolio.py')
daily = importlib.util.module_from_spec(SPEC)
SPEC.loader.exec_module(daily)
NOW = datetime(2026, 12, 2, 16, 0, tzinfo=timezone.utc)
HEAD = 'a' * 40
TREE = 'b' * 40


def repo(name='Example-Project', **extra):
    return dict(name=name, private=False, visibility='public', owner={'login': 'PUVKID'},
                fork=False, archived=False, disabled=False, default_branch='main', **extra)


class FakeGitHub:
    def __init__(self, repos=None, truncated=False, failure=False):
        self.repos = [repo()] if repos is None else repos
        self.truncated = truncated
        self.failure = failure
        self.calls = []

    def get(self, path):
        self.calls.append(path)
        if self.failure:
            raise RuntimeError('HTTP 503 fixture')
        if path.startswith('/users/'):
            return self.repos
        if '/commits/' in path:
            return {'sha': HEAD, 'commit': {'tree': {'sha': TREE}}}
        if '/git/trees/' in path:
            return {'sha': TREE, 'truncated': self.truncated,
                    'tree': [{'path': 'README.md', 'type': 'blob'},
                             {'path': '10차', 'type': 'tree'},
                             {'path': '2차', 'type': 'tree'},
                             {'path': '최종', 'type': 'tree'},
                             {'path': 'secret.env', 'type': 'blob'}]}
        raise AssertionError(path)


class ReportingTests(unittest.TestCase):
    def test_immutable_tree_korean_date_and_numeric_round_sort(self):
        api = FakeGitHub()
        report = daily.collect(api, NOW)
        self.assertEqual(report['date_kst'], '2026-12-03')
        self.assertEqual(report['projects'][0]['root_round_folders'], ['2차', '10차', '최종'])
        self.assertEqual(report['projects'][0]['head'], HEAD)
        self.assertTrue(api.calls[-1].endswith(TREE))
        self.assertNotIn('secret.env', json.dumps(report))

    def test_english_link_is_pinned_to_a_verified_file(self):
        class EnglishGitHub(FakeGitHub):
            english_sha = 'c' * 40

            def get(self, path):
                if path.endswith(self.english_sha):
                    self.calls.append(path)
                    return {'sha': self.english_sha, 'truncated': False,
                            'tree': [{'path': 'README.md', 'type': 'blob', 'mode': '100644'}]}
                result = super().get(path)
                if path.endswith(TREE):
                    result['tree'].append({'path': 'en', 'type': 'tree', 'sha': self.english_sha})
                return result

        api = EnglishGitHub()
        english = set()
        report = daily.collect(api, NOW, english)
        self.assertEqual(english, {'PUVKID/Example-Project'})
        self.assertEqual(report, daily.collect(FakeGitHub(), NOW))
        self.assertEqual(sum(call.endswith(api.english_sha) for call in api.calls), 1)
        self.assertIn(f'/blob/{HEAD}/en/README.md)',
                      daily.markdown(report, english=True, english_readmes=english))
        self.assertNotIn('/en/README.md)', daily.markdown(report))
        self.assertIn('[Example-Project](https://github.com/PUVKID/Example-Project)',
                      daily.markdown(report, english=True))

    def test_optional_english_lookup_failure_preserves_root_link(self):
        class Unavailable:
            def get(self, path):
                raise RuntimeError('GitHub HTTP 503')
        found = daily.find_english_readme(Unavailable(), 'Example-Project',
                                        [{'path': 'en', 'type': 'tree', 'sha': 'c' * 40}])
        self.assertFalse(found)

    def test_optional_english_lookup_rejects_incomplete_trees(self):
        class Invalid:
            def get(self, path):
                return {'sha': 'c' * 40, 'truncated': False}
        entries = [{'path': 'en', 'type': 'tree', 'sha': 'c' * 40}]
        self.assertFalse(daily.find_english_readme(Invalid(), 'Example-Project', entries))

    def test_first_observation_then_same_day_is_read_only(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            self.assertTrue(daily.run(root, FakeGitHub(), NOW))
            before = {p.relative_to(root): p.read_bytes() for p in root.rglob('*') if p.is_file()}
            api = FakeGitHub(failure=True)
            self.assertFalse(daily.run(root, api, NOW))
            self.assertEqual(api.calls, [])
            self.assertEqual(before, {p.relative_to(root): p.read_bytes() for p in root.rglob('*') if p.is_file()})
            self.assertEqual(len(before), 4)

    def test_api_failure_or_truncation_writes_nothing(self):
        for api in (FakeGitHub(failure=True), FakeGitHub(truncated=True)):
            with self.subTest(api=api), tempfile.TemporaryDirectory() as tmp:
                with self.assertRaises((RuntimeError, ValueError)):
                    daily.run(Path(tmp), api, NOW)
                self.assertEqual(list(Path(tmp).iterdir()), [])

    def test_private_foreign_duplicate_names_and_empty_result_rejected(self):
        samples = [[dict(repo(), private=True)], [dict(repo(), owner={'login': 'SomeoneElse'})],
                   [repo(), repo()], [repo('../escape')], []]
        for repos in samples:
            with self.subTest(repos=repos), self.assertRaises(ValueError):
                daily.collect(FakeGitHub(repos), NOW)

    def test_profile_forks_archived_and_disabled_are_excluded(self):
        values = [repo(), repo('PUVKID'), dict(repo('Fork'), fork=True),
                  dict(repo('Old'), archived=True), dict(repo('Disabled'), disabled=True)]
        self.assertEqual(len(daily.collect(FakeGitHub(values), NOW)['projects']), 1)

    def test_incomplete_pagination_fails_closed(self):
        class Pages:
            def get(self, path):
                number = int(path.rsplit('page=', 1)[1])
                return [repo(f'R{number}-{n}') for n in range(100)]
        with self.assertRaisesRegex(ValueError, 'pagination'):
            daily.public_repositories(Pages())

    def test_naive_time_and_corrupt_existing_snapshot_rejected(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            with self.assertRaises(ValueError):
                daily.run(root, FakeGitHub(), NOW.replace(tzinfo=None))
            p = root / 'docs/status/history/2026-12-03.json'
            p.parent.mkdir(parents=True)
            p.write_text('{}', encoding='utf-8')
            with self.assertRaises(ValueError):
                daily.run(root, FakeGitHub(), NOW)

    def test_rendered_languages_have_correct_relative_destinations_and_limits(self):
        report = daily.collect(FakeGitHub(), NOW)
        korean, english = daily.markdown(report), daily.markdown(report, english=True)
        self.assertIn('[English](../en/docs/daily.md)', korean)
        self.assertIn('[한국어](../../docs/daily.md)', english)
        self.assertIn('코드 검사 통과나 연구 성과를 뜻하지 않습니다', korean)
        self.assertIn('not a code-test or research-performance result', english)
        self.assertIn('| 2차, 10차, 최종 | 있음 |', korean)
        self.assertIn('| 2, 10, Final | Present |', english)
        self.assertEqual(report['projects'][0]['root_round_folders'], ['2차', '10차', '최종'])
        self.assertIn('[' + HEAD[:7] + ']', korean)


if __name__ == '__main__':
    unittest.main()
