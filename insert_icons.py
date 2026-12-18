import json, pathlib
icons = json.loads(pathlib.Path('icons.json').read_text())
data = json.dumps(icons)
ui = pathlib.Path('ui.html')
text = ui.read_text()
marker = '<body>'
if marker not in text:
    raise SystemExit('body tag missing')
insert = '<body>\n    <script id= icons-json type=application/json>\n' + data + '\n    </script>\n'
text = text.replace('<body>\n', insert, 1)
ui.write_text(text)
