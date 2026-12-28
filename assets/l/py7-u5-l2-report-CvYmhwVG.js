import{l as a,a as e,v as t,c as o,n as r,x as s,k as n,m as i,t as l,o as h,z as p,d as m}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const u=a("py7-u5-l2-report","A Report from Many Files","Collect, add up, make it look good.","P7.5",[e("","Greta has a folder with one Excel file for each week: `week01.xlsx`, `week02.xlsx` … In which order does this program print them?",["Sorted by name",["In any order","`glob` gives them in any order. But look at the word around it."],["The newest first","`sorted` compares the names, not the dates."]],"`glob` finds all files that match. `sorted` puts them in order. Because of the zero in `week02`, week 10 comes after week 2.","What does `sorted` do with names?",{v:t(`from pathlib import Path
files = Path().glob("*.xlsx")
for p in sorted(files):
    print(p.name)`,{lang:"pyx"})}),o("py7.5-many-files","So the plan for Monday is: open every file, add the numbers, and write **one** new file. Nobody copies anything by hand.",r(3,2,{a:["sheet",0,0,"week01"],b:["sheet",0,1,"week02"],p:["terminal",1,.5,"report.py"],r:["chart",2,.5,"report"]},["a-p","b-p","p-r"],[["a p","read all rows"],["b p","read all rows"],["p r","write the sums","green"]]),"Many files in, one file out."),s("py7.5-many-files py2.3-counter","Add up the money for each bike over all files. `Counter` can add numbers, too.",`total = Counter()
for p in sorted(⟦Path().glob⟧("week*.xlsx")):
    ws = load_workbook(⟦p⟧).active
    for bike, money in ws.values:
        total[bike] ⟦+=⟧ money
print(dict(total))`.split(`
`),["open",'"week*.xlsx"',"="],"It doesn’t matter if there are 2 files or 200. If there is a new bike, the `Counter` simply begins with 0.","Which method finds files by a pattern? And what must be added?",{given:`from collections import Counter
from pathlib import Path
from openpyxl import (Workbook,
    load_workbook)
for n, a, b in (1, 300, 90), (2, 200, 0):
    wb = Workbook()
    wb.active.append(["City", a])
    wb.active.append(["Kids", b])
    wb.save(f"week{n:02}.xlsx")`,out:"{'City': 500, 'Kids': 90}"}),e("py7.5-lock-file","On Greta’s computer, the program crashes: it finds a file with the name `~$week02.xlsx`. What is that?",["Excel makes it while `week02.xlsx` is open",["A virus","It is harmless. Excel puts it there and deletes it later."],["A backup","It contains only the name of the person who has the file open."]],'Leave such files out: `if p.name.startswith("~$"): continue`. Real folders are never as tidy as in a lesson: there are open files, empty files and old copies.',"When does this file appear? Greta is working in Excel at this moment.",{art:"warning"}),o("py7.5-format","Numbers alone don’t make a report. With a few lines, the header becomes bold, the columns become wider, and prices look like prices.",n(t(`for cell in ws[1]:
    cell.font = Font(bold=True)
ws.column_dimensions["A"].width = 20
ws["B2"].number_format = "0.00"
ws.freeze_panes = "A2"`,{lang:"pyx"}),{type:"table",head:["","A","B"],rows:[["1","**bike**","**money**"],["2","City","500.00"]]}),"Bold, width, format, freeze."),i("py7.5-format","What does each line do?",{"`Font(bold=True)`":"Bold letters","`.width = 20`":"A wider column",'`.number_format = "0.00"`':"Always two digits after the point",'`.freeze_panes = "A2"`':"The header stays while you scroll"},"`number_format` changes only how the number looks. The value in the cell stays the same.","What would you do in Excel with the mouse?",{art:"sheet"}),l("py7.5-format","What does this program print?","12.3456","The format says how Excel **shows** the number: `12.35`. In the cell, there is still the exact value. This is good, because Excel calculates with the exact one.","Does the format change the value?",{v:t(`from openpyxl import Workbook
ws = Workbook().active
ws["A1"] = 12.3456
ws["A1"].number_format = "0.00"
print(ws["A1"].value)`,{out:"12.3456"}),text:!0}),e("py7.5-formula","The report needs a line with the total. When is a formula like `=SUM(B2:B9)` better than a number that Python has calculated?",["When Greta will change numbers in the file later",["Always, because Python makes mistakes","Both are right at the moment when you write the file."],["Never, Excel is too slow","A sum takes Excel no time."]],'A formula calculates again after every change. A number from Python stays as it is. So for a file that people work with, write the formula: `ws.append(["Total", "=SUM(B2:B9)"])`.',"What happens to each of them if somebody changes B3?",{art:"sheet"}),h("py7.5-many-files py7.5-save","Put the steps of the Monday report in order.",["Find all files with `glob`","Read the rows of each file","Add up the money for each bike","Write a new workbook with the sums","Save it as `report.xlsx`"],"The report is a new file. The twelve files from the shops stay as they are, so you can start the program again at any time.","What does the program need before it can add something up?",{art:"flowchart"}),e("py7.5-many-files","You start the program a second time, and all sums are too high. The report is in the same folder, and the pattern is `*.xlsx`. What happened?",["The program has read its own report",["`Counter` kept the old numbers","Every start of the program begins with an empty `Counter`."],["Excel has added the numbers","Excel wasn’t even open."]],"Save the result in **another folder**, or use a pattern that doesn’t match it, like `week*.xlsx`. A good program gives the same result, no matter how often you start it.","Which files does `*.xlsx` find after the first start?",{sure:!0,art:"folder"}),p("py7.5-many-files py7.5-format py7.5-save","Write `report(sums)`. `sums` is a dict: bike → money. Save the file `report.xlsx`: first the header `bike`, `money` in **bold**, then one row for each bike, the largest sum first. The last row is `Total` with the formula `=SUM(B2:B…)` (up to the last bike).",`def report(sums):
    wb = Workbook()
    ws = wb.active
    ws.append(["bike", "money"])
    for cell in ws[1]:
        cell.font = Font(bold=True)
    for row in sorted(sums.items(),
                      key=lambda r: -r[1]):
        ws.append(row)
    ws.append(["Total", f"=SUM(B2:B{ws.max_row})"])
    wb.save("report.xlsx")`,"Run it, and look at the sheet under your code. The app shows you every Excel file that you save.","Before you append the last row, `ws.max_row` is the row of the last bike.",{given:`from openpyxl import (Workbook,
    load_workbook)
from openpyxl.styles import Font`,then:`report({"Kids": 90, "City": 500,
        "Race": 240})
ws = load_workbook("report.xlsx").active
rows = list(ws.values)`,tests:{rows:"[('bike', 'money'), ('City', 500), ('Race', 240), ('Kids', 90), ('Total', '=SUM(B2:B4)')]",'ws["A1"].font.b, ws["A2"].font.b':"(True, False)"},keys:["def","report(sums):","wb","Workbook()","ws","wb.active","ws.append(",'["bike", "money"]',")","for cell in ws[1]:","cell.font","Font(bold=True)","for row in","sorted(sums.items(),","key=lambda r: -r[1])",":","row",'["Total",','f"=SUM(B2:B{ws.max_row})"',"]",'wb.save("report.xlsx")']}),m(['`Path().glob("week*.xlsx")` finds all files of one kind',"Read many files and write one new one. Don’t read your own report","`Font`, `width`, `number_format` and `freeze_panes` make it readable","Write a formula if people will change the numbers later"],"An hour every Monday becomes one second.")]),c=JSON.parse("{}");export{u as default,c as traces};
