# Full configuration comparison

Baseline: `5ddc03b78b9b52b6b19e9576b7c5daccac326bb0`. This file itself is excluded.

~~~~~diff
diff --git a/.github/publication-calendar.json b/.github/publication-calendar.json
index 0872db6..3ad2f85 100644
--- a/.github/publication-calendar.json
+++ b/.github/publication-calendar.json
@@ -92,6 +92,30 @@
       "date": "2026-12-07",
       "slot": 1,
       "repository": "PUVKID/Balance-Compass-Project"
+    },
+    {
+      "id": "pxe32-33-reviewed-source",
+      "date": "2026-12-08",
+      "slot": 1,
+      "repository": "PUVKID/PXE-Touch-Macro-Project"
+    },
+    {
+      "id": "consumer16-17-closeout",
+      "date": "2026-12-09",
+      "slot": 1,
+      "repository": "PUVKID/Consumer-Response-Transfer-Project"
+    },
+    {
+      "id": "shuckle6-completed-assets",
+      "date": "2026-12-10",
+      "slot": 1,
+      "repository": "PUVKID/PUVKID"
+    },
+    {
+      "id": "cxr15-manager-tools",
+      "date": "2026-12-11",
+      "slot": 1,
+      "repository": "PUVKID/CXR-Privacy-Lab"
     }
   ]
 }
\ No newline at end of file
diff --git a/.github/publication-queue.json b/.github/publication-queue.json
new file mode 100644
index 0000000..08c9bfe
--- /dev/null
+++ b/.github/publication-queue.json
@@ -0,0 +1,13 @@
+{
+  "schema_version": 1,
+  "repository": "PUVKID/PUVKID",
+  "entries": [
+    {
+      "id": "shuckle6-completed-assets",
+      "date": "2026-12-10",
+      "not_before": "2026-12-10T09:00:00+09:00",
+      "payload_commit": "90b06b1082f8993214b989a9a80755c554ddf1a2",
+      "payload_sha256": "11d983e7d0187b98222d4a5490697ae3274890003effb9844411733b52ab14e7"
+    }
+  ]
+}
\ No newline at end of file
diff --git a/.github/workflows/queued-publication.yml b/.github/workflows/queued-publication.yml
new file mode 100644
index 0000000..7799b99
--- /dev/null
+++ b/.github/workflows/queued-publication.yml
@@ -0,0 +1,40 @@
+name: Publish reviewed daily queue
+on:
+  schedule:
+    - cron: '0 0,1 * * *'
+  workflow_dispatch:
+  push:
+    paths:
+      - '.github/workflows/queued-publication.yml'
+      - 'scripts/queued_publication.py'
+      - 'tests/test_queued_publication.py'
+permissions:
+  contents: read
+concurrency:
+  group: reviewed-daily-publication
+  cancel-in-progress: false
+jobs:
+  test:
+    runs-on: ubuntu-latest
+    timeout-minutes: 5
+    steps:
+      - uses: actions/checkout@11d5960a326750d5838078e36cf38b85af677262
+        with:
+          persist-credentials: false
+      - run: python3 -B -m unittest discover -s tests -p test_queued_publication.py -v
+  publish:
+    if: github.event_name == 'schedule' || github.event_name == 'workflow_dispatch'
+    needs: test
+    runs-on: ubuntu-latest
+    timeout-minutes: 15
+    permissions:
+      contents: write
+    steps:
+      - uses: actions/checkout@11d5960a326750d5838078e36cf38b85af677262
+        with:
+          ref: main
+      - name: Apply only due reviewed changes
+        env:
+          GIT_COMMITTER_NAME: github-actions[bot]
+          GIT_COMMITTER_EMAIL: 41898282+github-actions[bot]@users.noreply.github.com
+        run: python3 -B scripts/queued_publication.py --apply
diff --git a/docs/queued-central-backlog.md b/docs/queued-central-backlog.md
new file mode 100644
index 0000000..dc9c92c
--- /dev/null
+++ b/docs/queued-central-backlog.md
@@ -0,0 +1,12 @@
+# 누락 개발 이력 예약 / Verified research and development queue
+
+| Project | Date (09:00 KST) | Scope | Review branch |
+|---|---|---|---|
+| PXE 32·33차 · 부분 문자열과 여러 검색어 / PXE rounds 32–33 substring and multiple-term detection | 2026-12-08 | 363 approved original files; separate round 32 and round 33 validation; no APK, private keys or user-game claims. | [Source](https://github.com/PUVKID/PXE-Touch-Macro-Project/tree/956b9851962506ae7153c4511460a5f6099d254f) |
+| Consumer 16·17차 · 자료 적격성과 연구 마감 / Consumer rounds 16–17 eligibility and closeout | 2026-12-09 | Two verification tools and source-scope aggregates; no new fit; unpublished manuscripts remain private. | [Source](https://github.com/PUVKID/Consumer-Response-Transfer-Project/tree/b6e662c604e5d721384351266d55356070e56e7c) |
+| Shuckle WallPaper 6차 · 완성 배경화면 / Shuckle WallPaper round 6 completed assets | 2026-12-10 | Six completed media files and original usage guide; existing logo, contact layout and prior artwork preserved. | [Source](https://github.com/PUVKID/PUVKID/tree/0eaa5df5d5c481e6950bd23a02886448c9b5ba31) |
+| CXR 15차 · 완성 관리 도구 / CXR round 15 completed manager utilities | 2026-12-11 | Five utility source files only; requires the separate running experiment environment. No final training result, real review ZIP, patient data or weights. | [Source](https://github.com/PUVKID/CXR-Privacy-Lab/tree/2be76dda072520aaa51b6583e229e79d25f1bc43) |
+
+**Daily 09:00 KST; retry 10:00 KST.** Existing allocations remain unchanged. Source preimages and payload hashes must match. Queue registration is not completed scheduled main publication. Original research and running apps remain untouched. No contribution-color guarantee.
+
+[설정 전체 비교 / Full configuration diff](queued-central-backlog-full.md)
diff --git a/scripts/queued_publication.py b/scripts/queued_publication.py
new file mode 100644
index 0000000..63ee671
--- /dev/null
+++ b/scripts/queued_publication.py
@@ -0,0 +1,75 @@
+"""Publish reviewed changes in allocated daily slots; no AI calls or empty commits."""
+from __future__ import annotations
+import argparse,base64,datetime as dt,hashlib,json,os,re,subprocess,urllib.request
+from pathlib import Path,PurePosixPath
+
+KST=dt.timezone(dt.timedelta(hours=9))
+def sha(d):return hashlib.sha256(d).hexdigest()
+def git(*args,input=None):return subprocess.check_output(['git',*args],input=input)
+def safe_path(value):
+ p=PurePosixPath(value)
+ if not value or p.is_absolute() or '..'in p.parts or '\\'in value or ':'in value or value!=p.as_posix() or any(x.lower()=='.git'for x in p.parts):raise ValueError('Unsafe publication path')
+ if value.startswith('.github/') or value.startswith('scripts/queued_publication') or value.startswith('tests/test_queued_publication'):raise ValueError('Payload cannot replace publication controls')
+ return p
+def plan_files(root,payload):
+ result=[];seen=set();total=0
+ if not 0<len(payload['files'])<=1000:raise ValueError('Invalid payload file count')
+ for row in payload['files']:
+  name=row['path'];p=safe_path(name)
+  if name in seen:raise ValueError('Duplicate payload path')
+  seen.add(name);target=root.joinpath(*p.parts)
+  if target.is_symlink() or any(x.is_symlink()for x in target.parents if x!=root.parent):raise ValueError('Symlink publication target')
+  if not target.resolve().is_relative_to(root.resolve()):raise ValueError('Publication escaped repository')
+  d=base64.b64decode(row['content_base64'],validate=True);total+=len(d)
+  if len(d)>5*1024**2 or total>50*1024**2 or sha(d)!=row['sha256']:raise ValueError('Payload bytes mismatch or too large')
+  current=sha(target.read_bytes())if target.is_file()else None
+  if current==row['sha256']:continue
+  if current!=row['before_sha256']:raise ValueError('Concurrent change: '+name)
+  result.append((target,d))
+ return result
+def due_entries(config,calendar,state,now):
+ if not re.fullmatch(r'PUVKID/[A-Za-z0-9_.-]+',config['repository']):raise ValueError('Unapproved repository')
+ if not isinstance(calendar['daily_limit'],int) or not 1<=calendar['daily_limit']<=10000:raise ValueError('Invalid observed daily target')
+ ids=set();slots=set();lookup={}
+ for x in calendar['entries']:
+  key=(x['date'],x['slot'])
+  if x['id']in ids or key in slots or not 1<=x['slot']<=calendar['daily_limit']:raise ValueError('Duplicate allocation or invalid slot')
+  ids.add(x['id']);slots.add(key);lookup[x['id']]=x
+ due=[]
+ for x in config['entries']:
+  if x['id']in state.get('published',{}):continue
+  alloc=lookup.get(x['id'])
+  if not alloc or alloc['repository']!=config['repository']or alloc['date']!=x['date']:raise ValueError('Allocation missing or changed')
+  when=dt.datetime.fromisoformat(x['not_before'])
+  if when.tzinfo is None or when.astimezone(KST).date().isoformat()!=x['date']:raise ValueError('Invalid date/time')
+  today=now.astimezone(KST).date().isoformat()
+  if x['date']<today:raise ValueError('Expired queue item needs a new daily slot: '+x['id'])
+  if now>=when:due.append(x)
+ return sorted(due,key=lambda x:lookup[x['id']]['slot'])[:calendar['daily_limit']]
+def main():
+ parser=argparse.ArgumentParser();parser.add_argument('--apply',action='store_true');args=parser.parse_args()
+ root=Path.cwd().resolve();config=json.loads((root/'.github/publication-queue.json').read_bytes());statepath=root/'.github/publication-state.json';state=json.loads(statepath.read_bytes())if statepath.exists()else {'published':{}}
+ req=urllib.request.Request('https://raw.githubusercontent.com/PUVKID/PUVKID/main/.github/publication-calendar.json',headers={'User-Agent':'PUVKID-reviewed-publication'})
+ with urllib.request.urlopen(req,timeout=30)as r:calendar=json.load(r)
+ now=dt.datetime.now(dt.timezone.utc);entries=due_entries(config,calendar,state,now)
+ if not entries:print('No due reviewed changes; no commit.');return
+ if os.environ.get('GITHUB_REPOSITORY')!=config['repository']:raise ValueError('Repository mismatch')
+ if git('status','--porcelain=v1','-z'):raise ValueError('Checkout must be clean')
+ for entry in entries:
+  if not re.fullmatch('[0-9a-f]{40}',entry['payload_commit']):raise ValueError('Invalid immutable payload commit')
+  git('fetch','--no-tags','origin',entry['payload_commit']);raw=git('show',entry['payload_commit']+':bundle.json')
+  if sha(raw)!=entry['payload_sha256']:raise ValueError('Pinned payload mismatch')
+  payload=json.loads(raw)
+  if payload['id']!=entry['id']or payload['repository']!=config['repository']or not re.fullmatch('[0-9a-f]{64}',payload['independent_review_sha256']):raise ValueError('Reviewed payload mismatch')
+  plan=plan_files(root,payload)
+  if not plan:print('Changes already present; no empty or state-only commit:',entry['id']);continue
+  if not args.apply:print('Validated due item without publishing:',entry['id'],len(plan));continue
+  head=git('rev-parse','HEAD').decode().strip();remote=git('ls-remote','origin','refs/heads/main').decode().split()[0]
+  if head!=remote:raise ValueError('Default branch changed before publication')
+  for path,data in plan:path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(data)
+  state['published'][entry['id']]={'published_at':now.isoformat(),'allocated_date':entry['date'],'payload_commit':entry['payload_commit'],'files':len(plan),'source_parent':head}
+  statepath.write_text(json.dumps(state,ensure_ascii=False,indent=2)+'\n',encoding='utf-8');paths=[str(p.relative_to(root))for p,d in plan]+['.github/publication-state.json'];git('add','--',*paths)
+  if subprocess.run(['git','diff','--cached','--quiet']).returncode==0:raise ValueError('Refusing empty commit')
+  git('-c','user.name=Kwak Yunsuk','-c','user.email=lukeyun@kyonggi.ac.kr','commit','-m',payload['message']);git('push','origin','HEAD:refs/heads/main')
+  print('Published real reviewed changes:',entry['id'],len(plan))
+if __name__=='__main__':main()
diff --git a/tests/test_queued_publication.py b/tests/test_queued_publication.py
new file mode 100644
index 0000000..9a1a924
--- /dev/null
+++ b/tests/test_queued_publication.py
@@ -0,0 +1,53 @@
+import base64,copy,datetime as dt,hashlib,importlib.util,json,tempfile,unittest
+from pathlib import Path
+ROOT=Path(__file__).resolve().parents[1]
+spec=importlib.util.spec_from_file_location('queued',ROOT/'scripts/queued_publication.py');q=importlib.util.module_from_spec(spec);spec.loader.exec_module(q)
+class QueueTests(unittest.TestCase):
+ def setUp(self):
+  self.config={'repository':'PUVKID/ETF-Project','entries':[{'id':'etf-resume','date':'2026-12-03','not_before':'2026-12-03T09:00:00+09:00'}]};self.calendar={'daily_limit':10,'entries':[{'id':'etf-resume','date':'2026-12-03','slot':1,'repository':'PUVKID/ETF-Project'}]};self.now=dt.datetime.fromisoformat('2026-12-03T09:00:00+09:00')
+ def due(self,now=None,state=None):return q.due_entries(self.config,self.calendar,state or {'published':{}},now or self.now)
+ def test_before_date_waits(self):self.assertEqual(self.due(self.now-dt.timedelta(seconds=1)),[])
+ def test_due_exact_time(self):self.assertEqual(len(self.due()),1)
+ def test_retry_is_idempotent(self):self.assertEqual(self.due(state={'published':{'etf-resume':{}}}),[])
+ def test_completed_yesterday_does_not_block(self):self.assertEqual(self.due(self.now+dt.timedelta(days=1),{'published':{'etf-resume':{}}}),[])
+ def test_expired_changes_require_reallocation(self):
+  with self.assertRaises(ValueError):self.due(self.now+dt.timedelta(days=1))
+ def test_reject_duplicate_slots(self):
+  self.calendar['entries'].append({**self.calendar['entries'][0],'id':'other'})
+  with self.assertRaises(ValueError):self.due()
+ def test_reject_slot_eleven(self):
+  self.calendar['entries'][0]['slot']=11
+  with self.assertRaises(ValueError):self.due()
+ def test_reject_repository_mismatch(self):
+  self.calendar['entries'][0]['repository']='PUVKID/other'
+  with self.assertRaises(ValueError):self.due()
+ def test_ten_real_slots_maximum(self):
+  self.config['entries']=[{**self.config['entries'][0],'id':'item'+str(n)}for n in range(10)];self.calendar['entries']=[{'id':'item'+str(n),'date':'2026-12-03','slot':n+1,'repository':'PUVKID/ETF-Project'}for n in range(10)];self.assertEqual(len(self.due()),10)
+ def test_observed_target_is_not_fixed_at_ten(self):
+  self.calendar['daily_limit']=138;self.calendar['entries'][0]['slot']=138;self.assertEqual(len(self.due()),1)
+ def file_payload(self,before=b'old',after=b'new'):
+  return {'files':[{'path':'docs/change.md','before_sha256':q.sha(before)if before is not None else None,'sha256':q.sha(after),'content_base64':base64.b64encode(after).decode()}]}
+ def test_changed_file_plan(self):
+  with tempfile.TemporaryDirectory()as d:
+   root=Path(d);(root/'docs').mkdir();(root/'docs/change.md').write_bytes(b'old');plan=q.plan_files(root,self.file_payload());self.assertEqual(plan[0][1],b'new');self.assertEqual((root/'docs/change.md').read_bytes(),b'old')
+ def test_new_file_plan(self):
+  with tempfile.TemporaryDirectory()as d:self.assertEqual(len(q.plan_files(Path(d),self.file_payload(None))),1)
+ def test_already_present_has_no_commit_material(self):
+  with tempfile.TemporaryDirectory()as d:
+   root=Path(d);(root/'docs').mkdir();(root/'docs/change.md').write_bytes(b'new');self.assertEqual(q.plan_files(root,self.file_payload()),[])
+ def test_concurrent_change_is_preserved(self):
+  with tempfile.TemporaryDirectory()as d:
+   root=Path(d);(root/'docs').mkdir();(root/'docs/change.md').write_bytes(b'other')
+   with self.assertRaises(ValueError):q.plan_files(root,self.file_payload())
+   self.assertEqual((root/'docs/change.md').read_bytes(),b'other')
+ def test_payload_integrity(self):
+  p=self.file_payload(None);p['files'][0]['content_base64']=base64.b64encode(b'wrong').decode()
+  with tempfile.TemporaryDirectory()as d:
+   with self.assertRaises(ValueError):q.plan_files(Path(d),p)
+ def test_forbidden_paths(self):
+  for x in ['../outside','/outside','a/../../outside','.git/config','.github/workflows/anything.yml','a\\b','C:/outside','scripts/queued_publication.py']:
+   with self.subTest(x=x),self.assertRaises(ValueError):q.safe_path(x)
+ def test_timezone_required(self):
+  self.config['entries'][0]['not_before']='2026-12-03T09:00:00'
+  with self.assertRaises(ValueError):self.due()
+if __name__=='__main__':unittest.main()
~~~~~
