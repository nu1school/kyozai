"""参考書の番号（入試定石2.9）を，命題の番号（入試定石Ⅱ-14）にそろえる。apply_flow.py から RENUMBER / RENUMBER-DRY で呼ぶ"""
import json, os, re
HERE = os.path.dirname(os.path.abspath(__file__))
D = json.load(open(os.path.join(HERE, "flow", "renum.json")))
PAT = re.compile(r"(?:(数学[ⅠⅡⅢABC])[ 　]*)?(入試定石|例題|類題)(\d+\.\d+)")

def conv(t, subj):
    def f(m):
        s = m[1] or subj; mp = D["map"].get(s, {}); n = m[3]; rest = ""
        while n not in mp and re.search(r"\.\d\d", n): rest = n[-1] + rest; n = n[:-1]   # 「1.42つの」のように後ろの数字がつながったもの
        if n not in mp: return m[0]
        v = mp[n]
        if m[2] != "入試定石": return m[2] + v + rest
        if re.match(r"[ⅠⅡⅢABC]-", v): return "入試定石" + v + rest
        return ("" if s == "数学Ⅰ" and subj == "数学Ⅰ" else "数学Ⅰ ") + "定石" + v + rest
    t = PAT.sub(f, t)
    return re.sub(r"数学([ⅠⅡⅢABC])[ 　]*入試定石(?=\1-)", "入試定石", t)

HEADS = {"出てきた形": "出てきた式や図", "出てきた形と，残った条件": "出てきた式や図と，残った条件", "ここで打つ一手": "ここで使う考え方"}

def fix(rt, subj):
    ch = False
    if len(rt) == 1 and rt[0]["type"] == "text" and rt[0]["text"]["content"].strip() in HEADS:
        rt[0]["text"]["content"] = HEADS[rt[0]["text"]["content"].strip()]; ch = True
    for x in rt:
        if x["type"] == "text":
            a = x["text"]["content"]; b = conv(a, subj)
            if a != b: x["text"]["content"] = b; ch = True
    return [{k: v for k, v in x.items() if k in ("type", "text", "equation", "mention", "annotations")} for x in rt] if ch else None

def run(N, dry):
    from apply_flow import walk
    n = 0
    for rid, subj in D["pages"].items():
        k = 0
        for c in walk(N.children(rid)):
            t = c["type"]; o = c.get(t)
            if not isinstance(o, dict): continue
            if t == "table_row":
                cells = [fix(x, subj) for x in o["cells"]]
                if not any(cells): continue
                body = {t: {"cells": [y or [{k2: v for k2, v in z.items() if k2 in ("type", "text", "equation", "mention", "annotations")} for z in x] for y, x in zip(cells, o["cells"])]}}
            else:
                r = fix(o.get("rich_text") or [], subj)
                if not r: continue
                body = {t: {"rich_text": r}}
            k += 1
            if not dry: N.api("PATCH", "blocks/" + c["id"], body)
        n += k; print(subj, rid[-6:], k, flush=True)
    print("合計", n)

def ticks(N, rid):
    """$`x`$ と書いた数式の ` を外す"""
    from apply_flow import walk
    n = 0
    def f(rt):
        ch = False; out = []
        for x in rt:
            if x["type"] == "equation" and "`" in x["equation"]["expression"]:
                x["equation"]["expression"] = x["equation"]["expression"].strip("`"); ch = True
            if x["type"] == "text" and "$`" in x["text"]["content"]:
                ch = True
                for p in re.split(r"(\$`.*?`\$)", x["text"]["content"]):
                    if p.startswith("$`"): out.append({"type": "equation", "equation": {"expression": p[2:-2]}})
                    elif p: out.append({"type": "text", "text": {"content": p}, "annotations": x.get("annotations", {})})
                continue
            out.append({k: v for k, v in x.items() if k in ("type", "text", "equation", "mention", "annotations")})
        return out if ch else None
    for c in walk(N.children(rid)):
        t = c["type"]; o = c.get(t)
        if not isinstance(o, dict): continue
        if t == "table_row":
            cells = [(f(x), x) for x in o["cells"]]
            if not any(a for a, _ in cells): continue
            body = {t: {"cells": [a or [{k: v for k, v in z.items() if k in ("type", "text", "equation", "mention", "annotations")} for z in b] for a, b in cells]}}
        else:
            r = f(o.get("rich_text") or [])
            if not r: continue
            body = {t: {"rich_text": r}}
        N.api("PATCH", "blocks/" + c["id"], body); n += 1
    print("合計", n)
