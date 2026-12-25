import{l as n,a as t,v as e,c as r,t as o,C as a,x as i,w as s,B as l,y as h,z as c,d}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const f=n("pe-u5-l1-errors","When Things Go Wrong","Reading errors, try and except.","P4.1",[t("","One of these texts is a word, not a number. What do you see?",["`3`, then a red error",["`3` and `7`","Python doesn’t skip what it can’t read. It stops the program."],["Only a red error","The first turn of the loop had already run, so the 3 is on the screen."]],'The loop prints 3. Then `int("ten")` fails and the program stops, so it never gets to `7`.',"Which text can’t become a number? What was printed before it?",{v:e(`for days in ["3", "ten", "7"]:
    print(int(days))`,{out:"3",err:"ValueError: invalid literal for int() with base 10: 'ten'"})}),r("py4.1-traceback","This red text is an error report. Read it **from the bottom**. The last line says *what* happened. The last `File … line` with your own file says *where*.",e(`Traceback (most recent call last):
  File "a.py", line 4, in <module>
    print(find("hat"))
          ~~~~^^^^^^^
  File "a.py", line 3, in find
    return place[x]
           ~~~~~^^^
KeyError: 'hat'`,{lang:"text"}),"Start at the bottom: what, then where."),o("py4.1-traceback","Another report. In which line of `a.py` did the error happen?","2","The last line says that the list was empty. The last `File` line says line 2. Line 5 only called the function.","Start at the bottom and go up to the first `File` line.",{v:e(`Traceback (most recent call last):
  File "a.py", line 5, in <module>
    print(last(things))
          ~~~~^^^^^^^^
  File "a.py", line 2, in last
    return shelf.pop()
           ~~~~~~~~~^^
IndexError: pop from empty list`,{lang:"text"})}),r("py4.1-try-except","Watch where the error goes: it leaves `days` and arrives at the `except` in `read`.",a(`def days(tag):
    return int(tag)
def read(tag):
    try:
        return days(tag)
    except ValueError:
        return 0
print(read("ten"))`,"stack",{2:"`int` raises an error here. `days` doesn’t catch it, so this call ends.",6:"It is a `ValueError`, and this line catches exactly that."}),"No crash, because `except` caught the error.",{gate:!0}),t("py4.1-try-except","What does this program print?",["`Reading`, then `Digits, Tomo.`",["`Reading`, `Saved`, `Digits, Tomo.`","After the error, Python skips the rest of the `try`. So `Saved` is not printed."],["Only `Digits, Tomo.`","The line before the error had already run."]],"Python runs the `try` block line by line. When an error happens, it jumps to `except`. It doesn’t come back for the rest of the block.","Which line in `try` causes the error? Which line comes after it?",{v:e(`try:
    print("Reading")
    days = int("ten")
    print("Saved")
except ValueError:
    print("Digits, Tomo.")`,{out:`Reading
Digits, Tomo.`})}),i("py4.1-try-except","If the text isn’t a number, use 0 instead.",`⟦try⟧:
    days = int("ten")
except ⟦ValueError⟧:
    days = 0
print(days)`,["catch","KeyError"],"Put the line that can fail into `try`. After `except`, name the error you expect. (Java says `catch`. Some errors must be declared there. In Python you never have to.)","Which error do you get when a text isn’t a number?",{out:"0"}),t("py4.1-specific","There **is** a hat on the shelf. What does this print?",["`The shelf is empty.`",["`1`","It should. But read the name in line 3 letter by letter."],["A `NameError`","The error did happen, but the bare `except` caught it, so you don’t see it."]],"`shelff` is a typing mistake, so line 3 raises a `NameError`. A bare `except:` catches **every** error, also your own mistakes. Then the program prints something wrong.","Compare the names in line 1 and line 3.",{v:e(`shelf = ["hat"]
try:
    print(len(shelff))
except:
    print("The shelf is empty.")`,{out:"The shelf is empty."}),sure:!0,role:"miscon"}),s("py4.1-specific","The duck isn’t in the dict. The program has a `try`, but it still crashes. Which line is wrong?",`bus = {"hat": 4, "bag": 7}
try:
    print(bus["duck"])
except ValueError:
    print("Not on any bus.")`,4,"except KeyError:","`except` only catches the error that it names. A missing key is a `KeyError`, so write that name.","The last line of the report names the error. Does `except` name the same one?",{err:"KeyError: 'duck'",out:"Not on any bus."}),l("py4.1-specific","This line is inside a `try`, followed by `except ValueError:`. Is the error caught?",["Caught","Not caught"],[['int("ten")',0],['{"hat": 4}["duck"]',1,"A missing key is a `KeyError`."],['int("")',0,"The type is right (text), but an empty text isn’t a number."],['"5" + 5',1,"Text plus number gives a `TypeError`: the types don’t fit."],['["hat"][3]',1,"There is no index 3: `IndexError`."],['float("4,50")',0,"`float` needs a point, not a comma. So this text isn’t a number."],["print(shelff)",1,"This is a `NameError`, from a typing mistake. It is good that you see it."]],"A `ValueError` means: the type is right, but the value can’t be used. This `except` doesn’t catch other errors."),h("py4.1-try-except","Try the texts one after the other. Stop at the first one that is a number.",`for text in ["ten", "lots", "10"]:
    try:
        days = int(text)
        break
    except ValueError:
        print("Digits, Tomo.")
print(days)`,"If the text is a number, `break` ends the loop. If not, `except` runs and the loop goes on.","Should `break` come before or after the line that reads the number?",{indent:!0,out:`Digits, Tomo.
Digits, Tomo.
10`,accept:[`for text in ["ten", "lots", "10"]:
    try:
        days = int(text)
        print(days)
        break
    except ValueError:
        print("Digits, Tomo.")`]}),c("py4.1-try-except",'Finish `to_floor`. If the text isn’t a number, return `0`, the ground floor. So `to_floor("up")` gives `0`.',`def to_floor(text):
    try:
        return int(text)
    except ValueError:
        return 0`,"If the text is a number, `try` returns it. If not, `except` returns 0.","You need two lines: which error do you expect, and what do you return?",{starter:`def to_floor(text):
    try:
        return int(text)
`,tests:{'to_floor("7")':"7",'to_floor("up")':"0",'to_floor("")':"0"},keys:["except","ValueError","return"]}),d(["Read an error report from the bottom: first **what**, then **where**","After an error, Python skips the rest of the `try` block","`except ValueError:` catches only that error","A bare `except:` also hides your own typing mistakes"],"Name the error you expect.")]),m=JSON.parse(`{"12rtipi1f":{"steps":[{"l":0,"f":[{"n":"main","v":[["days","'3'"]]}],"o":0,"t":[0,1],"b":1},{"l":1,"o":2,"t":[0,1]},{"l":0,"f":[{"n":"main","v":[["days","'ten'"]]}],"o":2,"t":[0,2],"b":1},{"l":1,"o":2,"t":[0,2],"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'ten'"}],"out":"3\\n","err":"ValueError: invalid literal for int() with base 10: 'ten'"},"19pize42u":{"steps":[{"l":0,"f":[{"n":"main","v":[["bus",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'hat'","4"],["'bag'","7"]]}}},{"l":1,"o":0},{"l":2,"o":0,"e":"exc","err":"KeyError: 'duck'"},{"l":3,"o":0,"e":"miss","err":"KeyError: 'duck'"},{"l":2,"o":0,"e":"exc","err":"KeyError: 'duck'"}],"out":"","err":"KeyError: 'duck'"},"1em0z9w1y":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'ten'"},{"l":2,"o":0,"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'ten'"},{"l":3,"f":[{"n":"main","v":[["days","0"]]}],"o":0},{"l":4,"o":2}],"out":"0\\n"},"1glhjk2s":{"steps":[{"l":0,"f":[{"n":"main","v":[["bus",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'hat'","4"],["'bag'","7"]]}}},{"l":1,"o":0},{"l":2,"o":0,"e":"exc","err":"KeyError: 'duck'"},{"l":3,"o":0,"e":"catch","err":"KeyError: 'duck'"},{"l":4,"o":16}],"out":"Not on any bus.\\n"},"1tdmvcr3y":{"steps":[{"l":0,"f":[{"n":"main","v":[["days",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"days"}}},{"l":2,"f":[{"n":"main","v":[["days",{"r":"1"}],["read",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"read"}}},{"l":2,"f":[{"n":"main","v":[["days",{"r":"1"}],["read",{"r":"2"}]],"l":7},{"n":"read","v":[["tag","'ten'"]]}],"o":0,"e":"call"},{"l":3,"o":0},{"l":0,"f":[0,{"n":"read","v":[["tag","'ten'"]],"l":4},{"n":"days","v":[["tag","'ten'"]]}],"o":0,"e":"call"},{"l":1,"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'ten'"},{"l":4,"f":[0,{"n":"read","v":[["tag","'ten'"]]}],"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'ten'"},{"l":5,"o":0,"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'ten'"},{"l":6,"o":0,"e":"return","rv":"0"},{"l":7,"f":[{"n":"main","v":[["days",{"r":"1"}],["read",{"r":"2"}]]}],"o":2}],"out":"0\\n"},"6tbjlg2l":{"steps":[{"l":0,"f":[{"n":"main","v":[["to_floor",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"to_floor"}}}],"out":""},"7qkdoj44":{"steps":[{"l":0,"f":[{"n":"main","v":[["text","'ten'"]]}],"o":0,"t":[0,1],"b":1},{"l":1,"o":0,"t":[0,1]},{"l":2,"o":0,"t":[0,1],"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'ten'"},{"l":4,"o":0,"t":[0,1],"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'ten'"},{"l":5,"o":14,"t":[0,1]},{"l":0,"f":[{"n":"main","v":[["text","'lots'"]]}],"o":14,"t":[0,2],"b":1},{"l":1,"o":14,"t":[0,2]},{"l":2,"o":14,"t":[0,2],"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'lots'"},{"l":4,"o":14,"t":[0,2],"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'lots'"},{"l":5,"o":28,"t":[0,2]},{"l":0,"f":[{"n":"main","v":[["text","'10'"]]}],"o":28,"t":[0,3],"b":1},{"l":1,"o":28,"t":[0,3]},{"l":2,"f":[{"n":"main","v":[["text","'10'"],["days","10"]]}],"o":28,"t":[0,3]},{"l":3,"o":28,"t":[0,3]},{"l":6,"o":31}],"out":"Digits, Tomo.\\nDigits, Tomo.\\n10\\n"},"sw9rfz2c":{"steps":[{"l":0,"f":[{"n":"main","v":[["shelf",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'hat'"]}}},{"l":1,"o":0},{"l":2,"o":0,"e":"exc","err":"NameError: name 'shelff' is not defined. Did you mean: 'shelf'?"},{"l":3,"o":0,"e":"catch","err":"NameError: name 'shelff' is not defined. Did you mean: 'shelf'?"},{"l":4,"o":20}],"out":"The shelf is empty.\\n"},"wedpaz34":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":8},{"l":2,"o":8,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'ten'"},{"l":4,"o":8,"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'ten'"},{"l":5,"o":22}],"out":"Reading\\nDigits, Tomo.\\n"}}`);export{f as default,m as traces};
