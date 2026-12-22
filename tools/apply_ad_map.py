"""tools/ad_map.json の「問題別の命題」を問題データベースの各ページに書き込み，公開にチェックを入れる。
GitHub Actions から NOTION_TOKEN を渡して実行する（一度きりの一括登録用）。"""
import json, os, sys, time, urllib.request, urllib.error

TOKEN = os.environ.get("NOTION_TOKEN", "")
if not TOKEN:
    sys.exit("NOTION_TOKEN がありません")

def patch(page_id, props):
    req = urllib.request.Request(
        "https://api.notion.com/v1/pages/" + page_id, method="PATCH",
        data=json.dumps({"properties": props}).encode(),
        headers={"Authorization": "Bearer " + TOKEN, "Notion-Version": "2022-06-28",
                 "Content-Type": "application/json"})
    for i in range(5):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return r.status
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503) and i < 4:
                time.sleep(2 + i * 3)
                continue
            raise RuntimeError("%s %s" % (e.code, e.read()[:300]))

rows = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), os.environ.get("MAPFILE") or "ad_map.json")))
ok = 0
for row in rows:
    text = row["map"]
    chunks = [text[i:i + 1900] for i in range(0, len(text), 1900)]
    props = {"問題別の命題": {"rich_text": [{"type": "text", "text": {"content": c}} for c in chunks]},
             "公開": {"checkbox": True}}
    try:
        patch(row["id"], props)
        ok += 1
    except RuntimeError as e:
        print("失敗", row["id"], e)
    time.sleep(0.4)
print("書き込み %d / %d ページ" % (ok, len(rows)))
if ok != len(rows):
    sys.exit(1)
