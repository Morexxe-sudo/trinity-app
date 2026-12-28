import{l as s,a as o,c as r,k as t,v as e,t as n,x as a,s as i,w as l,z as w,d as h}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const p=`from openpyxl import Workbook
wb = Workbook()
ws = wb.active
for row in [["what", "price"],
            ["ink", 12], ["desk", 90],
            ["lamp", 25]]:
    ws.append(row)
wb.save("shop.xlsx")`,u=s("py7-u5-l1-excel","Excel Files","Read and write .xlsx files with openpyxl.","P7.5",[o("","Greta works in the office of a bike shop. Every Monday, she copies numbers from 12 Excel files into one table. It takes an hour. How long does a small Python program need?",["About a second",["About an hour, too","Reading a file takes Python only a few milliseconds."],["Python can’t read Excel files","It can, with a library. You will use it in a minute."]],"This is what most people use Python for at work: boring things that come back every week. In this unit, you do them with Excel files, pictures and e-mails.","How quickly can a computer open 12 files?",{art:"hourglass"}),r("py7.5-workbook","The library `openpyxl` works with Excel files. A file is a ==workbook==. It contains one or more ==sheets==, and each sheet has cells like `A1` or `B2`.",t(e(`from openpyxl import Workbook
wb = Workbook()
ws = wb.active
ws["A1"] = "what"
ws["B1"] = "price"
ws["A2"] = "ink"
ws["B2"] = 12
wb.save("shop.xlsx")`,{}),{type:"table",head:["","A","B"],rows:[["1","what","price"],["2","ink","12"]]}),"Letter for the column, number for the row."),n("py7.5-workbook","Look at the sheet. What does this program print?","90",'`ws["B3"]` is the cell in column B, row 3. Without `.value`, you would get the cell object and not what is in it.',"Go to column B, then down to row 3.",{v:t({type:"table",head:["","A","B"],rows:[["1","what","price"],["2","ink","12"],["3","desk","90"]]},e('print(ws["B3"].value)',{lang:"pyx"}))}),a("py7.5-append","You don’t have to write every cell by hand. `append` adds a whole row at the bottom. Fill in the gaps.",`from openpyxl import Workbook
wb = Workbook()
ws = wb.⟦active⟧
ws.⟦append⟧(["what", "price"])
ws.append(⟦["lamp", 25]⟧)
print(ws["A2"].value)
print(ws.max_row)`,["add",'"lamp", 25',"save"],"A row is a list. `max_row` is the number of the last row with something in it.","A new workbook already has one sheet. Which attribute gives it to you?",{out:`lamp
2`}),o("py7.5-read","Now the other direction: read a file. `iter_rows` gives you one row after the other. What is `row` in the first round?",['`("ink", 12)`',['`("what", "price")`',"`min_row=2` starts with the second row. So the header is left out."],['`["ink", "desk"]`',"You get rows, not columns."]],"With `values_only=True`, each row is a tuple with the values. Without it, you get cell objects.","At which row does the loop start?",{v:e(`from openpyxl import load_workbook
wb = load_workbook("shop.xlsx")
ws = wb.active
for row in ws.iter_rows(
        min_row=2, values_only=True):
    print(row)`,{lang:"pyx"})}),a("py7.5-read py2.2-unpack","Add all prices from Greta’s file.",`total = 0
ws = ⟦load_workbook⟧("shop.xlsx").active
for what, price in ws.iter_rows(
        min_row=⟦2⟧, values_only=True):
    total += ⟦price⟧
print(total)`,["Workbook","1","what"],"`Workbook()` makes a new, empty file. `load_workbook(name)` opens one that exists.","Do you need a new file, or one that is already there?",{given:p+`
from openpyxl import load_workbook`,out:"127"}),o("py7.5-formula","In Excel, cell `B5` shows 127. In it, there is the formula `=SUM(B2:B4)`. What does Python print?",["`=SUM(B2:B4)`",["`127`","`openpyxl` reads what is saved in the cell. It doesn’t calculate."],["An error","A formula is a normal text for Python."]],"Only Excel calculates formulas. If you open the file with `load_workbook(name, data_only=True)`, you get the last result that Excel has saved. In a file that Python has just written, there is no result yet, so you get `None`.","Is `openpyxl` a program that calculates like Excel?",{v:e(`wb = load_workbook("shop.xlsx")
print(wb.active["B5"].value)`,{lang:"pyx"}),sure:!0,role:"miscon"}),i("py7.5-xlsx-or-csv","CSV or Excel? What fits better?",{CSV:["Millions of rows for another program","A file that Git should compare"],Excel:["Several sheets in one file","Bold headers and formulas","A report for the boss"]},"A CSV file is only text: small, simple, and every program can read it. An Excel file also keeps formats, formulas and more than one sheet.","Is it for a program or for a person?",{art:"csv"}),l("py7.5-save","The program changes a price from 12 to 15. But in the file, there is still the old one. Which line is wrong?",`from openpyxl import (Workbook,
    load_workbook)
wb = Workbook()
wb.active["B2"] = 12
wb.save("a.xlsx")
wb.active["B2"] = 15
wb.close()
ws = load_workbook("a.xlsx").active
print(ws["B2"].value)`,7,'wb.save("a.xlsx")',"You change the workbook only in memory. Without `save`, nothing gets into the file. Be careful: `save` overwrites the old file without asking. So use a new name if you want to keep both.","Which command brings a change into the file?",{wrong:"12",out:"15"}),w("py7.5-read py7.5-append py7.5-save","Write `expensive(path, limit)`. It reads the Excel file (two columns, the first row is the header) and saves a new file `big.xlsx`. In it are the header and all rows with a price **above** `limit`.",`def expensive(path, limit):
    rows = list(load_workbook(path).active.values)
    wb = Workbook()
    wb.active.append(rows[0])
    for row in rows[1:]:
        if row[1] > limit:
            wb.active.append(row)
    wb.save("big.xlsx")`,"`ws.values` gives you all rows as tuples. It is short for `iter_rows(values_only=True)`.","Three steps: read all rows, append the right ones to a new workbook, save it.",{given:`from openpyxl import (Workbook,
    load_workbook)
wb = Workbook()
for row in [["what", "price"],
            ["ink", 12], ["desk", 90],
            ["lamp", 25]]:
    wb.active.append(row)
wb.save("shop.xlsx")`,then:`expensive("shop.xlsx", 20)
ws = load_workbook("big.xlsx").active
result = list(ws.values)`,tests:{result:"[('what', 'price'), ('desk', 90), ('lamp', 25)]"},keys:["def","expensive(path, limit):","rows","list(","load_workbook(path)",".active",".values",")","wb","Workbook()",".append(","rows[0]","for row in rows[1:]:","if","row[1]","> limit:","row",'wb.save("big.xlsx")']}),h(['A workbook has sheets, and a sheet has cells like `ws["B2"].value`',"`ws.append([...])` adds a row, `iter_rows(values_only=True)` reads them","A formula is only text for Python. Excel calculates it","Nothing is in the file until you call `save`, and `save` overwrites"],"Load, change, save.")]),b=JSON.parse("{}");export{u as default,b as traces};
