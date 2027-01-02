#!/usr/bin/env python3
"""Notion の「数学の教授用テキスト」を教材棚用のデータに書き出す。

GitHub Actions から NOTION_TOKEN を渡して実行する。標準ライブラリだけで動く。
出力:
  data/book/toc.json        科目→章→節の目次（章の導入文つき）
  data/book/s/<id>.json     節ごとの本文HTML
  data/props.json           命題DB（番号・種別・名前・親命題など）
  data/img/<id>.<ext>       本文の図
前回から変わっていないページは読み直さない（data/book/s/ の edited を見る）。
問題集の問題は CLASS_PASSWORD で暗号化して "enc" に入れる。
"""
import html, json, os, re, sys, time, urllib.request, urllib.error
from blanks import boxes

TOKEN = os.environ.get("NOTION_TOKEN", "")
ROOT = "4231a8fe39d98112aa88ecb1996c2a5c"   # 数学の教授用テキスト
PROP_DB = "4231a8fe39d9812ca077ca67131d508a"  # 命題DB
REF_ROOT = "42c1a8fe39d9812bb96bed99e5ef00b5"  # 入試定石の参考書
PROB_DB = "59906a9896c24759b6f3ea2295a85a7d"   # 問題データベース（公開にチェックしたものだけ類題として出す）
SUBJECTS = ["数学Ⅰ", "数学A", "数学Ⅱ", "数学B", "数学Ⅲ", "数学C"]
OUT = "data"
FULL = "--full" in sys.argv

# サイトに出さないもの
SKIP_PARA = re.compile(r"参考にした教科書|^↑")
SKIP_TOGGLE = re.compile(r"この節の問題|章末問題と使う命題|教科書の問題|^\s*TeX\s*$")
# 問題集から引いた問題に合言葉をかけるか。False なら問題集名だけ消して誰でも読める形で出す
LOCK = False
VERSION = "7" if not LOCK else ("5p" if os.environ.get("CLASS_PASSWORD") else 5)
REFV = "r3"   # 参考書のページだけを読み直すときに変える
# 市販の問題集から引いた問題：誰でも見られる版からは外し、合言葉つきの版にだけ入れる
COPIED = re.compile(r"Focus\s*Gold|フォーカスゴールド|ＦＧ")
# 出典のかっこ。「（Focus Gold … Step Up16（3））」のように，中にもう1つかっこがあるものも丸ごと取る
CITE = re.compile(r"[ 　]*（(?:[^（）<]|（[^（）<]*）)*?(?:Focus\s*Gold|フォーカスゴールド|ＦＧ)(?:[^（）<]|（[^（）<]*）)*）")
FG_OPEN, FG_CLOSE = "<!--FG-->", "<!--/FG-->"
PASSWORD = os.environ.get("CLASS_PASSWORD", "")

def fg(html_):
    """問題集由来の部分に印を付ける（入れ子にしない）"""
    return FG_OPEN + html_.replace(FG_OPEN, "").replace(FG_CLOSE, "") + FG_CLOSE

def split_fg(html_):
    """(誰でも見られる版, 合言葉つきの版) を返す"""
    pub = re.sub(re.escape(FG_OPEN) + r".*?" + re.escape(FG_CLOSE), "", html_, flags=re.S)
    full = html_.replace(FG_OPEN, "").replace(FG_CLOSE, "")
    full = CITE.sub("", full)
    full = re.sub(r"(Focus\s*Gold|フォーカスゴールド|ＦＧ)(\s*数学[^\s　<，、）)]*)?", "", full)
    if not LOCK:
        pub = full
    return pub, full

_key = [None]
def key():
    """合言葉から鍵を作る。合言葉が変わっていたら塩を作り直し、全部を暗号化し直す"""
    if _key[0] is not None:
        return _key[0]
    import base64, hashlib
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    path = os.path.join(OUT, "crypt.json")
    try:
        meta = json.load(open(path))
        k = hashlib.pbkdf2_hmac("sha256", PASSWORD.encode(), base64.b64decode(meta["salt"]), meta["iter"], 32)
        raw = base64.b64decode(meta["check"])
        AESGCM(k).decrypt(raw[:12], raw[12:], None)
    except Exception:
        global FULL
        FULL = True
        meta = {"salt": base64.b64encode(os.urandom(16)).decode(), "iter": 200000}
        k = hashlib.pbkdf2_hmac("sha256", PASSWORD.encode(), base64.b64decode(meta["salt"]), meta["iter"], 32)
        iv = os.urandom(12)
        meta["check"] = base64.b64encode(iv + AESGCM(k).encrypt(iv, b"ok", None)).decode()
        json.dump(meta, open(path, "w"))
        print("合言葉の鍵を作り直しました（全ページを暗号化し直します）")
    _key[0] = k
    return k

def encrypt(text):
    if not PASSWORD:
        return None
    import base64
    from cryptography.hazmat.primitives.ciphers.aead import AESGCM
    iv = os.urandom(12)
    return base64.b64encode(iv + AESGCM(key()).encrypt(iv, text.encode(), None)).decode()

def drop_kihon(h):
    """参考書から教科書レベルの「基本」の定石を外す。同じ内容の定石が教科書にある（Notion の原稿には残してある）"""
    h = re.sub(r"<tr><td>基本\d.*?</tr>", "", h, flags=re.S)
    h = h.replace("<th>種類</th>", "").replace("<td>入試</td>", "")
    return "".join(q for q in re.split(r"(?=<h[23][ >])", h) if not re.match(r"<h3[^>]*>\s*基本\d", q))

def pack(obj, html_):
    """本文を公開版と合言葉版に分けて obj に入れる"""
    pub, full = split_fg(html_)
    obj["html"] = pub
    if full != pub:
        e = encrypt(full)
        if e:
            obj["enc"] = e
    return obj

def nid(x):
    return x.replace("-", "")

# ---- API ----
_last = [0.0]
def api(method, path, body=None):
    for attempt in range(6):
        wait = 0.34 - (time.time() - _last[0])
        if wait > 0:
            time.sleep(wait)
        _last[0] = time.time()
        req = urllib.request.Request("https://api.notion.com/v1/" + path, method=method,
            data=json.dumps(body).encode() if body is not None else None,
            headers={"Authorization": "Bearer " + TOKEN, "Notion-Version": "2022-06-28",
                     "Content-Type": "application/json"})
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504):
                w = float(e.headers.get("Retry-After") or 2 * (attempt + 1))
                print("  Notion の応答待ち:", e.code, w, "秒", flush=True)
                time.sleep(min(w, 60))
                continue
            raise RuntimeError("%s %s -> %s %s" % (method, path, e.code, e.read()[:300]))
        except (urllib.error.URLError, TimeoutError):
            time.sleep(2 * (attempt + 1))
    raise RuntimeError("繰り返し失敗: " + path)

def children(block_id):
    out, cur = [], None
    while True:
        q = "blocks/%s/children?page_size=100" % block_id + ("&start_cursor=" + cur if cur else "")
        r = api("GET", q)
        out += r["results"]
        if not r.get("has_more"):
            return out
        cur = r["next_cursor"]

# ---- まとめた入試定石 ----
# tools/merged.json：なくなった番号 -> {id（元のページ）, to（まとめ先）, q（類題を置く命題）, ref（参考書の節）}
try:
    MERGED = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "merged.json")))
except Exception:
    MERGED = {}
ALIAS = {}   # 元のページid -> まとめ先の命題

def set_merged(by_key):
    for m in MERGED.values():
        t = by_key.get(tuple(m["to"]))
        if t:
            ALIAS[m["id"]] = t

def has_merged(old):
    """なくなった定石へのリンクが残っている書き出しは，読み直す"""
    return any(i in old.get("html", "") or i in old.get("refs", {}) for i in ALIAS) or any(re.search("入試定石%s(?!\\d)" % n, old.get("html", "")) for n in MERGED)

# ---- 命題DB ----
def plain(rt):
    return "".join(x.get("plain_text", "") for x in rt or [])

def rel_all(page_id, prop):
    ids = [x["id"] for x in prop["relation"]]
    if prop.get("has_more"):
        ids, cur = [], None
        while True:
            q = "pages/%s/properties/%s" % (page_id, prop["id"]) + ("?start_cursor=" + cur if cur else "")
            r = api("GET", q)
            ids += [x["relation"]["id"] for x in r["results"]]
            if not r.get("has_more"):
                break
            cur = r["next_cursor"]
    return [nid(i) for i in ids]

def export_props():
    rows, cur = [], None
    while True:
        body = {"page_size": 100}
        if cur:
            body["start_cursor"] = cur
        r = api("POST", "databases/%s/query" % PROP_DB, body)
        rows += r["results"]
        if not r.get("has_more"):
            break
        cur = r["next_cursor"]
    props = []
    for p in rows:
        pr = p["properties"]
        sel = lambda k: (pr.get(k, {}).get("select") or {}).get("name", "")
        props.append({
            "id": nid(p["id"]),
            "name": plain(pr["名前"]["title"]),
            "n": plain(pr.get("番号", {}).get("rich_text")),
            "k": sel("種別"),
            "subj": sel("科目"),
            "ch": pr.get("章", {}).get("number"),
            "sec": plain(pr.get("節", {}).get("rich_text")),
            "adv": sel("出どころ") == "発展",
            "field": sel("分野"),
            "scene": plain(pr.get("使う場面", {}).get("rich_text")),
            **({"imp": 1} if pr.get("重要", {}).get("checkbox") else {}),
            **({"yu": 1} if pr.get("誘導つきで出やすい", {}).get("checkbox") else {}),
            "order": pr.get("並び順", {}).get("number"),
            "par": rel_all(p["id"], pr["親命題"]) if "親命題" in pr else [],
            "edited": p["last_edited_time"],
        })
    props.sort(key=lambda x: (x["order"] is None, x["order"] or 0))
    return props

# ---- 本文の変換 ----
class Ctx:
    def __init__(self, subj, props_by_id, props_by_key, pages):
        self.subj, self.by_id, self.by_key, self.pages = subj, props_by_id, props_by_key, pages
        self.found = []   # この節で出てきた命題
        self.imgs = []
        self.anchor = None  # 直前の見出し
        self.refs = {}      # 入試定石 -> 見出し

def page_id_from_url(u):
    m = re.search(r"([0-9a-f]{32})(?:[?#]|$)", (u or "").replace("-", ""))
    return m.group(1) if m else None

def rich(rt, ctx):
    out = []
    for x in rt or []:
        t = x["type"]
        if t == "equation":
            out.append("$" + html.escape(x["equation"]["expression"], quote=False) + "$")
            continue
        if t == "mention":
            m = x["mention"]
            pid = nid(m["page"]["id"]) if m.get("type") == "page" else None
            txt = html.escape(x.get("plain_text", ""))
            merged = pid in ALIAS
            if merged:
                pid = ALIAS[pid]["id"]
                txt = html.escape(next(t["name"] for t in ALIAS.values() if t["id"] == pid))
            if pid and pid in ctx.by_id:
                if txt.strip() in ("", "Untitled"):
                    txt = html.escape(ctx.by_id[pid]["name"])
                before = "".join(out)
                if ctx.by_id[pid]["k"] == "入試定石":
                    if "命題DB" in before:
                        if ctx.anchor and not merged:
                            ctx.refs.setdefault(pid, ctx.anchor)
                    elif len(rt) > 1 and not before.startswith("土台"):
                        txt = "入試定石" + html.escape(ctx.by_id[pid]["n"])   # 文の途中では番号だけにする
                out.append('<a class="ref" href="#/p/%s">%s</a>' % (pid, txt))
            elif pid and pid in ctx.pages:
                out.append('<a href="#/t/%s">%s</a>' % (pid, txt))
            elif m.get("type") == "page":
                pass   # サイトにないページ（問題集のDBなど）へのリンクは出さない
            else:
                out.append(txt)
            continue
        s = html.escape(x.get("plain_text", ""), quote=False).replace("\n", "<br>")
        a = x.get("annotations", {})
        if a.get("code"): s = "<code>%s</code>" % s
        if a.get("bold"): s = "<b>%s</b>" % s
        if a.get("italic"): s = "<i>%s</i>" % s
        if a.get("underline"): s = "<u>%s</u>" % s
        href = x.get("href")
        if href:
            pid = page_id_from_url(href)
            if pid and pid in ctx.by_id:
                s = '<a class="ref" href="#/p/%s">%s</a>' % (pid, s)
            elif pid and pid in ctx.pages:
                s = '<a href="#/t/%s">%s</a>' % (pid, s)
            elif href.startswith("http") and "notion" not in href:
                s = '<a href="%s" target="_blank" rel="noopener">%s</a>' % (html.escape(href), s)
        out.append(s)
    return "".join(out).replace("（）", "")   # サイトにないページへのリンクを消したあとの空の括弧

PROP_HEAD = re.compile(r"^(定義|定理|系|定石)\s*(\d+\.\d+\.\d+[a-z]?)")

def blocks_html(blocks, ctx, depth=0):
    out, i = [], 0
    while i < len(blocks):
        b = blocks[i]
        t = b["type"]
        if t in ("bulleted_list_item", "numbered_list_item"):
            tag = "ul" if t == "bulleted_list_item" else "ol"
            items = []
            while i < len(blocks) and blocks[i]["type"] == t:
                items.append("<li>%s%s</li>" % (rich(blocks[i][t]["rich_text"], ctx), sub(blocks[i], ctx, depth)))
                i += 1
            out.append("<%s>%s</%s>" % (tag, "".join(items), tag))
            continue
        if t in ("heading_1", "heading_2", "heading_3") and not b[t].get("is_toggleable") \
                and SKIP_TOGGLE.search(plain(b[t]["rich_text"])):
            # 教科書の問題番号の一覧は、次の見出しまでまとめて出さない
            i += 1
            while i < len(blocks) and blocks[i]["type"] not in ("heading_1", "heading_2", "heading_3"):
                i += 1
            continue
        out.append(block_html(b, ctx, depth))
        i += 1
    return "\n".join(x for x in out if x)

def sub(b, ctx, depth):
    if not b.get("has_children") or depth > 8:
        return ""
    return blocks_html(children(b["id"]), ctx, depth + 1)

def block_html(b, ctx, depth):
    t = b["type"]
    d = b.get(t, {})
    if t == "paragraph":
        txt = plain(d["rich_text"])
        if SKIP_PARA.search(txt.strip()):
            return ""
        s = tidy(rich(d["rich_text"], ctx))
        if COPIED.search(txt):
            # 「類題：Focus Gold…」のような引用元の案内は出さない。問題文の終わりに出典が付いているだけなら，出典だけを消す
            rest = CITE.sub("", txt).strip()
            if not rest or COPIED.search(rest) or re.match(r"[（(]?(?:類題|出典|参考|引用|関連|練習|もと)", rest):
                return ""
            print("  出典だけを消した段落:", rest[:60].replace("\n", " "), flush=True)
            s = CITE.sub("", s)
        return ("<p>%s</p>" % s if s.strip() else "") + sub(b, ctx, depth)
    if t in ("heading_1", "heading_2", "heading_3"):
        txt = plain(d["rich_text"])
        if d.get("is_toggleable"):
            if SKIP_TOGGLE.search(txt):
                return ""
            return "<details><summary>%s</summary>%s</details>" % (rich(d["rich_text"], ctx), sub(b, ctx, depth))
        lv = {"heading_1": 2, "heading_2": 2, "heading_3": 3}[t]
        ctx.anchor = "h-" + nid(b["id"])
        return '<h%d id="%s">%s</h%d>' % (lv, ctx.anchor, rich(d["rich_text"], ctx), lv)
    if t == "toggle":
        txt = plain(d["rich_text"])
        if SKIP_TOGGLE.search(txt):
            return ""
        return "<details><summary>%s</summary>%s</details>" % (rich(d["rich_text"], ctx), sub(b, ctx, depth))
    if t == "callout":
        head = d["rich_text"]
        body = sub(b, ctx, depth)
        htxt = plain(head)
        color = d.get("color", "")
        m = PROP_HEAD.match(htxt.strip())
        if m:
            p = ctx.by_key.get((ctx.subj, m.group(2)))
            if p:
                ctx.found.append(p["id"])
                return '<div class="prop" data-p="%s"><p class="ph">%s</p>%s</div>' % (p["id"], rich(head, ctx), body)
        if not htxt.strip() and body.lstrip().startswith("<p>"):
            # 見出しが本文の1段落目にある場合
            first = re.match(r"<p>(.*?)</p>", body, re.S)
            ft = re.sub(r"<[^>]+>", "", first.group(1)) if first else ""
            m = PROP_HEAD.match(html.unescape(ft).strip())
            if m:
                p = ctx.by_key.get((ctx.subj, m.group(2)))
                if p:
                    ctx.found.append(p["id"])
                    return '<div class="prop" data-p="%s"><p class="ph">%s</p>%s</div>' % (p["id"], first.group(1), body[first.end():])
        cls = "ex" if "blue" in color else "note"
        hh = "<p>%s</p>" % rich(head, ctx) if htxt.strip() else ""
        out = '<div class="%s">%s%s</div>' % (cls, hh, body)
        return fg(out) if (COPIED.search(htxt) or COPIED.search(body)) else out
    if t == "synced_block":
        src = (d.get("synced_from") or {}).get("block_id")
        kids = children(src) if src else (children(b["id"]) if b.get("has_children") else [])
        return blocks_html(kids, ctx, depth + 1)
    if t in ("column_list", "column"):
        return sub(b, ctx, depth)
    if t == "equation":
        return '<div class="eq">$$%s$$</div>' % html.escape(d["expression"], quote=False)
    if t == "quote":
        return "<blockquote>%s%s</blockquote>" % (rich(d["rich_text"], ctx), sub(b, ctx, depth))
    if t == "code":
        code = plain(d["rich_text"])
        if d.get("language") == "mermaid":
            return '<pre class="mermaid">%s</pre>' % html.escape(code)
        if d.get("language") in ("latex", "tex"):
            return ""   # 命題ページのTeX正本はサイトに出さない
        return "<pre><code>%s</code></pre>" % html.escape(code)
    if t == "image":
        src = d.get("file", {}).get("url") or d.get("external", {}).get("url")
        cap = rich(d.get("caption"), ctx)
        if not src:
            return ""
        ext = os.path.splitext(urllib.request.urlparse(src).path)[1].lower() or ".png"
        if ext not in (".svg", ".png", ".jpg", ".jpeg", ".gif", ".webp"):
            ext = ".png"
        name = nid(b["id"]) + ext
        ctx.imgs.append((name, src))
        return '<figure><img src="data/img/%s" alt="" loading="lazy">%s</figure>' % (
            name, "<figcaption>%s</figcaption>" % cap if cap else "")
    if t == "table":
        rows = children(b["id"])
        trs = []
        for ri, r in enumerate(rows):
            cells = r.get("table_row", {}).get("cells", [])
            tag = "th" if ri == 0 and d.get("has_column_header") else "td"
            trs.append("<tr>%s</tr>" % "".join("<%s>%s</%s>" % (tag, rich(c, ctx), tag) for c in cells))
        return '<div class="tbl"><table>%s</table></div>' % "".join(trs)
    if t in ("divider", "table_of_contents", "child_page", "child_database", "breadcrumb", "link_to_page"):
        return ""
    return ""

def tidy(s):
    s = re.sub(r"（[，、 \n\t]*）", "", s)  # 全角空白の「（　）」は本文なので残す
    s = re.sub(r"（(?!　）)[，、\s]+", "（", s)
    s = re.sub(r"(?<!（)(?<!（　)[，、\s]+）", "）", s)
    return s.replace("（自作）", "")

def download(name, url):
    path = os.path.join(OUT, "img", name)
    if os.path.exists(path):
        return
    for attempt in range(3):
        try:
            with urllib.request.urlopen(url, timeout=60) as r, open(path, "wb") as f:
                f.write(r.read())
            return
        except Exception:
            time.sleep(2)
    print("図を取得できず:", name)

# ---- 類題（問題データベース） ----
PROB_TOKEN = re.compile(r"(数学[ⅠⅡⅢABC])?\s*(入試定石|定義|定理|系|定石)\s*([0-9ⅠⅡⅢABC][0-9ⅠⅡⅢABC.\-]*[a-z]?)")
QHEAD = re.compile(r"<h([23])[^>]*>(.*?)</h\1>", re.S)
FIG = re.compile(r"［図:image\d+］")

JOSEKI_SUBJ = {"Ⅰ": "数学Ⅰ", "A": "数学A", "Ⅱ": "数学Ⅱ", "B": "数学B", "C": "数学C", "Ⅲ": "数学Ⅲ"}

def parse_map(text, subj):
    """「A26 定義1.1.9，系1.1.10」の行を {番号: [(科目, 番号)…]} にする"""
    out = {}
    for line in text.splitlines():
        line = line.strip()
        if not line or " " not in line.replace("　", " "):
            continue
        num, rest = re.split(r"[ 　]+", line, 1)
        out[num] = [(m.group(1) or JOSEKI_SUBJ.get(m.group(3).split("-")[0] if m.group(2) == "入試定石" else "", subj), m.group(3))
                    for m in PROB_TOKEN.finditer(rest)]
    return out

def qkey(label):
    t = re.sub(r"<[^>]+>", "", html.unescape(label)).strip()
    return re.split(r"[（【(\s]", t, 1)[0], "発展" in t or "＊" in t

def split_problems(body):
    """「## 問題」「## 解答」の下の「### 番号」ごとに切り分ける"""
    q, a, part, cur, to = {}, {}, None, None, {}
    order = []
    pos = 0
    for m in list(QHEAD.finditer(body)) + [None]:
        chunk = body[pos:m.start()] if m else body[pos:]
        if cur and part is not None:
            part[cur] = part.get(cur, "") + chunk
        if m is None:
            break
        pos = m.end()
        txt = re.sub(r"<[^>]+>", "", html.unescape(m.group(2))).strip()
        if m.group(1) == "2":
            part = q if txt.startswith("問題") else (a if txt.startswith("解答") else None)
            cur = None
        else:
            cur, adv = qkey(m.group(2))
            if part is q and cur not in order:
                order.append(cur)
                q.setdefault("_adv", {})[cur] = adv
                if PROB_TOKEN.search(txt):          # 「### 3（数学A定義1.2.1）」のように見出しに命題を書いたもの
                    to[cur] = txt
    adv = q.pop("_adv", {})
    def clean(h):
        h = re.sub(r"<blockquote>.*?</blockquote>", "", h or "", flags=re.S)
        fig = bool(FIG.search(h))
        h = re.sub(r"<p>\s*</p>", "", FIG.sub("", h)).strip()
        return h + ('<p class="nofig">（図は準備中）</p>' if fig else "")
    return [{"n": n, "adv": adv.get(n, False), "q": clean(q.get(n)), "a": clean(a.get(n)), **({"to": to[n]} if n in to else {})} for n in order]

QV = "q2"  # 類題の書き出し形式（変えると類題だけ作り直す）
FIGMAP_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "ad_figmap.json")

FIGNAME = re.compile(r"［図:(A本|A解|C本|C解)-p(\d{3})-(\d+)］")
FIGBOOK = {"A本": "Ap", "A解": "Aa", "C本": "Cp", "C解": "Ca"}

def fill_figs(body, figs):
    """［図:imageN］を出てくる順に原本の図（data/q/img）へ，［図:A本-p010-1］の形は data/q/img/rm へ置きかえる"""
    body = re.sub(r"［図:o-([a-z0-9]+)］", r'<img class="qimg" src="data/q/img/o/\1.svg" loading="lazy" alt="図">', body)
    body = FIGNAME.sub(lambda m: '<img class="qimg" src="data/q/img/rm/%s%s-%s.png" loading="lazy" alt="図">' % (
        FIGBOOK[m.group(1)], m.group(2), m.group(3)), body)
    if not figs:
        return body
    it = iter(figs)
    def rep(m):
        f = next(it, None)
        if not f:
            return m.group(0)
        h, w = f
        st = ' style="width:%dpx"' % w if w else ""
        return '<img class="qimg" src="data/q/img/%s.png"%s loading="lazy" alt="図">' % (h, st)
    return FIG.sub(rep, body)

MATH_SEG = re.compile(r"\$\$.+?\$\$|\$[^$\n]+?\$", re.S)
SCRIPT2 = re.compile(r"([_^])\s*\{([^{}]*)\}\s*\1\s*\{([^{}]*)\}")
SUBSUPSUB = re.compile(r"_\{([^{}]*)\}\^\{([^{}]*)\}_\{([^{}]*)\}")

def fix_math(m):
    """a_{n}_{+1} のように添え字が2つ続く式と \\text{≠} を，KaTeX で読める形にする"""
    t = m.group(0).replace("\\text{≠}", "\\neq ").replace("´", "'")
    t = re.sub(r"\\text\{(si|co|ta|lo)\}\s*\\text\{([nsg])\}", r"\\text{\1\2}", t)
    t = re.sub(r"\\text\{\s*(\d*)(log|sin|cos|tan)\s*(\d*)\s*\}", r"\1\\\2 \3", t)
    t = re.sub(r"(?<![\\\\A-Za-z])(?<!text\{)(?<!mathrm\{)(log|sin|cos|tan)(?=[^a-z]|[a-z](?![a-z]))", r"\\\1 ", t)
    while SCRIPT2.search(t):
        t = SCRIPT2.sub(lambda k: "%s{%s%s}" % k.groups(), t)
    t = SUBSUPSUB.sub(lambda k: "_{%s}^{%s}" % (k.group(1) if k.group(1) == k.group(3) else k.group(1) + k.group(3), k.group(2)), t)
    return t

NEST = r"\{((?:[^{}]|\{(?:[^{}]|\{[^{}]*\})*\})*)\}"
WIDE = {"＝": "=", "＋": "+", "－": "-", "−": "-", "＜": "&lt;", "＞": "&gt;", "≦": r"\leqq ", "≧": r"\geqq ", "→": r"\to ", "∠": r"\angle ", "△": r"\triangle ", "≡": r"\equiv ", "⊥": r"\perp ", "Ⅽ": "C", "･": r"\cdot "}

def clean_tex(m):
    """Word から取り込んだ式の書き方を，ふつうの書き方にそろえる"""
    t = m.group(0)
    t = re.sub(r"\\text\{\\text\{([^{}]*)\}\}", r"\\text{\1}", t)
    t = re.sub(r"\\text\{([＝＋－−＜＞≦≧→∠△≡⊥])\}", r"\1", t)
    for k, v in WIDE.items():
        t = t.replace(k, v)
    t = re.sub(r"\\mspace\{[^{}]*\}", r"\\,", t)
    t = t.replace(r"\bullet", r"\cdot").replace(r"\text{，}", r",\ ").replace(r"\text{ }", " ")
    t = re.sub(r"\\mathbf\{([+\-])\}", r"\1", t)
    t = re.sub(r"\\mathcal\{([^{}]*)\}", lambda k: re.sub(r"l", r"\\ell ", k.group(1)), t)
    t = re.sub(r"\\overset" + NEST + r"\{\\underset" + NEST + r"\{\\mathbf\{\\sum\}\}\}", lambda k: r"\displaystyle\sum_{%s}^{%s}" % (k.group(2), k.group(1)), t)
    t = re.sub(r"\\overset\{\\underline\{\}\}" + NEST, r"\\overline{\1}", t)
    def vec(k):
        s = re.sub(r"\\(?:text|mathrm)\{([^{}]*)\}", r"\1", k.group(1)).strip()
        return r"\vec{%s}" % s if re.fullmatch(r"[a-z]", s) else r"\overrightarrow{\mathrm{%s}}" % s if re.fullmatch(r"[A-Z']+", s) else r"\overrightarrow{%s}" % s
    t = re.sub(r"\\overset\{\\rightarrow\}" + NEST, vec, t)
    t = re.sub(r"\^\{(?:\\quad)?\s*\}", "", t)
    def comb(k):   # 点の名前 Q_n P_{n+1} は組合せの記号ではない
        if re.search(r"(?:[A-Za-z]|\\(?:text|mathrm)\{[A-Z]\})\}?$", t[:k.start()]):
            return k.group(0)
        return r"{}_{%s}\mathrm{%s}" % k.groups()
    t = re.sub(r"(?<!\{\})_\{([^{}]{1,6})\}\s*([CPH])(?=\}?_)", comb, t)
    t = re.sub(r"\^\{\s*'\s*\}", "'", t)
    return t

def join_braces(h):
    """$A${$B$}$C$ のように，かっこ { } だけが式の外に出ているものを1つの式にする"""
    P, i = [], 0
    for m in MATH_SEG.finditer(h):
        P += [("t", h[i:m.start()]), ("m", m.group(0))]
        i = m.end()
    P.append(("t", h[i:]))
    for j in range(1, len(P), 2):
        if P[j][1].startswith("$$"):
            continue
        b, a, e = P[j - 1][1], P[j + 1][1], P[j][1]
        if b.endswith("{"):
            P[j - 1], e = ("t", b[:-1]), r"$\{" + e[1:]
        if a.startswith("}"):
            P[j + 1], e = ("t", a[1:]), e[:-1] + r"\}$"
        P[j] = ("m", e)
    out = P[0][1]
    for j in range(1, len(P), 2):
        e = P[j][1]
        if j > 1 and P[j - 1][1] == "" and not e.startswith("$$") and out.endswith("$") and not out.endswith("$$"):
            out = out[:-1] + " " + e[1:]
        else:
            out += e if j == 1 else P[j - 1][1] + e
        if j == 1:
            pass
    return out + P[-1][1] if len(P) > 1 else out

QTEXT = [   # もとの本の中でしか通じない文を直す
    (re.compile(r"<p>\s*例題2\(1\)\s*</p>.*", re.S), ""),
    (re.compile(r"例題2\(1\)\s*の結果を利用して"), "$a^3+b^3+c^3-3abc$ の因数分解の公式を利用して"),
    (re.compile(r"注　今後，漸化式は特に断らない限り.*?成り立つものとする。"), ""),
    (re.compile(r"注　必要に応じて，巻末の正規分布表を利用してよい。"), "必要ならば，正規分布表を利用してよい。"),
    (re.compile(r"とおき，以降，本書では断らずに使うこともある。"), "とおく。"),
]

BLANK_IMG = set(json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "blank_img.json"))))   # 何もかかれていない画像
GRAY = r'<img[^>]*img/(?:4e739828aa65|d9318e4b8ae4)[^>]*>'      # 文中の灰色のマス

def polish(h):
    """類題の表示を整える（Notion の本文はそのまま）"""
    h = re.sub(r"<img[^>]*?img/(\w+)\.[^>]*>", lambda m: "" if m.group(1) in BLANK_IMG else m.group(0), h)
    if re.search(GRAY, h):
        h = re.sub(GRAY, "", h)
        h = re.sub(r"□，[　 ]*(?=[がをでの]|それぞれ)", "□，▨", h)
        h = re.sub(r"個，[　 ]+(?=が)", "個，▨", h)
    h = re.sub(r"<p>[^<]*(?:アドバンスα|練磨).*", "", h, flags=re.S)   # 後ろに紛れた次の問題（問題集名つき）を落とす
    h = re.sub(r"<p>\s*A?問題[　 ]*\d+\s*</p>.*", "", h, flags=re.S)   # 参照先の問題がまるごと写っている部分
    h = re.sub(r"<p>\s*(?:第\d+章)?[　 ]*チェック＆トライ\s*</p>", "", h)   # 次の見出しが混ざったもの
    h = MATH_SEG.sub(fix_math, h.replace("$$</p>", "</p>") if h.count("$$") % 2 else h)
    for a, b in QTEXT:
        h = a.sub(b, h)
    h = MATH_SEG.sub(clean_tex, join_braces(h))
    h = re.sub(r"\$´", "'$", h).replace("´", "′")
    h = re.sub(r"'\$\$(?=\()", "'", h)
    h = re.sub(r"[　 \u00a0]{3,}(?=[(（]\d+[)）])", "<br>", h)   # 空白を並べて横に置いた小問は改行する
    h = re.sub(r"[　 \u00a0]{3,}", "　", h)
    # 数学Aの問題の解答に，まだ習っていないベクトルの記号が使われているもの
    h = re.sub(r"<p>一般に，2頂点 M，N について，</p>\s*<p>\$\$[^<]*?MN[^<]*?\$\$</p>\s*<p>（\$a\$，\$b\$，\$c\$ は0以上の整数）</p>\s*<p>であるとき，",
               "<p>一般に，頂点 M から，$x$ 軸，$y$ 軸，$z$ 軸の正の向きにそれぞれ $a$，$b$，$c$（0以上の整数）だけ進んだ頂点を N とすると，", h)
    # 指示の文が抜けている問題（一般角で答える方程式）
    if h.startswith("<p>(1)　$\\sin \\theta = \\frac{\\sqrt{3}}{2}$<br>(2)　$\\cos \\theta =0$"):
        h = "<p>次の方程式を解け。$\\theta$ は一般角で答えよ。</p>\n" + h
    return re.sub(r"(?<!\()\*\*(?!\))", "", h)   # 太字の記号だけを消す。式の番号の (**) は残す

UNIT = r"\\(?:text|mathrm)\{\s*[A-ZＡ-Ｚ]+\s*\}|[A-ZＡ-Ｚ]"
Z2H = {i: i - 0xFEE0 for r in ((0xFF10, 0xFF1A), (0xFF21, 0xFF3B), (0xFF41, 0xFF5B)) for i in range(*r)}

def wide_math(m):
    """式の中の全角の文字を半角にし，点の名前は立体でひと続きに，isin は i sin にする"""
    t = re.sub(r"(?<![\\A-Za-z])i(sin|cos)(?![a-z])", r"i\\\1 ", m.group(0))
    if r"\text" not in t:       # acos^2θ や xlogx のように，文字に続けて打たれた関数の名前を立体にする
        t = re.sub(r"(\\[A-Za-z]+)|[A-Za-z]+", lambda k: k.group(1) or re.sub(r"(sin|cos|tan|log)", r"\\\1 ", k.group(0)), t)
    def pt(k):
        s = k.group(0)
        if s.startswith("\\") and not re.match(UNIT, s) or not re.search(r"[Ａ-Ｚ]|\\text", s):
            return s
        s = re.sub(r"\\(?:text|mathrm)\{([^{}]*)\}", r"\1", s).translate(Z2H).replace(" ", "")
        return s if s in ("V", "S", "T", "L", "N") else r"\mathrm{%s}" % s
    t = re.sub(r"\\text\{([\d：:])\}", r"\1", t.replace("Ⅽ", "C").replace(r"\bigtriangleup", r"\triangle")).replace("：", ":")
    t = re.sub(r"\\(?!text\{|mathrm\{)[A-Za-z]+|(?:%s)+" % UNIT, pt, t)
    return t.translate(Z2H).replace("（", "(").replace("）", ")") if r"\text" not in t else t.translate(Z2H)

def wide(h):
    """類題の全角と半角の混ざりをそろえる（式の外は，角度の記号の後ろの余分な空白も取る）"""
    out, i = "", 0
    def prose(s):
        P = re.split(r"(<[^>]*>)", s)
        for j in range(0, len(P), 2):
            P[j] = re.sub(r"°[ \u00a0]+(?=[)）＝＋－÷×，、。])", "°", P[j].replace("Ⅽ", "C").translate(Z2H))
        return "".join(P)
    for m in MATH_SEG.finditer(h):
        out += prose(h[i:m.start()]) + wide_math(m)
        i = m.end()
    return out + prose(h[i:])

LAB = re.compile(r"(^|[>　\s$）)．。，])[(（](\d)[)）](?=[　 \u00a0$<a-zA-Z（(|ァ-ヶ一-龥])")

def fix_labels_a(a):
    """解答の側で，小問や解答例の番号が数式の中に入ったものを外に出す"""
    a = re.sub(r"(<p>(?:<img[^>]*>)?)\$\((\d+)\)\s+(?=[^$\s=])", r"\1(\2)　$", a)
    return re.sub(r"(解答例|別解)\$(\d) (?=[^$])", r"\1\2　$", a)

def fix_labels(q, a):
    """小問の番号の乱れを直す：数式の中に入った番号を外に出し，同じ番号が2回出るものは，解答の番号に合わせて振り直す"""
    def nums(h):
        return [int(m.group(2)) for m in LAB.finditer(re.sub(r"\$[^$]*\$", "$$", h))]
    q = re.sub(r"\$\((\d+)\)\s+(?=[^$\s=])", lambda m: "(%s)　$" % m.group(1), q)
    top = nums(q)
    if not top or len(top) == 1 and top[0] == 1 and "(2)" not in q and "（2）" not in q:
        return q
    q = re.sub(r"\$\((\d)\)\s+(?=[^$])", lambda m: "　(%s)　$" % m.group(1), q)
    q = re.sub(r"\$_\{\}\((\d)\)\$", lambda m: "　(%s)" % m.group(1), q)
    have = set(nums(q))
    for n in range(2, 10):      # $x^2(2)$　$y^2$ のように，式の終わりに次の番号が付いたもの
        if n not in have and n - 1 in have:
            q2 = re.sub(r"\s*\(%d\)\s*\$(?=[　 ])" % n, "$　(%d)" % n, q, count=1)
            if q2 != q:
                q = q2
                have.add(n)
    q = re.sub(r"<p>　+(?=\(\d\))", "<p>", q).replace("$$　(", "　(")
    L, A = nums(q), sorted(set(nums(a)))
    if len(L) > 1 and L != list(range(1, len(L) + 1)) and A == list(range(1, len(L) + 1)):
        it = iter(range(1, len(L) + 1))
        q = LAB.sub(lambda m: "%s(%d)" % (m.group(1), next(it)), q)
    return q

UNIV = r"[ 　]*（\s*(?:第\d+章\s*)?(?:Level ?up問題|Step ?Up|実戦|章末問題|思考力問題)\s*\d[^（）<]*(?:（([^（）<]*)）)?([^（）<]*)）"
MEMO = r"数値|刻みで|scipy|python|mpmath|sympy|乱数|全部調べ|すべて数え|全部書き出|二分法|直接足す|直接計算すると|外積|標準正規分布で|分数のまま"

def tidy_page(h):
    """制作用のメモ（問題集の中の番号・（自作）・計算機での検算）を本文から消す"""
    h = h.replace("（自作）", "").replace("類題：自作（", "類題：（")
    h = re.sub(UNIV, lambda m: "（%s%s）" % (re.sub(r"^\d+\s*", "", m.group(1)), "・改" if "もと" in m.group(2) else "") if m.group(1) and "大" in m.group(1) else "", h)
    h = re.sub(r"<p>[（(]?検算(?:(?!</p>).)*?(?:%s)(?:(?!</p>).)*</p>\n?" % MEMO, "", h, flags=re.S)
    h = re.sub(r"<p>同じ問題の\(2\)(?:(?!</p>).)*</p>\n?", "", h)
    h = re.sub(r"<p>\$n=10,(?:(?!</p>).)*に近づく。</p>\n?", "", h)
    h = re.sub(r"[^。<>]*(?:python|sympy|scipy|mpmath)[^。<>]*(?:。|(?=</p>))", "", h, flags=re.I)
    return re.sub(r"<p>\s*(?:（検算）)?\s*</p>\n?", "", h)

def tidy_pages():
    n = 0
    for d in (os.path.join(OUT, "p"), os.path.join(OUT, "book", "s")):
        for f in os.listdir(d):
            o = json.load(open(os.path.join(d, f)))
            if not o.get("html"):
                continue
            h = tidy_page(o["html"])
            if h != o["html"]:
                o["html"] = h
                json.dump(o, open(os.path.join(d, f), "w"), ensure_ascii=False)
                n += 1
    print("制作用のメモを消したページ: %d件" % n)

LEVEL = {"数学Ⅰ": 1, "数学A": 1, "数学Ⅱ": 2, "数学B": 3, "数学C": 4, "数学Ⅲ": 5}

SUM_NOTE = r"<p>（記号 $\sum$ は数学Bで習う和の記号で，$\displaystyle\sum_{k=1}^{n}a_k$ は $a_1+a_2+\cdots+a_n$ のことである。）</p>"

def level_fix(per, props):
    """先の科目を使う問題は，その科目の命題だけに置く（数学Ⅰの類題に2倍角の問題が出ないようにする）。
    例外は tools/q_level.json：keep＝前の科目にも残す，move＝割り当てを移す"""
    try:
        conf = json.load(open(os.path.join(os.path.dirname(FIGMAP_PATH), "q_level.json")))
    except Exception:
        conf = {}
    for k in per:                                          # 同じ問題が2回入っているもの，別の問題集と重なるものを省く
        ids = set(conf.get("drop", []))
        per[k] = [i for i in per[k] if not (i["id"] in ids or ids.add(i["id"]))]
    num = {p["n"]: p["id"] for p in props if p["k"] == "入試定石"}
    lv = {p["id"]: LEVEL.get(p["subj"], 1) for p in props}
    at = {(p["subj"], p["n"]): p["id"] for p in props if p["k"] != "入試定石"}
    for q, key in conf.get("move", {}).items():
        it = next((i for v in per.values() for i in v if i["id"] == q), None)
        if it and tuple(key) in at:
            joseki = {p["id"] for p in props if p["k"] == "入試定石"}
            for k in per:
                if k not in joseki:
                    per[k] = [i for i in per[k] if i["id"] != q]
            per.setdefault(at[tuple(key)], []).append(it)
    src = {i["id"]: i for v in per.values() for i in v}
    for q, nums in conf.get("del", {}).items():            # 入試定石の内容と合わない割り当てを外す
        for k in (num.get(m) for m in nums):
            if k in per:
                per[k] = [i for i in per[k] if i["id"] != q]
    top, keep, n = {}, set(conf.get("keep", [])), 0
    v0 = {k: list(v) for k, v in per.items()}
    for k, v in per.items():
        for i in v:
            top[i["id"]] = max(top.get(i["id"], 0), lv[k])
    # 同じ科目の中でも，教科書で後に出る章・節の命題を使う問題は，後の方だけに置く
    pos = {}
    for p in props:
        if p["k"] == "入試定石":
            pos[p["id"]] = (p.get("_ch") or 0, 0)
        else:
            m = re.match(r"(\d+)\.(\d+)", p["n"])
            pos[p["id"]] = (int(m.group(1)), int(m.group(2))) if m else (0, 0)
    subj = {p["id"]: p["subj"] for p in props}
    last = {}
    for k, v in per.items():
        for i in v:
            t = (i["id"], subj[k])
            last[t] = max(last.get(t, (0, 0)), pos[k])
    def late(k, i):
        a, b = pos[k], last[(i["id"], subj[k])]
        return 0 if not a[0] or i["id"] in keep else 2 if a[0] < b[0] else 1 if a[1] and a[1] < b[1] else 0
    for k in list(per):
        w = [i for i in per[k] if late(k, i) < 2]
        per[k] = [i for i in w if not late(k, i)] or w     # 節の違いだけなら，類題が0問になるときは残す
        n += len(v0[k]) - len(per[k])
    for q, nums in conf.get("add", {}).items():            # 入試定石への追加の割り当て
        it = src.get(q)
        for num in nums:
            k = next((p["id"] for p in props if p["k"] == "入試定石" and p["n"] == num), None)
            if it and k and all(i["id"] != q for i in per.get(k, [])):
                per.setdefault(k, []).append({**it, "adv": False})
                top[q] = max(top.get(q, 0), lv[k])
    for k in list(per):
        w = [i for i in per[k] if i["id"] in keep or lv[k] == top[i["id"]]]
        n += len(per[k]) - len(w)
        if w:
            per[k] = w
        else:
            del per[k]
    joseki = {p["id"] for p in props if p["k"] == "入試定石"}   # 入試定石で扱う発展の問題は，教科書の命題には置かない
    inj = {i["id"] for k in joseki for i in per.get(k, [])}
    for k in list(per):
        if k not in joseki:
            per[k] = [i for i in per[k] if not (i["adv"] and i["id"] in inj)]
            if not per[k]:
                del per[k]
    # まとめた定石に付いていた問題を，まとめ先の定石にも置く（先の科目の問題には断りを付ける）
    for num, qs in conf.get("link", {}).items():
        k = next((p["id"] for p in props if p["k"] == "入試定石" and p["n"] == num), None)
        for q, need in qs.items():
            if k and q in src and all(i["id"] != q for i in per.get(k, [])):
                it = src[q]
                note = "<p>（%sを学んでから解く問題）</p>\n" % need if need else ""
                per.setdefault(k, []).append({**it, "adv": False, "q": note + it["q"]})
    for p in props:                                        # 数学Bの前に Σ が出てくる解答には意味を添える
        if p["subj"] in ("数学Ⅰ", "数学A", "数学Ⅱ"):
            per_p = per.get(p["id"], [])
            for j, i in enumerate(per_p):
                if "\\sum" in i["a"] or "\\sum" in i["q"]:
                    per_p[j] = {**i, "a": SUM_NOTE + i["a"]}
    print("先の科目を使うので外した類題: %d" % n)

def export_problems(props, by_key, pages):
    """公開にチェックした問題を，命題ごとの類題として data/q/<命題id>.json に書き出す"""
    qdir = os.path.join(OUT, "q")
    os.makedirs(os.path.join(qdir, "src"), exist_ok=True)
    field_subj = {}
    for p in props:
        if p["field"]:
            field_subj.setdefault(p["field"], p["subj"])
    rows, cur = [], None
    try:
        while True:
            body = {"page_size": 100, "filter": {"and": [
                {"property": "公開", "checkbox": {"equals": True}},
                {"property": "問題別の命題", "rich_text": {"is_not_empty": True}}]},
                "sorts": [{"timestamp": "created_time", "direction": "ascending"}]}
            if cur:
                body["start_cursor"] = cur
            r = api("POST", "databases/%s/query" % PROB_DB, body)
            rows += r["results"]
            if not r.get("has_more"):
                break
            cur = r["next_cursor"]
    except RuntimeError as e:
        print("問題データベースを読めず（連携の共有を確認）:", str(e)[:160])
        return
    try:
        figmap = json.load(open(FIGMAP_PATH))
    except Exception:
        figmap = {}
    try:  # 発展の扱いにする練磨の問題 {ページidの末尾8字: [番号]}
        rmadv = json.load(open(os.path.join(os.path.dirname(FIGMAP_PATH), "rm_adv.json")))
    except Exception:
        rmadv = {}
    per, keep_src, miss = {}, set(), []
    for row in rows:
        pid = nid(row["id"])
        pr = row["properties"]
        field = ((pr.get("分野") or {}).get("select") or {}).get("name", "")
        subj = field_subj.get(field, "")
        mp = parse_map(plain(pr["問題別の命題"]["rich_text"]), subj)
        path = os.path.join(qdir, "src", pid + ".json")
        keep_src.add(pid + ".json")
        try:
            old = json.load(open(path))
        except Exception:
            old = None
        if old and old.get("edited") == row["last_edited_time"] and old.get("v") == VERSION + QV and not FULL:
            items = old["items"]
        else:
            ctx = Ctx(subj, {}, by_key, pages)
            items = split_problems(fill_figs(blocks_html(children(row["id"]), ctx), figmap.get(pid)))
            json.dump({"v": VERSION + QV, "edited": row["last_edited_time"], "items": items}, open(path, "w"), ensure_ascii=False)
            print("  類題:", plain(pr["問題"]["title"]), "%d問" % len(items))
        for it in items:
            for key in mp.get(it["n"]) or [(m.group(1) or JOSEKI_SUBJ.get(m.group(3).split("-")[0] if m.group(2) == "入試定石" else "", subj), m.group(3)) for m in PROB_TOKEN.finditer(it.get("to", ""))]:
                p = by_key.get(tuple(MERGED[key[1]]["q"]) if key[1] in MERGED else key)
                if not p:
                    miss.append("%s %s" % (it["n"], "".join(key)))
                    continue
                per.setdefault(p["id"], []).append({"id": pid[-8:] + "-" + it["n"], "adv": p["k"] != "入試定石" and it["n"] in rmadv.get(pid[-8:], []), "q": fix_labels(polish(boxes(it["q"])), polish(it["a"])), "a": fix_labels_a(polish(it["a"]))})
    level_fix(per, props)
    for f in os.listdir(os.path.join(qdir, "src")):
        if f not in keep_src:
            os.remove(os.path.join(qdir, "src", f))
    for f in os.listdir(qdir):
        if f.endswith(".json") and f[:-5] not in per:
            os.remove(os.path.join(qdir, f))
    for k, v in per.items():
        v = [dict(it, q=wide(it["q"]), a=wide(it["a"])) for it in v]
        json.dump({"items": v}, open(os.path.join(qdir, k + ".json"), "w"), ensure_ascii=False)
    for p in props:
        p["nq"] = len(per.get(p["id"], []))
        p["nqa"] = sum(1 for q in per.get(p["id"], []) if q["adv"])
    print("類題: %d件の問題ページから %d命題に書き出し" % (len(rows), len(per)))
    for m in miss[:20]:
        print("  命題が見つからない:", m)

# ---- 本の構造 ----
def child_pages(page_id):
    return [b for b in children(page_id) if b["type"] == "child_page"]

def prop_spans(h):
    """<div class="prop" data-p="…">…</div> の範囲を，入れ子の div を数えて切り出す"""
    out = {}
    for m in re.finditer(r'<div class="prop" data-p="([0-9a-f]+)">', h):
        depth = 0
        for t in re.finditer(r"<div\b|</div>", h[m.start():]):
            depth += 1 if t.group(0) != "</div>" else -1
            if depth == 0:
                out.setdefault(m.group(1), (m.start(), m.start() + t.end()))
                break
    return out

def sync_props():
    """教科書の側で命題の文を直しても命題ページの更新日時は変わらないので，枠の中身を教科書からそろえる"""
    sdir, pdir, n = os.path.join(OUT, "book", "s"), os.path.join(OUT, "p"), 0
    for f in sorted(os.listdir(sdir)):
        h = json.load(open(os.path.join(sdir, f))).get("html", "")
        for pid, (a, b) in prop_spans(h).items():
            path = os.path.join(pdir, pid + ".json")
            if not os.path.exists(path):
                continue
            d = json.load(open(path))
            sp = prop_spans(d.get("html", "")).get(pid)
            if sp and d["html"][sp[0]:sp[1]] != h[a:b]:
                d["html"] = d["html"][:sp[0]] + h[a:b] + d["html"][sp[1]:]
                json.dump(d, open(path, "w"), ensure_ascii=False)
                n += 1
    print("命題ページの枠を教科書にそろえた: %d件" % n)

UNI = [None, (r"\\(?:mathrm|text|boldsymbol)\{([^{}]*)\}", r"\1")]
SUP = str.maketrans("0123456789+-=()nxkabpi", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁼⁽⁾ⁿˣᵏᵃᵇᵖⁱ")
SUB = str.maketrans("0123456789+-=()nxkapijm", "₀₁₂₃₄₅₆₇₈₉₊₋₌₍₎ₙₓₖₐₚᵢⱼₘ")
SYM = {"alpha": "α", "beta": "β", "gamma": "γ", "theta": "θ", "pi": "π", "varphi": "φ", "leqq": "≦", "geqq": "≧", "times": "×", "cdot": "・", "cdots": "…",
       "ldots": "…", "int": "∫", "infty": "∞", "to": "→", "pm": "±", "mp": "∓", "neq": "≠", "perp": "⊥", "displaystyle": "", "sin": "sin ", "cos": "cos ", "tan": "tan ", "log": "log ", "Delta": "Δ", "quad": " ", "left": "", "right": "", "lvert": "|", "rvert": "|", "parallel": "∥", "triangle": "△", "angle": "∠"}

def plain_math(t):
    """見出しの数式を，地図や一覧で読めるふつうの文字にする"""
    def conv(s):
        s = re.sub(r"\\([A-Za-z]+)(?![A-Za-z])\s?", lambda m: SYM.get(m.group(1), m.group(0)), s)
        for a, b in UNI[1:]:
            s = re.sub(a, b, s)
        for _ in range(4):
            s = re.sub(r"\\(?:overrightarrow|vec)\s*(?:\{([^{}]*)\}|(\w))", lambda m: m.group(1) or m.group(2), s)
            s = re.sub(r"\\overline\s*(?:\{([^{}]*)\}|(\w))", lambda m: (m.group(1) or m.group(2)) + "の共役", s)
            s = re.sub(r"\\sqrt\s*(?:\{([^{}]*)\}|(\w))", lambda m: "√" + (m.group(2) or (m.group(1) if len(m.group(1)) < 2 else "(" + m.group(1) + ")")), s)
            s = re.sub(r"\\[dt]?frac\s*(\{[^{}]*\}|\\?\w)\s*(\{[^{}]*\}|\\[a-z]+|\w)", lambda m: "/".join(
                (lambda z: z if re.fullmatch(r"\\?\w+", z) or re.fullmatch(r"\d*[a-z]?", z) else "(" + z + ")")(g.strip("{}")) for g in m.groups()), s)
            s = re.sub(r"\^\s*(?:\{([^{}]*)\}|(\\[a-z]+|.))", lambda m: (lambda z: z.translate(SUP) if all(ord(c) in SUP for c in z) else "^(" + z + ")" if len(z) > 1 else "^" + z)(m.group(1) or m.group(2)), s)
            s = re.sub(r"_\s*(?:\{([^{}]*)\}|(.))", lambda m: (m.group(1) or m.group(2)).translate(SUB), s)
        s = re.sub(r"\\([A-Za-z]+)\s?", lambda m: SYM.get(m.group(1), m.group(1)), s)
        s = re.sub(r"\\[ ,;!]", "", s).replace("\\{", "{").replace("\\}", "}")
        s = re.sub(r"(?<=[a-z])(?=(?:sin|cos|tan|log) )", " ", re.sub(r" (?=[₀-₎ₐ-ₜ])", "", s))
        return re.sub(r"[{}]", "", s).replace("-", "−").replace("'", "′")
    t = html.unescape(re.sub(r"<[^>]+>", "", t))
    return re.sub(r"\s+", " ", re.sub(r"\$([^$]*)\$", lambda m: conv(m.group(1)), t)).strip()

def joseki_polish(props):
    """入試定石：短い見出し・使う場面の一言（tools/joseki.json）・図を付け，制作用のメモを消す"""
    try:
        conf = json.load(open(os.path.join(os.path.dirname(FIGMAP_PATH), "joseki.json")))
    except Exception:
        conf = {}
    page = {}
    for p in props + [{"id": m["id"], "n": n, "k": "入試定石", "ref": m["ref"]} for n, m in MERGED.items()]:
        if p["k"] != "入試定石":
            continue
        c = conf.get(p["n"], {})
        if c.get("cue"):
            p["cue"] = c["cue"]
        f = os.path.join(OUT, "p", p["id"] + ".json")
        try:
            d = json.load(open(f))
            h = re.sub(r"[^。<>]*(?:python|sympy)[^。<>]*(?:。|(?=</p>))", "", d["html"], flags=re.I)
            h = re.sub(r"<p>\s*(?:（検算）)?\s*</p>\n?", "", h)
            if h != d["html"]:
                d["html"] = h
                json.dump(d, open(f, "w"), ensure_ascii=False)
        except Exception:
            pass
        if not p.get("ref"):
            continue
        rid, anchor = p["ref"]
        rf = os.path.join(OUT, "book", "s", rid + ".json")
        d = page.get(rid) or page.setdefault(rid, json.load(open(rf)))
        h = d.get("html", "")
        i = h.find('id="' + anchor + '"')
        if i < 0:
            continue
        e = h.find("</h3>", i) + 5
        p["short"] = c.get("short") or plain_math(re.sub(r"^(?:数学[ⅠⅡⅢABC]\s*)?(?:入試定石|定石)[ⅠⅡⅢABC\d.\-]+[a-z]?[\s　]*", "", re.sub(r"<[^>]+>", "", h[h.find(">", i) + 1:e - 5])))
        j = min([k for k in (h.find("<h3", e), h.find("<h2", e), len(h)) if k > 0])
        s = re.sub(r'<p class="cue">.*?</p>\n?|<figure class="jf">.*?</figure>\n?', "", h[e:j], flags=re.S)
        if c.get("fig"):
            fg = '<figure class="jf"><img src="figs/ref/%s.svg" alt="" loading="lazy"><figcaption>%s</figcaption></figure>\n' % (c["fig"], html.escape(c["cap"]))
            k = s.find("<b>使う場面</b>")
            k = k if k > 0 else s.find("<b>まず書いてみる</b>")
            k = s.rfind("<div", 0, k) if k > 0 else -1
            s = s[:k] + fg + s[k:] if k > 0 else s + fg
        # 「図示せよ」「グラフをかけ」の答えの図。exf は例題の解答の終わり，ruf は類題の解答の終わりに入れる
        for key in ("exf", "ruf"):
            if not c.get(key):
                continue
            fg = '<figure class="jf"><img src="figs/ref/%s.svg" alt="" loading="lazy"><figcaption>%s</figcaption></figure>\n' % (c[key][0], html.escape(c[key][1]))
            if key == "exf":
                k = s.find('<div class="ex">')
                k = close_div(s, k) if k >= 0 else -1
            else:
                k = s.find("<b>類題")
                k = s.find("</details>", k) if k >= 0 else -1
            if k > 0:
                s = s[:k] + fg + s[k:]
        d["html"] = h[:e] + s + h[j:]
    for rid, d in page.items():
        json.dump(d, open(os.path.join(OUT, "book", "s", rid + ".json"), "w"), ensure_ascii=False)

def close_div(h, i):
    """h[i] から始まる <div> の，閉じる </div> の位置"""
    n = 0
    for m in re.finditer(r"<div\b|</div>", h[i:]):
        n += 1 if m.group(0) != "</div>" else -1
        if n == 0:
            return i + m.start()
    return -1

def book_figs(props):
    """教科書の命題に，このサイトで描いた図（figs/bk，対応は tools/bookfig.json）を付ける"""
    try:
        conf = json.load(open(os.path.join(os.path.dirname(FIGMAP_PATH), "bookfig.json")))
    except Exception:
        return
    old = re.compile(r'<figure class="jf bk">.*?</figure>\n?', re.S)
    page, seen = {}, {}
    def put(h, i, L):
        j = close_div(h, i)
        if j < 0 or not L:
            return h
        return h[:j] + "".join('<figure class="jf bk"><img src="figs/bk/%s.svg" alt="" loading="lazy"><figcaption>%s</figcaption></figure>\n' % (f, html.escape(c)) for f, c in L) + h[j:]
    for p in props:
        if p["k"] == "入試定石":
            continue
        name = p["subj"][2:] + p["n"]
        # 教科書では，同じ節の同じ図は1回だけ出す。命題のページでは，束の中で1回だけ出す
        for path, key in ((os.path.join(OUT, "p", p["id"] + ".json"), p.get("g") or p["id"]), (os.path.join(OUT, "book", "s", str(p.get("at")) + ".json"), p.get("at"))):
            if path not in page:
                try:
                    page[path] = json.load(open(path))
                except Exception:
                    continue
                page[path]["_h"] = page[path].get("html", "")
                page[path]["html"] = old.sub("", page[path]["_h"])
            d = page[path]
            h = d.get("html", "")
            L = conf.get(name, []) if key == p.get("at") else conf.get("p:" + name) or conf.get(name, [])
            i = h.find('<div class="prop" data-p="%s"' % p["id"])
            if i < 0:
                i = h.find('<div class="prop"') if key != p.get("at") else -1
            M = [x for x in L if (key, x[0]) not in seen]
            if i >= 0 and M:
                d["html"] = put(h, i, M)
                for x in M:
                    seen[(key, x[0])] = 1
    # 節のページでは，図を枠の中から外し，その図の問題を説明している段落のすぐ後ろに置く（place）
    for path, d in page.items():
        for x, where in conf.get("hide", {}).items():
            if where == "both" or "/book/s/" in path:
                d["html"] = re.sub(r'<figure><img src="data/img/%s\.[^>]*>.*?</figure>' % x, "", d["html"], flags=re.S)
    for x in conf.get("place", []):
        d = page.get(os.path.join(OUT, "book", "s", x["s"] + ".json"))
        i = d["html"].find(html.escape(x["after"], quote=False)) if d else -1
        j = d["html"].find("</p>", i) if i >= 0 else -1
        if j < 0:
            print("図の置き場所が見つからない", x["s"], x["after"])
            continue
        src = x["f"] if "/" in x["f"] else "figs/bk/%s.svg" % x["f"]
        d["html"] = d["html"][:j + 4] + '\n<figure class="jf bk"><img src="%s" alt="" loading="lazy"><figcaption>%s</figcaption></figure>' % (src, html.escape(x["c"])) + d["html"][j + 4:]
    # 例題の答えがそのまま描かれている図は，節のページではその例題の解答の中に移す（inans）
    for x in conf.get("inans", []):
        d = page.get(os.path.join(OUT, "book", "s", x["s"] + ".json"))
        h = d["html"] if d else ""
        m = re.search(r'<figure(?:(?!</figure>).)*?%s\.svg(?:(?!</figure>).)*</figure>\n?' % x["f"], h, re.S)
        i = h.find("<b>例題%d" % x["ex"])
        while i >= 0 and h[i + len("<b>例題%d" % x["ex"])].isdigit():
            i = h.find("<b>例題%d" % x["ex"], i + 1)
        if not m or i < 0:
            print("解答に移す図が見つからない", x["f"], x["ex"])
            continue
        j = h.find("</details>", i)
        if j < 0 or h.find("<details", i, j) < 0:
            print("解答に移す図の行き先がない", x["f"], x["ex"])
            continue
        if x.get("before"):
            k = h.find("<p>(%d)" % x["before"], h.find("</summary>", i), j)
            j = k if k >= 0 else j
        g = m.group(0).strip()
        if x.get("c"):
            g = re.sub(r"<figcaption>.*?</figcaption>", lambda _: "<figcaption>%s</figcaption>" % x["c"], g, flags=re.S)
        if m.start() < j:
            h = h[:m.start()] + h[m.end():j] + g + "\n" + h[j:]
        else:
            h = h[:j] + g + "\n" + h[j:m.start()] + h[m.end():]
        d["html"] = h
    # 命題のページで，図をかく例題の答えの図（pans：命題の id → [図, 説明]）を，その例題の解答の終わりに入れる
    for pid, (src, cap) in conf.get("pans", {}).items():
        path = os.path.join(OUT, "p", pid + ".json")
        if path not in page:
            try:
                page[path] = json.load(open(path))
            except Exception:
                continue
            page[path]["_h"] = page[path].get("html", "")
            page[path]["html"] = old.sub("", page[path]["_h"])
        h = page[path]["html"]
        i = h.find("<b>例題")
        j = h.find("</details>", i) if i >= 0 else -1
        if j < 0:
            print("例題の解答が見つからない", pid)
            continue
        page[path]["html"] = h[:j] + '<figure class="jf bk"><img src="%s" alt="" loading="lazy"><figcaption>%s</figcaption></figure>\n' % (src, html.escape(cap)) + h[j:]
    for path, d in page.items():
        if d.pop("_h") != d.get("html", ""):
            json.dump(d, open(path, "w"), ensure_ascii=False)

def group_props(props):
    """命題の束（tools/meidai.txt）：親に short（短い名前）と mem（含む命題），子に g（親）を付ける"""
    try:
        lines = open(os.path.join(os.path.dirname(FIGMAP_PATH), "meidai.txt"), encoding="utf-8").read().split("\n")
    except Exception:
        return
    by = {(p["subj"], p["n"]): p for p in props if p["k"] != "入試定石"}
    subj = None
    for l in lines:
        l = l.strip()
        if l.startswith("## "):
            subj = l[3:].strip()
        if not l or l.startswith("#"):
            continue
        a, _, m = l.partition(" | ")
        n, _, t = a.strip().partition(" ")
        p = by.get((subj, n))
        if not p:
            print("命題の束：番号なし", subj, n)
            continue
        p["short"] = t.strip()
        kids = [by[(subj, k)] for k in m.split() if (subj, k) in by]
        for q in kids:
            q["g"] = p["id"]
        if kids:
            p["mem"] = [q["id"] for q in props if q is p or q in kids]
            ids = set()                                    # 束の中で重なる類題を除いた数
            for i in p["mem"]:
                try:
                    ids |= {q["id"] for q in json.load(open(os.path.join(OUT, "q", i + ".json")))["items"]}
                except Exception:
                    pass
            p["nqu"] = len(ids)

def main():
    if not TOKEN:
        sys.exit("NOTION_TOKEN がありません")
    os.makedirs(os.path.join(OUT, "book", "s"), exist_ok=True)
    os.makedirs(os.path.join(OUT, "img"), exist_ok=True)
    if PASSWORD:
        key()
    else:
        print("CLASS_PASSWORD がないので、問題集の問題は書き出しません")
    t0 = time.time()
    props = export_props()
    by_id = {p["id"]: p for p in props}
    by_key = {(p["subj"], p["n"]): p for p in props if p["n"]}
    props = [p for p in props if p["n"] not in MERGED or p["k"] != "入試定石"]
    by_id = {p["id"]: p for p in props}
    by_key = {(p["subj"], p["n"]): p for p in props if p["n"]}
    set_merged(by_key)
    print("命題DB: %d件" % len(props))

    root_kids = child_pages(ROOT)
    subj_pages = [b for b in root_kids if b["child_page"]["title"] in SUBJECTS]
    # 構造を先に集める（ページ間リンクのため）
    toc, pages = [], {}
    for sp in subj_pages:
        subj = sp["child_page"]["title"]
        chs = []
        for cp in child_pages(sp["id"]):
            secs = [{"id": nid(s["id"]), "title": s["child_page"]["title"], "edited": s["last_edited_time"]}
                    for s in child_pages(cp["id"])]
            chs.append({"id": nid(cp["id"]), "title": cp["child_page"]["title"], "edited": cp["last_edited_time"], "sections": secs})
            pages[nid(cp["id"])] = 1
            for s in secs:
                pages[s["id"]] = 1
        toc.append({"id": nid(sp["id"]), "title": subj, "chapters": chs})
        pages[nid(sp["id"])] = 1

    # 章の導入文と節の本文
    keep, n_new = set(), 0
    prev_toc = {}
    try:
        for s in json.load(open(os.path.join(OUT, "book", "toc.json"))):
            for c in s["chapters"]:
                prev_toc[c["id"]] = c
    except Exception:
        pass
    for s in toc:
        for c in s["chapters"]:
            pc = prev_toc.get(c["id"])
            if pc and pc.get("edited") == c["edited"] and not FULL:
                c["intro"] = pc.get("intro", "")
            else:
                ctx = Ctx(s["title"], by_id, by_key, pages)
                c["intro"] = split_fg(blocks_html([b for b in children(c["id"]) if b["type"] != "child_page"], ctx))[0]
                for name, url in ctx.imgs:
                    download(name, url)
            for sec in c["sections"]:
                path = os.path.join(OUT, "book", "s", sec["id"] + ".json")
                keep.add(sec["id"] + ".json")
                try:
                    old = json.load(open(path))
                except Exception:
                    old = None
                # 命題ページの側で文を直しても節の更新日時は変わらないので，命題の更新日時も見る
                newest = max([by_id[i]["edited"] for i in (old or {}).get("props", []) if i in by_id], default="")
                if old and old.get("edited") == sec["edited"] and old.get("v") == VERSION and newest <= old.get("pe", old["edited"]) and not FULL:
                    sec["props"] = old.get("props", [])
                    continue
                ctx = Ctx(s["title"], by_id, by_key, pages)
                body = blocks_html(children(sec["id"]), ctx)
                for name, url in ctx.imgs:
                    download(name, url)
                sec["props"] = ctx.found
                json.dump(pack({"v": VERSION, "id": sec["id"], "title": sec["title"], "subj": s["title"], "chapter": c["title"],
                           "edited": sec["edited"], "pe": max([by_id[i]["edited"] for i in ctx.found if i in by_id], default=""),
                           "props": ctx.found}, body),
                          open(path, "w"), ensure_ascii=False)
                n_new += 1
                print("  書き出し:", s["title"], c["title"], sec["title"], "命題%d 図%d" % (len(ctx.found), len(ctx.imgs)))

    # 文章を差し込む位置を調べるための一覧（tools/want_blocks.txt があるときだけ）。各節の命題の枠のブロックIDを，上から順に書く
    if os.path.exists(os.path.join(os.path.dirname(FIGMAP_PATH), "want_blocks.txt")):
        os.makedirs("status", exist_ok=True)
        json.dump({sec["id"]: [[b["type"], nid(b["id"])] for b in children(sec["id"]) if b["type"] == "synced_block" or b["type"].startswith("heading")]
                   for s in toc for c in s["chapters"] for sec in c["sections"]}, open("status/blocks.json", "w"))

    # 入試定石の参考書（科目ごとに章のページを並べる）
    ref_toc = []
    ref_pages = {}
    for sp in child_pages(REF_ROOT):
        if sp["child_page"]["title"].startswith("はじめに"):   # 参考書のはじめに（問題の解き方）
            ctx = Ctx("数学Ⅰ", by_id, by_key, pages)
            json.dump(pack({"title": sp["child_page"]["title"]}, blocks_html(children(sp["id"]), ctx)),
                      open(os.path.join(OUT, "book", "intro.json"), "w"), ensure_ascii=False)
            continue
        if sp["child_page"]["title"] not in SUBJECTS:
            continue   # 旧版などは出さない
        chs = [{"id": nid(c["id"]), "title": c["child_page"]["title"], "edited": c["last_edited_time"]} for c in child_pages(sp["id"])]
        def chn(c):
            m = re.search(r"第(\d+)章", c["title"]); return int(m.group(1)) if m else 99
        chs.sort(key=chn)
        ref_toc.append({"id": nid(sp["id"]), "title": sp["child_page"]["title"], "chapters": chs})
        for c in chs:
            pages[c["id"]] = 1
    ref_of = {}
    for s in ref_toc:
        for c in s["chapters"]:
            path = os.path.join(OUT, "book", "s", c["id"] + ".json")
            keep.add(c["id"] + ".json")
            try:
                old = json.load(open(path))
            except Exception:
                old = None
            if old and old.get("edited") == c["edited"] and old.get("v") == VERSION + REFV and not FULL and not has_merged(old):
                for k, a in old.get("refs", {}).items():
                    ref_of.setdefault(k, [c["id"], a])
                continue
            ctx = Ctx(s["title"], by_id, by_key, pages)
            body = blocks_html(children(c["id"]), ctx)
            for a, m in MERGED.items():   # 章の一覧の番号をまとめ先にそろえる
                body = body.replace("<td>%s</td>" % a, "<td>%s</td>" % m["to"][1])
                if "-" in m["to"][1]:
                    body = re.sub(r"(?:数学[ⅠⅡⅢABC] )?入試定石%s(?!\d)" % a, "%s 入試定石%s" % tuple(m["to"]), body)
            for name, url in ctx.imgs:
                download(name, url)
            for k, a in ctx.refs.items():
                ref_of.setdefault(k, [c["id"], a])
            json.dump(pack({"v": VERSION + REFV, "id": c["id"], "title": c["title"], "subj": s["title"], "chapter": "入試定石の参考書",
                       "edited": c["edited"], "props": [], "refs": ctx.refs}, drop_kihon(body)),
                      open(path, "w"), ensure_ascii=False)
            n_new += 1
            print("  参考書:", c["title"], "入試定石%d" % len(ctx.refs))
    json.dump(ref_toc, open(os.path.join(OUT, "book", "ref.json"), "w"), ensure_ascii=False, indent=1)

    # 命題ごとのページ（解説・図・例題）
    os.makedirs(os.path.join(OUT, "p"), exist_ok=True)
    keep_p, n_p = set(), 0
    for p in props:
        path = os.path.join(OUT, "p", p["id"] + ".json")
        keep_p.add(p["id"] + ".json")
        try:
            old = json.load(open(path))
        except Exception:
            old = None
        if old and old.get("edited") == p["edited"] and old.get("v") == VERSION and not FULL and not has_merged(old):
            p["ex"] = old.get("ex", 0)
            continue
        ctx = Ctx(p["subj"], by_id, by_key, pages)
        try:
            body = blocks_html(children(p["id"]), ctx)
        except RuntimeError as e:
            print("  命題ページを読めず:", p["name"], str(e)[:120])
            continue
        for name, url in ctx.imgs:
            download(name, url)
        p["ex"] = split_fg(body)[1].count('class="ex"')
        json.dump(pack({"v": VERSION, "id": p["id"], "edited": p["edited"], "ex": p["ex"]}, body),
                  open(path, "w"), ensure_ascii=False)
        n_p += 1
        if n_p % 100 == 0:
            print("  命題ページ %d件…" % n_p, flush=True)
    for f in os.listdir(os.path.join(OUT, "p")):
        if f not in keep_p:
            os.remove(os.path.join(OUT, "p", f))
    print("命題ページ: %d件を書き出し" % n_p)

    for f in os.listdir(os.path.join(OUT, "book", "s")):
        if f not in keep:
            os.remove(os.path.join(OUT, "book", "s", f))

    ref_ch = {c["id"]: int((re.search(r"第(\d+)章", c["title"]) or [0, 0])[1]) for s in ref_toc for c in s["chapters"]}
    for p in props:
        if p["id"] in ref_of:
            p["_ch"] = ref_ch.get(ref_of[p["id"]][0], 0)
    export_problems(props, by_key, pages)

    # 命題がどの節に載っているか
    where = {}
    for s in toc:
        for c in s["chapters"]:
            for sec in c["sections"]:
                for pid in sec.get("props", []):
                    where.setdefault(pid, sec["id"])
    for p in props:
        p["at"] = where.get(p["id"])
        if p["id"] in ref_of:
            p["ref"] = ref_of[p["id"]]
        p.pop("order", None)
        p.pop("_ch", None)
        p.pop("edited", None)
    tidy_pages()
    joseki_polish(props)
    group_props(props)
    book_figs(props)
    json.dump(props, open(os.path.join(OUT, "props.json"), "w"), ensure_ascii=False, separators=(",", ":"))
    json.dump(toc, open(os.path.join(OUT, "book", "toc.json"), "w"), ensure_ascii=False, indent=1)
    miss = [p for p in props if p["k"] != "入試定石" and not p["at"]]
    print("完了: 節%d件を書き出し（全%d節）、命題%d件、本文に見つからない命題%d件、%.0f秒" % (
        n_new, len(keep), len(props), len(miss), time.time() - t0))
    for p in miss[:40]:
        print("  本文になし:", p["subj"], p["k"], p["n"], p["name"])

if __name__ == "__main__":
    main()
    sync_props()
