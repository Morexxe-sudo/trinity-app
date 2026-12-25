import{l as n,a as t,v as e,c as r,C as o,w as a,t as l,B as s,x as i,z as d,d as f}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const p=n("py4-u1-l3-else-finally","else and finally","`else`, `finally`, and how errors move up.","P4.1",[t("","`return` ends the function. Does the `finally` block still run?",["Yes, and before `4.5` is printed",["No, `return` skips it","`return` skips all the other lines, but not `finally`."],["Yes, after `4.5` is printed","`print` has to wait until `read()` has finished. And `finally` is part of that."]],"`finally` always runs when Python leaves the `try`, also with a `return`. Only then does `print` get the 4.5.","`print` needs the result of `read()`. Is `read()` finished before `finally` has run?",{v:e(`def read():
    try:
        return 4.5
    finally:
        print("radio off")
print(read())`,{out:`radio off
4.5`})}),r("py4.1-else py4.1-finally","Here are all four blocks and two calls. Watch which blocks run.",o(`def read(text):
    try:
        temp = float(text)
    except ValueError:
        print("not a number")
    else:
        print("ok", temp)
    finally:
        print("radio off")

read("4.5")
read("wet")`,"vars",{7:"`else` runs only if there was no error in the `try`.",9:"`finally` runs both times."}),"else: only without an error. finally: always.",{gate:!0}),t("py4.1-finally","There is no value for Tuesday. What do you see?",["`radio off`, then it crashes",["It crashes immediately","Before the program stops, `finally` still runs."],["`wet again`, then `radio off`","This `except` is for a `ValueError`. A missing key gives a `KeyError`."]],"The `except` doesn’t fit, so the error isn’t caught. But `finally` runs before the program stops.","Does the `except` fit a `KeyError`? And when does `finally` run?",{v:e(`log = {"Mon": 4.5}
try:
    print(log["Tue"])
except ValueError:
    print("wet again")
finally:
    print("radio off")`,{out:"radio off",err:"KeyError: 'Tue'"})}),a("py4.1-else","The text `wet` was skipped, but the program then prints 4.5 **a second time**. Which line is wrong?",`for text in ["4.5", "wet"]:
    try:
        temp = float(text)
    except ValueError:
        print("skipped", text)
    finally:
        print("saved", temp)`,6,"    else:","`finally` also runs after an error, and `temp` still has the old value. For “only if it worked”, use `else`.","Which block runs even after an error?",{wrong:`saved 4.5
skipped wet
saved 4.5`,out:`saved 4.5
skipped wet`}),t("py4.1-climbs","The error happens in `read`. There is no `try` in `read` or in `mean`. What does the program print?",["`no mean today`",["It crashes, because `read` has no `except`","`read` doesn’t need its own `except`. The error goes to the function that called it."],["`4.5`","`mean` never gets to its result, so nothing is calculated."]],"If a function doesn’t catch an error, the error goes to the caller. Here it goes from `read` to `mean`, and then to the `try` outside.","Who called `read`? And who called `mean`?",{v:e(`def read(text):
    return float(text)
def mean(a, b):
    return (read(a) + read(b)) / 2
try:
    print(mean("4.5", "wet"))
except ValueError:
    print("no mean today")`,{out:"no mean today"})}),r("py4.1-climbs","The same program step by step. The error ends every function on its way, until an `except` catches it.",o(`def read(text):
    return float(text)
def mean(a, b):
    return (read(a) + read(b)) / 2
try:
    print(mean("4.5", "wet"))
except ValueError:
    print("no mean today")`,"stack"),"Catch an error where you know what to do.",{gate:!0}),l("py4.1-swallowed","The three values should add up to 15. There is no error message. What does the program print?","10.5",'`"4,5"` has a comma, so `float` can’t read it. `pass` does nothing, so the value is lost without a message. This is called a ==swallowed error==.',"Can `float` read all three texts?",{v:e(`total = 0
for text in ["4.5", "4,5", "6.0"]:
    try:
        total += float(text)
    except ValueError:
        pass
print(total)`,{out:"10.5"})}),t("py4.1-swallowed","The total is wrong, but nobody sees it. What is the smallest good repair?",['Replace `pass` with `print("skipped", text)`',["Replace `ValueError` with `Exception`","Then the program would hide even more errors."],["Remove the `try` completely","Then you would see the problem, but one bad value would stop the whole program."]],"It can be right to skip a value. But you should always say that you skipped it.","The program may skip the value. What is missing?",{v:e(`total = 0
for text in ["4.5", "4,5", "6.0"]:
    try:
        total += float(text)
    except ValueError:
        pass`),sure:!0,role:"miscon"}),s("py4.1-else py4.1-finally py4.1-try-except","Does this block run?",["It runs","It is skipped"],[["“`else`, and there was no error”",0],["“`else`, after an error that was caught”",1,"`else` runs only without an error."],["“`finally`, after a `return`”",0],["“`except ValueError`, after a `KeyError`”",1,"The type doesn’t fit, so it doesn’t catch the error."],["“`finally`, after an error that nobody caught”",0,"First `finally` runs, then the program crashes."],["“the rest of `try`, after the line with the error”",1,"Python leaves the `try` block immediately."],["“`except`, and there was no error”",1]],"`else` runs without an error, `except` runs for its error, and `finally` always runs."),i("py4.1-else py4.1-try-except","Count the good values, and print the bad ones.",`good = 0
for text in ["wet", "7"]:
    try:
        float(text)
    ⟦except ValueError⟧:
        print("bad:", text)
    ⟦else⟧:
        good += 1
print(good)`,["finally","except KeyError"],"`except` handles the bad value, `else` counts the good one. With `finally`, the bad one would be counted too.","Which block runs only if there was no error?",{out:`bad: wet
1`}),d("py4.1-finally",'Finish `read`. It returns the number, and `"off"` is **always** added to `radio`, also after an error. The caller must still see the error.',`def read(text):
    try:
        return float(text)
    finally:
        radio.append("off")`,"You don’t need an `except`. `finally` adds the text, and the error goes on to the caller.","Which block runs after a `return` **and** after an error?",{given:'radio = ["on"]',starter:`def read(text):
`,then:`try:
    read("wet")
except ValueError:
    print(radio)`,out:"['on', 'off']",tests:{'read("4.5")':"4.5",radio:"['on', 'off', 'off']"},keys:["try:","finally:","return ","float(","radio.append("]}),f(["`else` runs only if there was no error","`finally` always runs, even after `return` or an error that isn’t caught","An error goes from function to function until one catches it","`except …: pass` hides problems. Always say what you skipped"],"Must it always happen? Put it in finally.")]),y=JSON.parse(`{"100v4f45p":{"steps":[{"l":0,"f":[{"n":"main","v":[["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":0,"f":[{"n":"main","v":[["read",{"r":"1"}]],"l":10},{"n":"read","v":[["text","'4.5'"]]}],"o":0,"e":"call"},{"l":1,"o":0},{"l":2,"f":[0,{"n":"read","v":[["text","'4.5'"],["temp","4.5"]]}],"o":0},{"l":6,"o":7},{"l":8,"o":17,"e":"return"},{"l":10,"f":[{"n":"main","v":[["read",{"r":"1"}]]}],"o":17},{"l":0,"f":[{"n":"main","v":[["read",{"r":"1"}]],"l":11},{"n":"read","v":[["text","'wet'"]]}],"o":17,"e":"call"},{"l":1,"o":17},{"l":2,"o":17,"e":"exc","err":"ValueError: could not convert string to float: 'wet'"},{"l":3,"o":17,"e":"catch","err":"ValueError: could not convert string to float: 'wet'"},{"l":4,"o":30},{"l":8,"o":40,"e":"return"},{"l":11,"f":[{"n":"main","v":[["read",{"r":"1"}]]}],"o":40}],"out":"ok 4.5\\nradio off\\nnot a number\\nradio off\\n"},"11qecyl3b":{"steps":[{"l":0,"f":[{"n":"main","v":[["log",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'Mon'","4.5"]]}}},{"l":1,"o":0},{"l":2,"o":0,"e":"exc","err":"KeyError: 'Tue'"},{"l":3,"o":0,"e":"miss","err":"KeyError: 'Tue'"},{"l":2,"o":0,"e":"exc","err":"KeyError: 'Tue'"}],"out":"radio off\\n","err":"KeyError: 'Tue'"},"11zcrg44f":{"steps":[{"l":0,"f":[{"n":"main","v":[["text","'4.5'"]]}],"o":0,"t":[0,1],"b":1},{"l":1,"o":0,"t":[0,1]},{"l":2,"f":[{"n":"main","v":[["text","'4.5'"],["temp","4.5"]]}],"o":0,"t":[0,1]},{"l":6,"o":10,"t":[0,1]},{"l":0,"f":[{"n":"main","v":[["text","'wet'"],["temp","4.5"]]}],"o":10,"t":[0,2],"b":1},{"l":1,"o":10,"t":[0,2]},{"l":2,"o":10,"t":[0,2],"e":"exc","err":"ValueError: could not convert string to float: 'wet'"},{"l":3,"o":10,"t":[0,2],"e":"catch","err":"ValueError: could not convert string to float: 'wet'"},{"l":4,"o":22,"t":[0,2]},{"l":6,"o":32,"t":[0,2]},{"l":0,"o":32,"b":0}],"out":"saved 4.5\\nskipped wet\\nsaved 4.5\\n"},"15uyljp3n":{"steps":[{"l":0,"f":[{"n":"main","v":[["total","0"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["total","0"],["text","'4.5'"]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":0,"t":[1,1]},{"l":3,"f":[{"n":"main","v":[["total","4.5"],["text","'4.5'"]]}],"o":0,"t":[1,1]},{"l":1,"f":[{"n":"main","v":[["total","4.5"],["text","'4,5'"]]}],"o":0,"t":[1,2],"b":1},{"l":2,"o":0,"t":[1,2]},{"l":3,"o":0,"t":[1,2],"e":"exc","err":"ValueError: could not convert string to float: '4,5'"},{"l":4,"o":0,"t":[1,2],"e":"catch","err":"ValueError: could not convert string to float: '4,5'"},{"l":5,"o":0,"t":[1,2]},{"l":1,"f":[{"n":"main","v":[["total","4.5"],["text","'6.0'"]]}],"o":0,"t":[1,3],"b":1},{"l":2,"o":0,"t":[1,3]},{"l":3,"f":[{"n":"main","v":[["total","10.5"],["text","'6.0'"]]}],"o":0,"t":[1,3]},{"l":1,"o":0,"b":0},{"l":6,"o":5}],"out":"10.5\\n"},"1fzam7j2l":{"steps":[{"l":0,"f":[{"n":"main","v":[["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":0,"f":[{"n":"main","v":[["read",{"r":"1"}]],"l":5},{"n":"read","v":[]}],"o":0,"e":"call"},{"l":1,"o":0},{"l":2,"o":0},{"l":4,"o":10,"e":"return","rv":"4.5"},{"l":5,"f":[{"n":"main","v":[["read",{"r":"1"}]]}],"o":14}],"out":"radio off\\n4.5\\n"},"1h4n1qn4k":{"steps":[{"l":0,"f":[{"n":"main","v":[["radio",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'on'"]}}},{"l":1,"f":[{"n":"main","v":[["radio",{"r":"1"}],["read",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"read"}}},{"l":6,"o":0},{"l":1,"f":[{"n":"main","v":[["radio",{"r":"1"}],["read",{"r":"2"}]],"l":7},{"n":"read","v":[["text","'wet'"]]}],"o":0,"e":"call"},{"l":2,"o":0},{"l":3,"o":0,"e":"exc","err":"ValueError: could not convert string to float: 'wet'"},{"l":7,"f":[{"n":"main","v":[["radio",{"r":"1"}],["read",{"r":"2"}]]}],"o":0,"e":"exc","err":"ValueError: could not convert string to float: 'wet'","h":{"1":{"t":"list","i":["'on'","'off'"]}}},{"l":8,"o":0,"e":"catch","err":"ValueError: could not convert string to float: 'wet'"},{"l":9,"o":14}],"out":"['on', 'off']\\n"},"1vv6q564a":{"steps":[{"l":0,"f":[{"n":"main","v":[["good","0"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["good","0"],["text","'wet'"]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":0,"t":[1,1]},{"l":3,"o":0,"t":[1,1],"e":"exc","err":"ValueError: could not convert string to float: 'wet'"},{"l":4,"o":0,"t":[1,1],"e":"catch","err":"ValueError: could not convert string to float: 'wet'"},{"l":5,"o":9,"t":[1,1]},{"l":1,"f":[{"n":"main","v":[["good","0"],["text","'7'"]]}],"o":9,"t":[1,2],"b":1},{"l":2,"o":9,"t":[1,2]},{"l":3,"o":9,"t":[1,2]},{"l":7,"f":[{"n":"main","v":[["good","1"],["text","'7'"]]}],"o":9,"t":[1,2]},{"l":1,"o":9,"b":0},{"l":8,"o":11}],"out":"bad: wet\\n1\\n"},"64yaqp4q":{"steps":[{"l":0,"f":[{"n":"main","v":[["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":2,"f":[{"n":"main","v":[["read",{"r":"1"}],["mean",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"mean"}}},{"l":4,"o":0},{"l":2,"f":[{"n":"main","v":[["read",{"r":"1"}],["mean",{"r":"2"}]],"l":5},{"n":"mean","v":[["a","'4.5'"],["b","'wet'"]]}],"o":0,"e":"call"},{"l":0,"f":[0,{"n":"mean","v":[["a","'4.5'"],["b","'wet'"]],"l":3},{"n":"read","v":[["text","'4.5'"]]}],"o":0,"e":"call"},{"l":1,"o":0,"e":"return","rv":"4.5"},{"l":0,"f":[0,0,{"n":"read","v":[["text","'wet'"]]}],"o":0,"e":"call"},{"l":1,"o":0,"e":"exc","err":"ValueError: could not convert string to float: 'wet'"},{"l":3,"f":[0,{"n":"mean","v":[["a","'4.5'"],["b","'wet'"]]}],"o":0,"e":"exc","err":"ValueError: could not convert string to float: 'wet'"},{"l":5,"f":[{"n":"main","v":[["read",{"r":"1"}],["mean",{"r":"2"}]]}],"o":0,"e":"exc","err":"ValueError: could not convert string to float: 'wet'"},{"l":6,"o":0,"e":"catch","err":"ValueError: could not convert string to float: 'wet'"},{"l":7,"o":14}],"out":"no mean today\\n"},"bmcr0y4c":{"steps":[{"l":0,"f":[{"n":"main","v":[["text","'4.5'"]]}],"o":0,"t":[0,1],"b":1},{"l":1,"o":0,"t":[0,1]},{"l":2,"f":[{"n":"main","v":[["text","'4.5'"],["temp","4.5"]]}],"o":0,"t":[0,1]},{"l":6,"o":10,"t":[0,1]},{"l":0,"f":[{"n":"main","v":[["text","'wet'"],["temp","4.5"]]}],"o":10,"t":[0,2],"b":1},{"l":1,"o":10,"t":[0,2]},{"l":2,"o":10,"t":[0,2],"e":"exc","err":"ValueError: could not convert string to float: 'wet'"},{"l":3,"o":10,"t":[0,2],"e":"catch","err":"ValueError: could not convert string to float: 'wet'"},{"l":4,"o":22,"t":[0,2]},{"l":0,"o":22,"b":0}],"out":"saved 4.5\\nskipped wet\\n"},"xhh6fh3a":{"steps":[{"l":0,"f":[{"n":"main","v":[["total","0"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["total","0"],["text","'4.5'"]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":0,"t":[1,1]},{"l":3,"f":[{"n":"main","v":[["total","4.5"],["text","'4.5'"]]}],"o":0,"t":[1,1]},{"l":1,"f":[{"n":"main","v":[["total","4.5"],["text","'4,5'"]]}],"o":0,"t":[1,2],"b":1},{"l":2,"o":0,"t":[1,2]},{"l":3,"o":0,"t":[1,2],"e":"exc","err":"ValueError: could not convert string to float: '4,5'"},{"l":4,"o":0,"t":[1,2],"e":"catch","err":"ValueError: could not convert string to float: '4,5'"},{"l":5,"o":0,"t":[1,2]},{"l":1,"f":[{"n":"main","v":[["total","4.5"],["text","'6.0'"]]}],"o":0,"t":[1,3],"b":1},{"l":2,"o":0,"t":[1,3]},{"l":3,"f":[{"n":"main","v":[["total","10.5"],["text","'6.0'"]]}],"o":0,"t":[1,3]},{"l":1,"o":0,"b":0}],"out":""}}`);export{p as default,y as traces};
