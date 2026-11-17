"""Build the Brand Studio into one self-contained index.html.

Run from anywhere:  python3 tools/brand-studio/build.py
Reads css/tokens.css, css/components.css and the component READMEs from the repo,
so the Studio always matches the current library. Output: tools/brand-studio/index.html
"""
import json, os
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, "..", ".."))
def rd(*p): return open(os.path.join(*p), encoding="utf-8").read()
def js(s): return json.dumps(s).replace("</", "<\\/")

tok = rd(ROOT, "css", "tokens.css"); comp = rd(ROOT, "css", "components.css")
ref = "\n".join([rd(ROOT, "css", "README.md"), rd(ROOT, "components", "Desktop", "README.md"), rd(ROOT, "components", "Mobile", "README.md")])
step3 = (rd(HERE, "step3.js").replace("/*IMPORT*/", rd(HERE, "import.js") + "\n" + rd(HERE, "import-md.js") + "\n" + rd(HERE, "import-ui.js"))
  .replace("/*REF*/", js(ref))
  .replace("/*EXD*/", js(rd(HERE, "ref", "ex_desktop.html")))
  .replace("/*EXM*/", js(rd(HERE, "ref", "ex_mobile.html")))
  .replace("/*NEUTRAL*/", js(rd(HERE, "neutral.css")))
  .replace("/*DSREF*/", js(rd(HERE, "ref", "guide_ds.txt")))
  .replace("/*EXDD*/", js(rd(HERE, "ref", "ex_desktop_ds.html")))
  .replace("/*EXMD*/", js(rd(HERE, "ref", "ex_mobile_ds.html")))
  .replace("/*ICONS*/", js(rd(HERE, "ref", "icons.txt")))
  .replace("/*TPCSS*/", js(tok + "\n" + comp)))
t = rd(HERE, "template.html")
i = t.index("applyMode();\n", t.index("async function sendReq"))
t = t[:i] + step3 + t[i:]
out = t.replace("/*TOKENS*/", tok).replace("/*COMPONENTS*/", comp)
open(os.path.join(HERE, "index.html"), "w", encoding="utf-8").write(out)
print("built", len(out), "bytes")
