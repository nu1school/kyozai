"""tools/flow/<FLOWFILE> の文章を，入試定石の参考書の「使う場面・手順」の枠と，例題の解答に書き込む。GitHub Actions から実行する。
書き方：@番号 / #1 まず書いてみる / #2 出てきた式や図 / #3 使う考え方 / #4 ほかの問題 / 段落は改行で分ける / 解> 手がかり|文（その段落の前に文を入れる）
[[定理1.3.11]] [[数学Ⅱ 定石4.1.8]] は命題へのリンク"""
import json, os, re, sys
os.environ.setdefault("NOTION_TOKEN", "")
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import notion_export as N
HERE = os.path.dirname(os.path.abspath(__file__))
P = json.load(open(os.path.join(HERE, "..", "data", "props.json")))
J = {p["n"]: p for p in P if p["k"] == "入試定石"}
K = {(p["subj"], p["k"] + p["n"]): p for p in P}
NAME = {p["id"]: p["name"] for p in P}
HEAD = {"1": "まず書いてみる", "2": "出てきた式や図と，残った条件", "3": "ここで使う考え方", "4": "ほかの問題でも使える形にする"}

def parse(t):
    out, cur, sec = {}, None, None
    for l in t.split("\n"):
        l = l.strip()
        if not l: continue
        if l[0] == "@": cur = out.setdefault(l[1:].strip(), {"s": [], "k": []}); continue
        m = re.match(r"#([1-4])(?:=(.*))?$", l)
        if m: cur["s"].append([m[2] or HEAD[m[1]], []]); continue
        if l.startswith("解>"):
            a, b = l[2:].strip().split("|||"); cur["k"].append((a.strip(), b.strip())); continue
        if l.startswith("段>"):   # 段落まるごとの置きかえ
            a, b = l[2:].strip().split("|||"); cur["k"].append((a.strip(), "=" + b.strip())); continue
        cur["s"][-1][1].append(l)
    return out

def find(subj, s):
    m = re.match(r"(数学[ⅠⅡⅢABC]) (.*)", s)
    if m: subj, s = m[1], m[2]
    m = re.match(r"入試定石([ⅠⅡⅢABC]-\d+)", s)
    return J[m[1]] if m else K[(subj, s)]

def rich(t, subj):
    out = []
    for x in re.split(r"(\$[^$]+\$|\[\[[^\]]+\]\]|\*\*[^*]+\*\*)", t):
        if not x: continue
        if x[0] == "$": out.append({"type": "equation", "equation": {"expression": x[1:-1]}})
        elif x[:2] == "[[": out.append({"type": "mention", "mention": {"type": "page", "page": {"id": find(subj, x[2:-2])["id"]}}})
        elif x[:2] == "**": out.append({"type": "text", "text": {"content": x[2:-2]}, "annotations": {"bold": True}})
        else: out.append({"type": "text", "text": {"content": x}})
    return out

def para(t, subj, bold=False):
    if t.startswith("$$"): return {"type": "equation", "equation": {"expression": t.strip("$").strip()}}
    r = rich(t, subj)
    if bold:
        for x in r: x["annotations"] = {"bold": True}
    if t.startswith("- "): return {"type": "bulleted_list_item", "bulleted_list_item": {"rich_text": rich(t[2:], subj)}}
    return {"type": "paragraph", "paragraph": {"rich_text": r}}

def txt(b):
    t = b["type"]
    return "".join("$" + x["equation"]["expression"] + "$" if x["type"] == "equation" else x.get("plain_text", "") for x in b[t].get("rich_text", [])) if t != "equation" else "$$" + b[t]["expression"]

def norm(t): return t.replace(" ", "").replace("\\dfrac", "\\frac").replace("\\displaystyle", "")

def plain(x):
    """書きこむ段落を txt と同じ形の文字にする（リンクは題名になるので，番号の部分だけで比べない）"""
    if x["type"] == "equation": return "$$" + x["equation"]["expression"]
    return "".join("$" + r["equation"]["expression"] + "$" if r["type"] == "equation" else NAME.get(r["mention"]["page"]["id"], "") if r["type"] == "mention" else r["text"]["content"] for r in x[x["type"]]["rich_text"])

def blocks(d, subj):
    out = []
    for h, L in d["s"]:
        out.append(para(h, subj, True)); out += [para(l, subj) for l in L]
    return out

def walk(bs):
    for b in bs:
        yield b
        if b.get("has_children") and b["type"] not in ("child_page", "synced_block"):
            yield from walk(N.children(b["id"]))

def sweep(rid):
    """ページ全体から「入試定石x.y の手順n」の「の手順n」を外す"""
    for c in walk(N.children(rid)):
        t = c["type"]; rt = c.get(t, {}).get("rich_text") if isinstance(c.get(t), dict) else None
        if not rt or "の手順" not in txt(c): continue
        old = txt(c)
        for x in rt:
            if x["type"] == "text": x["text"]["content"] = re.sub(r"((?:入試定石|基本)[\d.a-z]+)\s*の手順[\d，・と〜～]+", r"\1", x["text"]["content"])
        N.api("PATCH", "blocks/" + c["id"], {t: {"rich_text": [{k: v for k, v in x.items() if k in ("type", "text", "equation", "mention", "annotations")} for x in rt]}})
        print("外した", old[:60], flush=True)

def restore():
    """基本の項目への「の手順n」を戻す（sweep で外しすぎた分）"""
    M = json.load(open(os.path.join(HERE, "flow", "restore.json"))); left = {(m[0], m[1]): m[2] for m in M}
    sq = lambda t: re.sub(r"\s", "", t)
    for rid in dict.fromkeys(m[0] for m in M):
        for c in walk(N.children(rid)):
            t = c["type"]; rt = c.get(t, {}).get("rich_text") if isinstance(c.get(t), dict) else None
            if not rt: continue
            v = left.get((rid, sq(txt(c))))
            if not v: continue
            it = iter(v)
            for x in rt:
                if x["type"] == "text": x["text"]["content"] = re.sub(r"基本\d[\d.a-z]*", lambda m: next(it, m[0]), x["text"]["content"])
            N.api("PATCH", "blocks/" + c["id"], {t: {"rich_text": [{k: v for k, v in x.items() if k in ("type", "text", "equation", "mention", "annotations")} for x in rt]}})
            left.pop((rid, sq(txt(c))) if (rid, sq(txt(c))) in left else next(k for k in left if left[k] is v)); print("戻した", flush=True)
    for k in left: print("×残り", k[1][:80])

def scenes(name):
    """場> 番号|||文　で「使う場面」を書きかえる"""
    for l in open(os.path.join(HERE, "flow", name)):
        if not l.startswith("場>"): continue
        n, t = l[2:].strip().split("|||")
        N.api("PATCH", "pages/" + J[n]["id"], {"properties": {"使う場面": {"rich_text": [{"type": "text", "text": {"content": t[i:i + 1900]}} for i in range(0, len(t), 1900)]}}})
        print("場面", n, flush=True)

def main(names):
    bad = []
    if names == ["RESTORE"]: return restore()
    if names[0].startswith("RENUMBER"):
        import renumber
        if names[0].startswith("RENUMBER-TICKS:"): return renumber.ticks(N, names[0].split(":")[1])
        return renumber.run(N, names[0].endswith("DRY"))
    for name in names:
        if name.startswith("SWEEP"): sweep(name[5:]); continue
        if re.match(r"S\d", name): scenes(name); continue
        D = parse(open(os.path.join(HERE, "flow", name)).read()); page = {}
        for n, d in D.items():
            p = J.get(n) or dict(zip(("ref1", "subj", "ref0"), n.split()))   # 台帳に番号のない定石は「@見出しID 科目 ページID」
            rid, a = p.get("ref") or (p["ref0"], "h-" + p["ref1"]); subj = p["subj"]
            try:
                L = page.get(rid) or page.setdefault(rid, N.children(rid))
                i = next(i for i, b in enumerate(L) if N.nid(b["id"]) == a[2:])
                j = next((k for k in range(i + 1, len(L)) if L[k]["type"].startswith("heading")), len(L))
                sec = L[i + 1:j]; done = False
                for b in sec:
                    if b["type"] != "callout": continue
                    ch = N.children(b["id"])
                    head = [txt(c) for c in ch] + [txt(b)]
                    if d["s"] and (any(h.strip() in ("使う場面", HEAD["1"], HEAD["2"]) for h in head)):
                        if txt(b).strip():
                            N.api("PATCH", "blocks/" + b["id"], {"callout": {"rich_text": []}})
                        new = blocks(d, subj)
                        if len(new) == len(ch) and all(x["type"] == c["type"] for x, c in zip(new, ch)) and HEAD["1"] in head:   # 前に書いた文章の直しは，変わった段落だけ
                            for x, c in zip(new, ch):
                                if norm(plain(x)) != norm(txt(c)): N.api("PATCH", "blocks/" + c["id"], {x["type"]: x[x["type"]]})
                            done = True; continue
                        N.api("PATCH", "blocks/%s/children" % b["id"], {"children": new})
                        for c in ch: N.api("DELETE", "blocks/" + c["id"])
                        done = True; continue
                    if "例題" in "".join(head[:1] + head[-1:]) and d["k"]:
                        def ins(par, cs):
                            for w, s in list(d["k"]):
                                for q, c in enumerate(cs):
                                    if (q or s[0] == "=") and norm(txt(c)).startswith(norm(w)):
                                        if s[0] == "=":
                                            N.api("PATCH", "blocks/" + c["id"], {c["type"]: {"rich_text": rich(s[1:], subj)}})
                                        elif norm(txt(cs[q - 1])) != norm(s):
                                            N.api("PATCH", "blocks/%s/children" % par, {"children": [para(s, subj)], "after": cs[q - 1]["id"]})
                                        d["k"].remove((w, s)); break
                            for c in cs:
                                if c.get("has_children"): ins(c["id"], N.children(c["id"]))
                        ins(b["id"], ch); continue
                    # 類題の解答の「の手順n」を外す
                    for c in walk(ch):
                        t = c["type"]; rt = c.get(t, {}).get("rich_text") if isinstance(c.get(t), dict) else None
                        if not d["s"] or not rt or "の手順" not in txt(c): continue
                        for x in rt:
                            if x["type"] == "text":
                                x["text"]["content"] = re.sub(r"((?:入試定石|基本)[\d.a-z]+)\s*の手順[\d，・と〜～]+", r"\1", x["text"]["content"])
                        N.api("PATCH", "blocks/" + c["id"], {t: {"rich_text": [{k: v for k, v in x.items() if k in ("type", "text", "equation", "mention", "annotations")} for x in rt]}})
                if d["s"] and not done:   # 枠がない定石は，例題の枠の後ろに作る
                    ex = next(b for b in sec if b["type"] == "callout")
                    N.api("PATCH", "blocks/%s/children" % rid, {"after": ex["id"], "children": [{"type": "callout", "callout": {"rich_text": [], "icon": {"type": "emoji", "emoji": "📌"}, "color": "gray_background", "children": blocks(d, subj)}}]})
                    print("  枠を作った", n)
                for w, _ in d["k"]: bad.append(n + " 解の手がかりなし " + w)
                print("書いた", n, flush=True)
            except Exception as e:
                bad.append("%s %r" % (n, e)); print("失敗", n, repr(e)[:300], flush=True)
    for b in bad: print("×", b)
    print("おわり", len(bad))
    if bad: sys.exit(1)

if __name__ == "__main__":
    main(os.environ["FLOW"].split(","))
