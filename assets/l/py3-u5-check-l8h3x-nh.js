import{l as n,a as t,v as e,x as o,w as i,i as r,y as s,z as a}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const d=n("py3-u5-check","Unit 5 Test","Modules, packages and your own computer.","P3.5",[t("py3.5-runs-once py3.5-name-main","`report.py` imports `wind.py` twice. You start `report.py`. What does it print?",["`wind`, then `__main__`",["`__main__`, then `__main__`",""],["`wind`, `wind`, `__main__`",""],["Only `__main__`",""]],"`wind.py` runs only once, at the first import, and there its `__name__` is `wind`. Only the file you start has the name `__main__`.","",{v:e(`# wind.py
print(__name__)

# report.py
import wind
import wind as w
print(__name__)`,{lang:"pyx"}),sure:!0}),o("py3.5-alias py3.5-from","Import only the function `floor` from `math`, and give it the name `down`.",`
    ⟦from⟧ math ⟦import⟧ floor ⟦as⟧ down
    print(down(4.9))
  `,["with","to"],"You get one function from the module, with a new name. The names `math` and `floor` don’t exist after this line.","",{out:"4"}),t("py3.5-shadow py3.5-search-order","This program worked for years. Today somebody saved a second file next to it, and now there is this error. What is the name of the second file?",["`statistics.py`",["`mean.py`",""],["`report2.py`",""],["`__main__.py`",""]],"Python finds the own file `statistics.py` first, before the module of the same name. It has no `mean`. If you rename the file, the program works again.","",{v:e(`import statistics
statistics.mean([4, 6])

AttributeError: module
'statistics' has no attribute
'mean' …`,{lang:"text"})}),i("py3.5-alias","The program calculates the days between two storms, but it crashes. Which line is wrong?",`
    import datetime as dt
    first = dt.date(2026, 2, 1)
    last = datetime.date(2026, 2, 9)
    gap = last - first
    print(gap.days)
  `,3,"last = dt.date(2026, 2, 9)","After `as dt`, the module is only called `dt`.","",{err:"NameError: name 'datetime' is not defined. Did you forget to import 'datetime'?",out:"8"}),r("py3.5-abs-rel","The package `band` contains `songs.py` and `plan.py`. You start `main.py`, which is next to the folder. Which two lines import `longest` in `plan.py`?",["`from .songs import longest`","`from band.songs import longest`"],["`from songs import longest`","`import longest from .songs`"],"Use a dot inside the same package, or write the full path. For `songs` alone, Python would look next to `main.py`.",""),t("py3.5-circular-cure","`songs.py` needs `plan.py`, and `plan.py` needs `songs.py`, so you get an `ImportError`. What is the best solution?",["Put what both need into a third file",["Swap the two imports in `main.py`",""],["Put both imports in `__init__.py`",""],["Use `import *` in both files",""]],"Then the imports go in only one direction, and every file is complete before another one uses it.",""),s("py3.5-main-guard","Other files should be able to import `rooms`. The report should be printed only when this file is started.",`
    def rooms(power):
        return power // 30
    if __name__ == "__main__":
        print("Rooms:", rooms(100))
  `,"The function comes first, so everybody can use it. The report is under the `if`, so it runs only when you start the file.","",{extra:['if __name__ == "main":'],out:"Rooms: 3"}),t("py3.4-key py3.4-key-tuple","What does this print?",["`Ines`",["`Kofi`",""],["`Ravi`",""],["`4`",""]],"All three names have four letters. So the second part of the key decides, and Ines comes first in the alphabet.","",{v:e(`
      band = ["Ravi", "Kofi", "Ines"]
      def rank(n):
          return (len(n), n)
      print(min(band, key=rank))
    `,{out:"Ines"}),grid:!0}),t("py3.4-map py3.5-repl-echo","These lines are in a file. What do you see when you run it?",["Nothing at all",["`[4, 6]`",""],["`<map object at 0x…>`",""],["`4 6`",""]],"A file shows only what you `print`. The list is made, but nothing uses it.","",{v:e(`temps = ["4", "6"]
list(map(int, temps))`),sure:!0}),a("py3.5-from py3.4-all","Import `digits` from the module `string`. Then write `is_pin(text)`: it returns True if the text has exactly 4 characters and all of them are digits.",`
    from string import digits
    def is_pin(text):
        if len(text) != 4:
            return False
        return all(
            c in digits for c in text)
  `,"Test the length first, because `all` says True for an empty text.","",{tests:{'bool(is_pin("0417"))':"True",'bool(is_pin("041"))':"False",'bool(is_pin("04a7"))':"False",'bool(is_pin(""))':"False"},need:[{re:"import",say:"It works, but this time import `digits`."}],keys:["from","import","def","return","all(","digits"]})],"check"),h=JSON.parse(`{"173fb1o2m":{"steps":[{"l":0,"f":[{"n":"main","v":[["band",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'Ravi'","'Kofi'","'Ines'"]}}},{"l":1,"f":[{"n":"main","v":[["band",{"r":"1"}],["rank",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"rank"}}},{"l":1,"f":[{"n":"main","v":[["band",{"r":"1"}],["rank",{"r":"2"}]],"l":3},{"n":"rank","v":[["n","'Ravi'"]]}],"o":0,"e":"call"},{"l":2,"o":0,"e":"return","rv":{"r":"3"},"h":{"3":{"t":"tuple","i":["4","'Ravi'"]}}},{"l":1,"f":[0,{"n":"rank","v":[["n","'Kofi'"]]}],"o":0,"e":"call"},{"l":2,"o":0,"e":"return","rv":{"r":"4"},"h":{"4":{"t":"tuple","i":["4","'Kofi'"]}}},{"l":1,"f":[0,{"n":"rank","v":[["n","'Ines'"]]}],"o":0,"e":"call"},{"l":2,"o":0,"e":"return","rv":{"r":"5"},"h":{"5":{"t":"tuple","i":["4","'Ines'"]}}},{"l":3,"f":[{"n":"main","v":[["band",{"r":"1"}],["rank",{"r":"2"}]]}],"o":5}],"out":"Ines\\n"},"1b6up3v14":{"steps":[{"l":0,"f":[{"n":"main","v":[["temps",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'4'","'6'"]}}},{"l":1,"o":0}],"out":""},"1b9yuw339":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["first",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"date","s":"datetime.date(2026, 2, 1)"}}},{"l":2,"o":0,"e":"exc","err":"NameError: name 'datetime' is not defined. Did you forget to import 'datetime'?"}],"out":"","err":"NameError: name 'datetime' is not defined. Did you forget to import 'datetime'?"},"1f2scan3u":{"steps":[{"l":0,"f":[{"n":"main","v":[["digits","'0123456789'"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["digits","'0123456789'"],["is_pin",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"is_pin"}}}],"out":""},"1skx8k233":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["first",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"date","s":"datetime.date(2026, 2, 1)"}}},{"l":2,"f":[{"n":"main","v":[["first",{"r":"1"}],["last",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"date","s":"datetime.date(2026, 2, 9)"}}},{"l":3,"f":[{"n":"main","v":[["first",{"r":"1"}],["last",{"r":"2"}],["gap",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"timedelta","s":"datetime.timedelta(days=8)"}}},{"l":4,"o":2}],"out":"8\\n"},"tsg3qx2r":{"steps":[{"l":0,"f":[{"n":"main","v":[["rooms",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"rooms"}}},{"l":2,"o":0,"b":1},{"l":0,"f":[{"n":"main","v":[["rooms",{"r":"1"}]],"l":3},{"n":"rooms","v":[["power","100"]]}],"o":0,"e":"call"},{"l":1,"o":0,"e":"return","rv":"3"},{"l":3,"f":[{"n":"main","v":[["rooms",{"r":"1"}]]}],"o":9}],"out":"Rooms: 3\\n"},"u9nxo1b":{"steps":[{"l":0,"f":[{"n":"main","v":[["down","floor"]]}],"o":0},{"l":1,"o":2}],"out":"4\\n"}}`);export{d as default,h as traces};
