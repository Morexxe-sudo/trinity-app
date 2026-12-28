import{l as o,t,v as r,a as e,x as a,s,m as n,o as i,z as l}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const u=o("py7-u5-check","Unit 5 Test","Excel, pictures, e-mails and timetables.","P7.5",[t("py7.5-workbook py7.5-append","What does this program print?","7","The first `append` fills row 1, the second one row 2. So `B2` is the second value of the second row.","",{v:r(`from openpyxl import Workbook
ws = Workbook().active
ws.append(["animal", "age"])
ws.append(["zebra", 7])
ws.append(["owl", 3])
print(ws["B2"].value)`,{out:"7"}),sure:!0}),e("py7.5-formula",'A program writes `=2+3` into cell A1, saves the file, and opens it again with `load_workbook`. What is `ws["A1"].value`?',['`"=2+3"`',["`5`",""],["`None`",""],["An error",""]],"`openpyxl` doesn’t calculate. With `data_only=True`, you would get `None`, because Excel has never opened this file.","",{sure:!0,art:"sheet"}),a("py7.5-read","Collect the names of all singers in the list. The first row is the header.",`names = []
for ⟦name, voice⟧ in ws.iter_rows(
        ⟦min_row=2⟧, ⟦values_only=True⟧):
    names.append(name)
print(names)`.split(`
`),["name","max_row=2","bold=True"],"Each row is a tuple with two values, so you can unpack it directly.","",{given:`from openpyxl import Workbook
ws = Workbook().active
for r in (["name", "voice"],
          ["Ana", "alto"], ["Bo", "bass"]):
    ws.append(r)`,out:"['Ana', 'Bo']",sure:!0}),t("py7.5-thumbnail","A film poster has 1,000 × 2,000 pixels (width × height). After `im.thumbnail((500, 500))`: how **wide** is it?","250","The height is the longer side, so it becomes 500. That is a quarter, and the width also becomes a quarter: 250.","",{suffix:"pixels",sure:!0,art:"photo"}),e("py7.5-crop","A photo of the zoo has 800 × 600 pixels. How do you cut out the **lower** half?",["`im.crop((0, 300, 800, 600))`",["`im.crop((0, 0, 800, 300))`",""],["`im.crop((400, 0, 800, 600))`",""],["`im.crop((0, 300, 800, 300))`",""]],"Left 0, top 300, right 800, bottom 600. The point (0, 0) is at the top left, so larger numbers are further down.","",{sure:!0,art:"camera"}),s("py7.5-image py7.5-thumbnail","Which methods return a **new** picture, and which one changes the picture itself?",{"New picture":["`resize`","`crop`","`rotate`"],"Changes itself":["`thumbnail`"]},"So write `small = im.resize(...)`, but only `im.thumbnail(...)`.","",{sure:!0,art:"photo"}),n("py7.5-cron","When does each program start?",{"`15 6 * * *`":"Every day at 6:15","`0 0 1 1 *`":"Once a year","`0 20 * * 5`":"On Fridays at 20:00","`15 * * * *`":"Every hour, at quarter past"},"Minute, hour, day of the month, month, day of the week.","",{sure:!0,art:"calendar"}),e("py7.5-absolute",'A program of the cinema writes `Path("log.txt")`. By hand, the log is in the folder of the program. With cron, it is in the home folder. Why?',["A short path begins in the folder where the program was **started**",["Cron copies the file",""],["`Path` works only by hand",""],["Cron runs an older Python",""]],"Build the path from `Path(__file__).parent`, and it is always the same place.","",{sure:!0,art:"folder"}),i("py7.5-dry-run py7.5-smtp","The choir sends 60 invitations. What is the safest order?",["Print all 60 letters and read a few","Send one to yourself","Send all of them and write down each address","After a break: send only to those who are missing"],"You can’t take back an e-mail. So every step before the real one costs you nothing.","",{sure:!0,art:"envelope"}),l("py7.5-many-files py7.5-read","Write `best(paths)`. `paths` is a list of Excel files. In each one, the first row is the header, then come rows with a film and the number of tickets. Add the tickets of each film over **all** files, and return the name of the film with the most.",`def best(paths):
    total = Counter()
    for p in paths:
        rows = list(load_workbook(p).active.values)
        for film, n in rows[1:]:
            total[film] += n
    return total.most_common(1)[0][0]`,"Two loops, one `Counter`: this pattern fits most reports.","",{given:`from collections import Counter
from openpyxl import (Workbook,
    load_workbook)
def make(name, *rows):
    wb = Workbook()
    wb.active.append(["film", "tickets"])
    for r in rows:
        wb.active.append(r)
    wb.save(name)
make("a.xlsx", ["Fog", 40], ["Owls", 55])
make("b.xlsx", ["Fog", 30], ["Soup", 60])`,tests:{'best(["a.xlsx", "b.xlsx"])':"'Fog'",'best(["a.xlsx"])':"'Owls'"},keys:["def","best(paths):","total","Counter()","for p in paths:","rows","list(","load_workbook(p)",".active.values",")","for film, n in rows[1:]:","total[film]","+= n","return","total.most_common(1)[0][0]"],sure:!0})],"check"),d=JSON.parse("{}");export{u as default,d as traces};
