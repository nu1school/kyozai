import json, os, urllib.request, urllib.error
TOKEN = os.environ.get("NOTION_TOKEN", "")
ROOT = "4231a8fe39d98112aa88ecb1996c2a5c"  # 数学の教授用テキスト
def get(path):
    req = urllib.request.Request("https://api.notion.com/v1/" + path, headers={
        "Authorization": "Bearer " + TOKEN, "Notion-Version": "2022-06-28"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return r.status, json.load(r)
    except urllib.error.HTTPError as e:
        try: body = json.load(e)
        except Exception: body = {}
        return e.code, body
out = []
def main():
  if not TOKEN:
      out.append("NOTION_TOKEN: 見つからない（Secretが未登録か名前が違う）")
  else:
      out.append("NOTION_TOKEN: あり（%d文字）" % len(TOKEN))
      s, b = get("users/me")
      out.append("鍵の確認: %s %s" % (s, b.get("name") or b.get("code") or ""))
      s, b = get("pages/" + ROOT)
      if s == 200:
          t = "".join(x.get("plain_text","") for p in b["properties"].values() if p["type"]=="title" for x in p["title"])
          out.append("教授用テキストのページ: 読めた（%s）" % t)
          s2, c = get("blocks/%s/children?page_size=100" % ROOT)
          kids = [x for x in c.get("results", []) if x["type"] in ("child_page", "child_database")]
          out.append("配下のページ・DB: %d件 %s" % (len(kids), " / ".join(x[x["type"]]["title"] for x in kids)))
      else:
          out.append("教授用テキストのページ: 読めない %s %s" % (s, b.get("code","")))
try:
  main()
except Exception as e:
  import traceback; out.append("途中でエラー: "+traceback.format_exc()[-800:])
os.makedirs("status", exist_ok=True)
open("status/notion-check.txt", "w").write("\n".join(out) + "\n")
print("\n".join(out))
# 再確認 1306
# 再確認 1410
# 再確認 2131
