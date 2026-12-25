"""Rebuild the standalone HTML. Python 3.10+ standard library."""
import json,gzip,base64,re,sys,subprocess
from pathlib import Path
root=Path(__file__).resolve().parent
def read(path):return (root/path).read_text(encoding='utf-8-sig')
app=json.loads(read('product.json'))
slug=app['id']
def encoded(b):return base64.b64encode(b).decode()
def payload():
 return json.loads(read('examples.json'))
texts=dict(s.split('=',1) for s in read('locale.txt').splitlines() if s)
for k,v in texts.items():assert len(v.split('|'))==11,k
config='const '+','.join(k+'='+json.dumps(v,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')for k,v in [('APP',app),('TEXT',texts),('DATA',payload())])
html='''<!doctype html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; connect-src 'none'; frame-src 'self' about:; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; worker-src blob:; media-src blob: data:; base-uri 'none'; form-action 'none'">
<link rel="icon" href="data:,"><title>'''+app['brand']+'</title><style>'+read('style.css')+'''</style></head><body>
<header></header><main></main><dialog></dialog><div id="toast" role="status"></div><script>'''+config+';\n'+read('common.js')+'\n'+read('ui.js')+'\nstart()\n</script></body></html>'
(root/'index.html').write_bytes(html.encode())
print(slug,len(html))
