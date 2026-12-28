import{J as t,K as e,M as o}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const s=t("py7-u5-code","Automate Your Work","P7.5",[e("A First Sheet","sheet",1,"Write `save_prices(prices, path)`. `prices` is a dict: thing → price. Make a new Excel file with the header `what`, `price`, and one row for each entry, in the order of the dict.",`def save_prices(prices, path):
    wb = Workbook()
    wb.active.append(["what", "price"])
    for row in prices.items():
        wb.active.append(row)
    wb.save(path)`,"`append` takes a list or a tuple. So a pair from `items()` is already a complete row.","Make a `Workbook()`, append the header, then the pairs, and save.",{given:`from openpyxl import (Workbook,
    load_workbook)`,then:`save_prices({"ink": 12, "desk": 90},
            "p.xlsx")
ws = load_workbook("p.xlsx").active
rows = list(ws.values)`,tests:{rows:"[('what', 'price'), ('ink', 12), ('desk', 90)]"},keys:["def","save_prices(prices, path):","wb","Workbook()","wb.active.append(",'["what", "price"]',")","for row in","prices.items():","row","wb.save(path)"]}),e("From CSV to Excel","csv",1,"Write `convert(text, path)`. `text` is the content of a CSV file. Save the same rows as an Excel file. If a value consists only of digits, save it as a number (`int`).",`def convert(text, path):
    wb = Workbook()
    for row in csv.reader(text.splitlines()):
        wb.active.append(
            [int(x) if x.isdigit() else x for x in row])
    wb.save(path)`,"In a CSV file, everything is text. Excel can add up only real numbers, so you convert them here.","`csv.reader(text.splitlines())` gives you the rows as lists of texts.",{given:`import csv
from openpyxl import (Workbook,
    load_workbook)`,then:`convert("what,price\\nink,12\\n"
        "\\"desk, big\\",90", "c.xlsx")
ws = load_workbook("c.xlsx").active
rows = list(ws.values)`,tests:{rows:"[('what', 'price'), ('ink', 12), ('desk, big', 90)]"},keys:["def","convert(text, path):","wb","Workbook()","for row in","csv.reader(","text.splitlines()","):","wb.active.append(","[int(x)","if","x.isdigit()","else","x","for x in row]",")","wb.save(path)"]}),e("Mark the Late Ones","calendar",2,"The sheet has the columns `name` and `days`. Write `mark(path)`. In every row with **more than 30** days, make both cells bold. Then save the file under the same name.",`def mark(path):
    wb = load_workbook(path)
    for row in wb.active.iter_rows(min_row=2):
        if row[1].value > 30:
            for cell in row:
                cell.font = Font(bold=True)
    wb.save(path)`,"Here you need the cells themselves and not only the values. So you leave `values_only` out.","Without `values_only`, each row is a tuple of cells. `row[1].value` is the number.",{given:`from openpyxl import (Workbook,
    load_workbook)
from openpyxl.styles import Font
wb = Workbook()
for r in (["name", "days"], ["Bo", 40],
          ["Ida", 30], ["Cem", 31]):
    wb.active.append(r)
wb.save("late.xlsx")`,then:`mark("late.xlsx")
ws = load_workbook("late.xlsx").active
bold = [[bool(c.font.b) for c in row]
        for row in ws]`,tests:{bold:"[[False, False], [True, True], [False, False], [True, True]]"},keys:["def","mark(path):","wb","load_workbook(path)","for row in","wb.active.iter_rows(","min_row=2","):","if","row[1].value","> 30:","for cell in row:","cell.font","Font(bold=True)","wb.save(path)"]}),o("Every Start Adds More",2,"The program adds a row with the total. But after each start, there is one more total, and it also counts the old one. Repair `add_total(path)`: if the last row is already a `Total`, only its number changes.",`def add_total(path):
    wb = load_workbook(path)
    ws = wb.active
    total = 0
    for what, n in ws.values:
        total += n
    ws.append(["Total", total])
    wb.save(path)`,`def add_total(path):
    wb = load_workbook(path)
    ws = wb.active
    if ws.cell(ws.max_row, 1).value == "Total":
        ws.delete_rows(ws.max_row)
    total = 0
    for what, n in ws.values:
        total += n
    ws.append(["Total", total])
    wb.save(path)`,"Now the program is idempotent: one start or ten, the file looks the same.","Look at the last row **before** you add up. `ws.delete_rows(n)` removes a row, and `ws.cell(row, column)` gives you a cell.",{given:`from openpyxl import (Workbook,
    load_workbook)
wb = Workbook()
wb.active.append(["ink", 12])
wb.active.append(["desk", 90])
wb.save("t.xlsx")`,then:`for _ in range(3):
    add_total("t.xlsx")
ws = load_workbook("t.xlsx").active
rows = list(ws.values)`,tests:{rows:"[('ink', 12), ('desk', 90), ('Total', 102)]"},keys:["if","ws.cell(ws.max_row, 1)",".value",'== "Total":',"ws.delete_rows(ws.max_row)","what",'!= "Total":',"total","+= n",'ws.append(["Total", total])']}),e("Small Copies","photo",2,"Write `shrink(folder, most)`. For every `.png` in the folder, save a smaller copy in the folder `small` inside it. No side of a copy is longer than `most`, and the shape stays the same. Return the sorted names of the copies.",`def shrink(folder, most):
    out = Path(folder) / "small"
    out.mkdir(exist_ok=True)
    names = []
    for p in Path(folder).glob("*.png"):
        im = Image.open(p)
        im.thumbnail((most, most))
        im.save(out / p.name)
        names.append(p.name)
    return sorted(names)`,'`glob("*.png")` doesn’t look into `small`, so the copies aren’t made smaller again. With `rglob`, they would be.',"`thumbnail((most, most))` keeps the shape. Make the folder with `mkdir(exist_ok=True)`.",{given:`from pathlib import Path
from PIL import Image
a = Image.new("RGB", (400, 200))
a.save("a.png")
b = Image.new("RGB", (30, 60))
b.save("b.png")`,then:`names = shrink(".", 100)
shrink(".", 100)
sizes = [Image.open(p).size for p in
         ("small/a.png", "small/b.png",
          "a.png")]`,tests:{names:"['a.png', 'b.png']",sizes:"[(100, 50), (30, 60), (400, 200)]"},keys:["def","shrink(folder, most):","out","Path(folder)",'/ "small"',"out.mkdir(exist_ok=True)","names","[]","for p in",'.glob("*.png"):',"im","Image.open(p)","im.thumbnail(","(most, most)",")","im.save(","out / p.name","names.append(p.name)","return","sorted(names)"]}),e("Letters for Everybody","envelope",2,"Write `fill(template, row)`. `template` is a text with gaps like `{name}`, and `row` is a dict. Return a tuple: the subject (the first line without `Subject: `) and the text (everything after the empty line), both with the gaps filled.",`def fill(template, row):
    text = template.format(**row)
    head, body = text.split("\\n\\n", 1)
    return head.removeprefix("Subject: "), body`,'`"…".format(**row)` fills the gaps when you have the text in a file. An f-string works only for a text in your code.',"`template.format(**row)` fills everything. Then cut once at the first empty line.",{given:`T = """Subject: Your {bike} bike

Dear {name},
it is ready.

Greta"""`,tests:{'fill(T, {"name": "Bo", "bike": "City"})':"('Your City bike', 'Dear Bo,\\nit is ready.\\n\\nGreta')"},keys:["def","fill(template, row):","text","template.format(**row)","head, body",'text.split("\\n\\n", 1)',"return",'head.removeprefix("Subject: ")',",","body"]}),e("A Sheet of Photos","camera",3,'Write `row_of(pics, gap)`. `pics` is a list of pictures. Return one new picture (`"RGB"`, background `"white"`) with all of them side by side, from left to right, with `gap` pixels between them. It is as high as the highest one. All pictures begin at the top.',`def row_of(pics, gap):
    w = sum(p.width for p in pics)
    w += gap * (len(pics) - 1)
    h = max(p.height for p in pics)
    out = Image.new("RGB", (w, h), "white")
    x = 0
    for p in pics:
        out.paste(p, (x, 0))
        x += p.width + gap
    return out`,"Add `row_of([a, b], 10).show()` and press Run to see it. With two loops, a whole photo page is possible.","First calculate the size. Between 3 pictures, there are 2 gaps. Then `out.paste(p, (x, 0))`, and move `x` on.",{given:`from PIL import Image
a = Image.new("RGB", (100, 80), "red")
b = Image.new("RGB", (60, 120), "blue")`,then:"r = row_of([a, b, a], 10)",tests:{"r.size":"(280, 120)","[r.getpixel(p) for p in ((5, 5), (105, 5), (115, 100), (185, 5), (5, 100))]":"[(255, 0, 0), (255, 255, 255), (0, 0, 255), (255, 0, 0), (255, 255, 255)]"},keys:["def","row_of(pics, gap):","w","h","sum(","max(","p.width","p.height","for p in pics",")","gap","* (len(pics) - 1)","+=","out",'Image.new("RGB", (w, h), "white")',"x","out.paste(p, (x, 0))","return"]}),e("When Is the Next Start?","hourglass",3,"Write `next_run(now, hour, days)`. `now` is a `datetime`. The program starts at `hour`:00 on the weekdays in the set `days` (0 is Monday). Return the next start **after** `now`.",`def next_run(now, hour, days):
    t = now.replace(hour=hour, minute=0,
                    second=0, microsecond=0)
    while t <= now or t.weekday() not in days:
        t += timedelta(days=1)
    return t`,"This is the heart of cron. The loop runs at most seven times, so you don’t need any difficult calculation.","Start with today at this hour. Go one day further until it is later than `now` and the weekday is right.",{given:`from datetime import datetime, timedelta
D = datetime  # Monday: 2026-03-02`,tests:{"str(next_run(D(2026, 3, 2, 6, 30), 7, {0}))":"'2026-03-02 07:00:00'","str(next_run(D(2026, 3, 2, 7, 0), 7, {0}))":"'2026-03-09 07:00:00'","str(next_run(D(2026, 3, 6, 9, 0), 8, {0, 1, 2, 3, 4}))":"'2026-03-09 08:00:00'"},keys:["def","next_run(now, hour, days):","t","now.replace(","hour=hour,","minute=0,","second=0, microsecond=0",")","while","t <= now","or","t.weekday()","not in days:","+= timedelta(days=1)","return"]})]),i=JSON.parse(`{"1icbixp7v":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["D","datetime"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["D","datetime"],["next_run",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"next_run"}}}],"out":""},"3p6dc95z":{"steps":[{"l":0,"f":[{"n":"main","v":[["T","'Subject: Your {bike} bike\\\\n\\\\nDear {…'"]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["T","'Subject: Your {bike} bike\\\\n\\\\nDear {…'"],["fill",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"fill"}}}],"out":""}}`);export{s as default,i as traces};
