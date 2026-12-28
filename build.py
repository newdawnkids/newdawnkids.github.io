import re, pathlib
src = pathlib.Path("site/index.html").read_text()
U = "__SITE_URL__"

def head(title, desc, path):
    return f'''<title>{title}</title>
<meta name="description" content="{desc}">
<link rel="canonical" href="{U}{path}">
<meta property="og:title" content="{title}">
<meta property="og:description" content="{desc}">
<meta property="og:url" content="{U}{path}">
<meta property="og:type" content="website">
<link rel="stylesheet" href="styles.css">'''

pages = [
 (1,"add","Addition","Sums up to 10. Let your child use buttons or coins to count both groups, then count them together."),
 (1,"sub","Subtraction","Take away within 10. Set out objects, remove some, and ask how many are left."),
 (2,"add","Addition","Sums up to 100. Ask your child to add the tens first, then the ones, and say each step aloud."),
 (2,"sub","Subtraction","Take away within 100. A number line helps: start at the smaller number and count up to the bigger one."),
 (3,"add","Addition","Sums up to 1,000. Have your child estimate the total first, then check whether the answer is close."),
 (3,"sub","Subtraction","Take away within 1,000. After each answer, add it back to the number taken away to check it."),
]
slug = lambda g,n: f"grade-{g}-{n.lower()}-worksheets.html"
links = "<nav><h2>Worksheets by grade</h2><ul>" + "".join(
    f'<li><a href="{slug(g,n)}">Grade {g} {n.lower()} worksheets</a></li>' for g,_,n,_ in pages) + "</ul></nav>\n</main>"
index = src.replace("</main>", links)
out = pathlib.Path("dist"); out.mkdir(exist_ok=True)
for f in ["styles.css","app.js","gen.js"]:
    (out/f).write_text(pathlib.Path("site",f).read_text())
(out/"index.html").write_text(index)
for g,op,n,tip in pages:
    title = f"Free Grade {g} {n} Worksheets with Answers (Printable)"
    desc = f"Make and print Grade {g} {n.lower()} practice sheets with answers. Free, no sign-up. New questions every time."
    p = re.sub(r"<title>.*?styles\.css\">", lambda _: head(title,desc,slug(g,n)), index, flags=re.S)
    p = re.sub(r"<h1>.*?</h1>\s*<p>.*?</p>", f'<h1>Grade {g} {n.lower()} worksheets</h1>\n  <p>{tip}</p>', p, flags=re.S)
    p = p.replace(f'<option value="{g}">', f'<option value="{g}" selected>').replace(f'<option value="{op}">', f'<option value="{op}" selected>')
    p = p.replace('<p class="brand">New Dawn</p>', '<p class="brand"><a href="./">New Dawn</a></p>')
    (out/slug(g,n)).write_text(p)
urls = [""] + [slug(g,n) for g,_,n,_ in pages]
(out/"sitemap.xml").write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + "".join(f"<url><loc>{U}{u}</loc></url>" for u in urls) + "</urlset>\n")
(out/"robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {U}sitemap.xml\n")
