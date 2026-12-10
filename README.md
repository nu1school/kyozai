# 数学教室（旧 教材棚）

授業で投影するHTML教材の置き場です。公開ページ: https://nu1school.github.io/kyozai/

- アプリは `index.html` / `app.js` / `style.css` / `sw.js`。ビルドは不要です。
- 教材の本体は `materials/<id>.html`、題名とフォルダは `materials/manifest.json` で管理します。
- 通常の追加・移動・削除は、アプリの「管理」から行います。
- リポジトリ側から追加するときは `python3 tools/add_material.py 教材.html --title "題名" --folder "フォルダ/サブフォルダ"` を使います。
- 教科書・命題マップのデータ（`data/`）は Notion から自動で書き出します（`tools/notion_export.py`、GitHub Actions の「Notionから教科書を書き出す」）。毎日 日本時間4時ごろに更新され、Actions の画面の「Run workflow」で手動でも更新できます。`data/` は手で編集しないでください。
- 鍵は Secrets の `NOTION_TOKEN`（Notion の内部コネクション「教材棚」）。Notion側で「数学の教授用テキスト」と「入試定石の参考書」が読めるようにしておく必要があります。
- 教科書名・教科書の問題番号の一覧は書き出しの時点で除いています。
- 市販の問題集から引いた問題（出典に Focus Gold とある例題・類題）は、問題集名だけ消して誰でも読める形で出しています。合言葉つきに戻すときは `tools/notion_export.py` の `LOCK` を `True` にします（Secrets の `CLASS_PASSWORD` が合言葉）。
- 公開リポジトリです。教科書の問題文や生徒の情報は入れないでください。削除しても変更履歴には残ります。
