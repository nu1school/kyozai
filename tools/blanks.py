"""類題の問題文で消えていた空欄の枠を付ける（元の原稿では四角で囲まれていて，文字だけが残ったもの）"""
import re

KEY = re.compile(r"うめ|埋め|[当あ]てはまる|に適切|を入れ|空欄|空所|に適する|に入る")

def bl(s="　　"):
    return '<span class="bl">%s</span>' % s

def boxes(h):
    if not KEY.search(re.sub(r"<[^>]+>", "", h)):
        return h
    h = re.sub(r"\\quad\s*\\text\{([ア-ン])\}\s*\\quad\s?", r"\\boxed{\\text{\1}}", h)
    out = []
    for t in re.split(r"(</?p>|\n|<br>)", h):
        opt = re.match(r"(?:<img[^>]*>)?\[?①　", t) and "㋐" not in t      # ①～④ の選択肢の行
        t = re.sub(r"(?:^|　+ ?|(?<=欄) )([ア-ン])(?:　 ?|$| (?=～))", lambda m: bl(m.group(1)), t) if re.sub(r"\s", "", t) not in ("",) else t
        t = re.sub(r"　+([A-CX])　 ?(?=[にはが，数$0])|(?<==\$)　([A-CX])$", lambda m: bl(m.group(1) or m.group(2)), t)
        t = re.sub(r"　([㋐-㋾])(?:　 ?|$)", lambda m: bl(m.group(1)), t)
        if not opt:
            t = re.sub(r"(?<=[^\s　>)])　+([①-⑳])(?:　+ ?|$)", lambda m: bl(m.group(1)), t)
            t = re.sub(r"(?<=[(])　([①-⑳])　", lambda m: bl(m.group(1)), t)
            t = re.sub(r"^([①-⑳])(?:$|　(?=\$&lt;x))", lambda m: bl(m.group(1)), t)
        t = re.sub(r"(?:(?<=\(\d\))　)?　[　 ]*　 ?(?=[にをのはが]|して|条件|時間|[%％]|。|乗根|である|だよね|となり|から)", lambda m: ("　" if m.string[max(0, m.start() - 1):m.start()] == ")" else "") + bl(), t)
        t = re.sub(r"(?<=[=＝]\$)　{3,}\.|(?<=×)　{2,}(?=[＋＝])|次の　 　(?=に)", lambda m: ("次の" if m.group(0)[0] == "次" else "") + bl(), t)
        out.append(t)
    return "".join(out)
