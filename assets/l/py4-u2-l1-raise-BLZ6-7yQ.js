import{l as n,a as r,v as e,c as t,x as o,m as a,C as l,w as s,t as i,z as h,d as c}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const f=n("py4-u2-l1-raise","Raise an Error Yourself","`raise`: refuse a bad value and say why.","P4.2",[r("","The program catches an error and raises a new one with `from e`. How many error reports do you see?",["Two: first the reason, then the new error",["One: the new error replaces the old one","The old error explains the new one, so `from e` keeps it."],["None, because `except` caught the error","It caught the first error. Nothing catches the second one."]],"`from e` says that the new error happened **because of** the old one. You see both.","What could the word `from` tell the reader?",{v:e(`try:
    temp = float("wet")
except ValueError as e:
    raise OSError("Dry me") from e`,{err:"OSError: Dry me"})}),t("py4.2-raise-from","Between the two reports, Python writes: “The above exception was the **direct cause** of the following exception.” So you can raise a clearer error and still see the original one.",e(`  File "w.py", line 2, in <module>
ValueError: could not convert
    string to float: 'wet'

…  the direct cause of …

  File "w.py", line 4, in <module>
OSError: Dry me`,{lang:"text",caption:"Shortened. `…` marks what is left out."}),"raise … from e keeps the original error."),o("py4.2-raise","The wind speed can’t be negative. Refuse such a value, with the right error type.",`def alarm(wind):
    if wind < 0:
        ⟦raise⟧ ⟦ValueError⟧("wind<0")
    return f"alarm at {wind}"
try:
    print(alarm(-5))
except ValueError as e:
    print("refused:", e)`,["return","throw","TypeError"],"`raise` stops the function, and the caller gets the error. `return` would give it back like a normal value. (In Java: `throw new …`.)","The `except` should catch the error. Which word raises an error?",{out:"refused: wind<0"}),a("py4.2-error-type","Which error would you raise in each case?",{"A text where a number is needed":"`TypeError`","A number, but an impossible one":"`ValueError`","There is no station with this name":"`LookupError`","This part of the program isn’t written yet":"`NotImplementedError`"},"Choose the type that the caller would expect. Most of the time it is `ValueError`.","Is the type wrong, or is the value impossible?"),r("py4.2-message","The program stops in the middle of the night. Which message helps you most?",["`temp -999 is below -60`",["`invalid input`","That is true for every error. But which input was it, and what was wrong?"],["`error in check_temp()`","The report already shows the name of the function."]],'A good message names the **value** and the **rule**. You can do that with an f-string: `f"temp {t} is below -60"`.',"Which message tells you what to repair, without looking at the code?"),r("py4.2-raise","One of the three values is too hot. What does the program print before it stops?",["`stored 12`",["`stored 12` and `stored 14`","Nothing catches the error, so the loop doesn’t get to 14."],["`stored 12` and `stored 99`","The `print` comes after the `raise`, so it doesn’t run for 99."]],"`raise` ends `check`. There is no `except` in the loop, so the whole program stops.","Does the loop go on after an error that nobody catches?",{v:e(`def check(temp):
    if temp > 60:
        raise ValueError("hot")
    print("stored", temp)
for t in [12, 99, 14]:
    check(t)`,{out:"stored 12",err:"ValueError: hot"}),sure:!0,role:"miscon"}),t("py4.2-reraise","Sometimes you want to write down an error, but not solve it there. `raise` alone raises the same error again.",l(`def load(text):
    try:
        return float(text)
    except ValueError:
        print("noted:", text)
        raise
try: load("wet")
except ValueError: print("skip")`,"stack",{6:"There is no name after `raise`. The **same** error goes on to the caller."}),"Write it down, then pass it on.",{gate:!0}),o("py4.2-reraise","The inner `except` prints a note. The outer one should also get the error.",`try:
    try:
        n = int("x")
    except ValueError:
        print("noted")
        ⟦raise⟧
except ValueError:
    print("no reading")`,["pass","n = 0","print(n)"],"With `pass`, the error would end here, and the outer `except` would never run.","The note is printed. How do you raise the same error again?",{out:`noted
no reading`}),s("py4.2-raise","-99 degrees should be refused, but the program prints it. Which line is wrong?",`def check(temp):
    if temp < -60:
        ValueError("cold")
    return temp
try:
    print(check(-99))
except ValueError as e:
    print("refused:", e)`,3,'        raise ValueError("cold")',"Without `raise`, this line only **makes** an error object and doesn’t use it. Nothing happens.","The test is true. But does the line inside really raise the error?",{wrong:"-99",out:"refused: cold"}),i("py4.1-finally py2.1-append-none","One of the two texts isn’t a number. What does this print?","2","`finally` runs after the good value and after the bad one, so two items are added.","How many times does the `finally` block run?",{v:e(`seen = []
for text in ["4.5", "wet"]:
    try:
        float(text)
    except ValueError:
        pass
    finally:
        seen.append(text)
print(len(seen))`,{out:"2"})}),h("py4.2-raise py4.2-message","Every sheep needs two bales of hay: `hay(3)` gives `6`. For a negative number, raise a `ValueError` with that number in the message.",`def hay(sheep):
    if sheep < 0:
        raise ValueError(sheep)
    return sheep * 2`,'First the test, then the calculation. The caller can see which value was refused. A longer message can also say the rule: `f"{sheep} is below 0"`.',"First handle the impossible value. What do you write in the brackets of the error?",{starter:`def hay(sheep):
`,then:`try:
    hay(-1)
except ValueError as e:
    print("-1" in str(e))`,out:"True",tests:{"hay(3)":"6","hay(0)":"0"},keys:["if ","sheep","raise ","ValueError","return "]}),c(['`raise ValueError("…")` refuses a value and stops the function',"The message should name the value **and** the rule","`raise` alone raises the same error again","`raise New(…) from e` also shows the original error",'`ValueError("…")` without `raise` does nothing'],"Refuse bad values early, with a clear message.")]),m=JSON.parse(`{"19ykpr44g":{"steps":[{"l":0,"f":[{"n":"main","v":[["check",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"check"}}},{"l":4,"o":0},{"l":0,"f":[{"n":"main","v":[["check",{"r":"1"}]],"l":5},{"n":"check","v":[["temp","-99"]]}],"o":0,"e":"call"},{"l":1,"o":0,"b":1},{"l":2,"o":0,"e":"exc","err":"ValueError: cold"},{"l":5,"f":[{"n":"main","v":[["check",{"r":"1"}]]}],"o":0,"e":"exc","err":"ValueError: cold"},{"l":6,"f":[{"n":"main","v":[["check",{"r":"1"}],["e",{"r":"2"}]]}],"o":0,"e":"catch","err":"ValueError: cold","h":{"2":{"t":"ValueError","s":"cold"}}},{"l":7,"f":[{"n":"main","v":[["check",{"r":"1"}]]}],"o":14}],"out":"refused: cold\\n"},"1bfjt333k":{"steps":[{"l":0,"f":[{"n":"main","v":[["check",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"check"}}},{"l":4,"f":[{"n":"main","v":[["check",{"r":"1"}],["t","12"]]}],"o":0,"t":[4,1],"b":1},{"l":0,"f":[{"n":"main","v":[["check",{"r":"1"}],["t","12"]],"l":5},{"n":"check","v":[["temp","12"]]}],"o":0,"e":"call"},{"l":1,"o":0,"b":0},{"l":3,"o":10,"e":"return"},{"l":5,"f":[{"n":"main","v":[["check",{"r":"1"}],["t","12"]]}],"o":10,"t":[4,1]},{"l":4,"f":[{"n":"main","v":[["check",{"r":"1"}],["t","99"]]}],"o":10,"t":[4,2],"b":1},{"l":0,"f":[{"n":"main","v":[["check",{"r":"1"}],["t","99"]],"l":5},{"n":"check","v":[["temp","99"]]}],"o":10,"e":"call"},{"l":1,"o":10,"b":1},{"l":2,"o":10,"e":"exc","err":"ValueError: hot"},{"l":5,"f":[{"n":"main","v":[["check",{"r":"1"}],["t","99"]]}],"o":10,"t":[4,2],"e":"exc","err":"ValueError: hot"}],"out":"stored 12\\n","err":"ValueError: hot"},"1caccdh49":{"steps":[{"l":0,"f":[{"n":"main","v":[["hay",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"hay"}}},{"l":4,"o":0},{"l":0,"f":[{"n":"main","v":[["hay",{"r":"1"}]],"l":5},{"n":"hay","v":[["sheep","-1"]]}],"o":0,"e":"call"},{"l":1,"o":0,"b":1},{"l":2,"o":0,"e":"exc","err":"ValueError: -1"},{"l":5,"f":[{"n":"main","v":[["hay",{"r":"1"}]]}],"o":0,"e":"exc","err":"ValueError: -1"},{"l":6,"f":[{"n":"main","v":[["hay",{"r":"1"}],["e",{"r":"2"}]]}],"o":0,"e":"catch","err":"ValueError: -1","h":{"2":{"t":"ValueError","s":"-1"}}},{"l":7,"f":[{"n":"main","v":[["hay",{"r":"1"}]]}],"o":5}],"out":"True\\n"},"1e7e8j04a":{"steps":[{"l":0,"f":[{"n":"main","v":[["check",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"check"}}},{"l":4,"o":0},{"l":0,"f":[{"n":"main","v":[["check",{"r":"1"}]],"l":5},{"n":"check","v":[["temp","-99"]]}],"o":0,"e":"call"},{"l":1,"o":0,"b":1},{"l":2,"o":0},{"l":3,"o":0,"e":"return","rv":"-99"},{"l":5,"f":[{"n":"main","v":[["check",{"r":"1"}]]}],"o":4}],"out":"-99\\n"},"1emif3w4e":{"steps":[{"l":0,"f":[{"n":"main","v":[["seen",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[]}}},{"l":1,"f":[{"n":"main","v":[["seen",{"r":"1"}],["text","'4.5'"]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":0,"t":[1,1]},{"l":3,"o":0,"t":[1,1]},{"l":7,"o":0,"t":[1,1],"h":{"1":{"t":"list","i":["'4.5'"]}}},{"l":1,"f":[{"n":"main","v":[["seen",{"r":"1"}],["text","'wet'"]]}],"o":0,"t":[1,2],"b":1},{"l":2,"o":0,"t":[1,2]},{"l":3,"o":0,"t":[1,2],"e":"exc","err":"ValueError: could not convert string to float: 'wet'"},{"l":4,"o":0,"t":[1,2],"e":"catch","err":"ValueError: could not convert string to float: 'wet'"},{"l":5,"o":0,"t":[1,2]},{"l":7,"o":0,"t":[1,2],"h":{"1":{"t":"list","i":["'4.5'","'wet'"]}}},{"l":1,"o":0,"b":0},{"l":8,"o":2}],"out":"2\\n"},"1irhdlc2f":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0,"e":"exc","err":"ValueError: could not convert string to float: 'wet'"},{"l":2,"f":[{"n":"main","v":[["e",{"r":"1"}]]}],"o":0,"e":"catch","err":"ValueError: could not convert string to float: 'wet'","h":{"1":{"t":"ValueError","s":"could not convert string to float: 'wet'"}}},{"l":3,"o":0,"e":"exc","err":"OSError: Dry me"}],"out":"","err":"OSError: Dry me"},"1wk6fi53t":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":3,"o":0,"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":4,"o":6},{"l":5,"o":6,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":6,"o":6,"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":7,"o":17}],"out":"noted\\nno reading\\n"},"ce3mcd4o":{"steps":[{"l":0,"f":[{"n":"main","v":[["load",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"load"}}},{"l":0,"f":[{"n":"main","v":[["load",{"r":"1"}]],"l":6},{"n":"load","v":[["text","'wet'"]]}],"o":0,"e":"call"},{"l":1,"o":0},{"l":2,"o":0,"e":"exc","err":"ValueError: could not convert string to float: 'wet'"},{"l":3,"o":0,"e":"catch","err":"ValueError: could not convert string to float: 'wet'"},{"l":4,"o":11},{"l":5,"o":11,"e":"exc","err":"ValueError: could not convert string to float: 'wet'"},{"l":6,"f":[{"n":"main","v":[["load",{"r":"1"}]]}],"o":11,"e":"exc","err":"ValueError: could not convert string to float: 'wet'"},{"l":7,"o":16}],"out":"noted: wet\\nskip\\n"},"f93nrg4t":{"steps":[{"l":0,"f":[{"n":"main","v":[["alarm",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"alarm"}}},{"l":4,"o":0},{"l":0,"f":[{"n":"main","v":[["alarm",{"r":"1"}]],"l":5},{"n":"alarm","v":[["wind","-5"]]}],"o":0,"e":"call"},{"l":1,"o":0,"b":1},{"l":2,"o":0,"e":"exc","err":"ValueError: wind<0"},{"l":5,"f":[{"n":"main","v":[["alarm",{"r":"1"}]]}],"o":0,"e":"exc","err":"ValueError: wind<0"},{"l":6,"f":[{"n":"main","v":[["alarm",{"r":"1"}],["e",{"r":"2"}]]}],"o":0,"e":"catch","err":"ValueError: wind<0","h":{"2":{"t":"ValueError","s":"wind<0"}}},{"l":7,"f":[{"n":"main","v":[["alarm",{"r":"1"}]]}],"o":16}],"out":"refused: wind<0\\n"}}`);export{f as default,m as traces};
