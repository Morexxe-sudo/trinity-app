import{J as n,K as e,M as t}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const a=n("py3-u1-code","Writing Functions","P3.1",[e("Loud Message","speaker",1,'Write `loud(msg)`. It returns the message in capital letters with `!` at the end: `loud("sofa")` gives `"SOFA!"`.',`def loud(msg):
    return msg.upper() + "!"`,"The function returns the text. It doesn’t print it, so other code can use the result.","One `def` line, and one line with `return`.",{tests:{'loud("sofa")':"'SOFA!'",'loud("Hi Lou")':"'HI LOU!'"},keys:["def","loud(","msg","return",".upper()","+"]}),e("Minutes and Seconds","stopwatch",1,'Write `clock(seconds)`. It returns a text like `"3:05"` for 185 seconds. The seconds always have two digits.',`def clock(seconds):
    m, s = divmod(seconds, 60)
    return f"{m}:{s:02}"`,"`divmod` gives both parts at once. `:02` means two places, filled with a zero.","First get the minutes and the rest. In an f-string, `:02` writes 5 as `05`.",{tests:{"clock(185)":"'3:05'","clock(59)":"'0:59'","clock(600)":"'10:00'"},keys:["def","return","// 60","% 60","divmod(",'f"',":02"]}),e("Tip with a Default","coins",1,"Write `pay(bill, tip=10)`. It returns the bill plus the tip in percent, rounded to 2 digits. `pay(50)` gives `55.0`.",`def pay(bill, tip=10):
    extra = bill * tip / 100
    return round(bill + extra, 2)`,"`tip=10` is used when the call gives no tip. Then you add the tip to the bill.","Calculate the tip: `bill * tip / 100`. Which value does `tip` have if the call doesn’t give one?",{tests:{"pay(50)":"55.0","pay(20, 25)":"25.0","pay(9.99, tip=0)":"9.99"},keys:["def","bill","tip","=10","return","round(","/ 100"]}),t("It Prints, but Gives Nothing",1,"`double(4) + 1` should be 9. But the program stops with an error about `NoneType`.",`def double(n):
    print(n * 2)`,`def double(n):
    return n * 2`,"`print` shows the value on the screen, but the function gives back `None`. `return` gives the value to the caller, so you can go on calculating.","How does a value get out of a function?",{tests:{"double(4) + 1":"9","double(0)":"0"}}),e("Check a Name","nametag",2,'Write `check(name)`. It returns `"empty"` for an empty text, `"too long"` for more than 10 letters, `"no digits"` if there is a digit in it, and otherwise `"ok"`. Test in this order.',`def check(name):
    if not name:
        return "empty"
    if len(name) > 10:
        return "too long"
    for c in name:
        if c.isdigit():
            return "no digits"
    return "ok"`,"Every special case returns immediately, so you don’t need any `else`. The last line runs only if everything is fine.","Handle one special case after another, each with its own `return`. What is left at the end?",{tests:{'check("")':"'empty'",'check("Maximilian")':"'ok'",'check("Maximiliane")':"'too long'",'check("lou7")':"'no digits'",'check("Lou")':"'ok'"},keys:["def","if","not","len(","for","in",".isdigit()","return",'"ok"']}),e("Seat Letter","plane",2,'A plane has 6 seats in every row, A to F. Write `seat(n)` for passenger number `n`, starting at 0: `seat(0)` is `"1A"`, `seat(7)` is `"2B"`.',`def seat(n):
    row = n // 6 + 1
    letter = "ABCDEF"[n % 6]
    return f"{row}{letter}"`,"`//` gives the row and `%` the place in the row. Rows start at 1, so you add 1.",'Which row? Use `// 6`. Which place in the row? Use `% 6` as an index into `"ABCDEF"`.',{tests:{"seat(0)":"'1A'","seat(5)":"'1F'","seat(7)":"'2B'","seat(100)":"'17E'"},keys:["def","return","// 6","% 6",'"ABCDEF"','f"']}),e("Add to a Playlist","song",2,"Write `add(song, songs=None)`. It adds the song to the list and returns the list. Without a list, it starts a **new** one every time.",`def add(song, songs=None):
    if songs is None:
        songs = []
    songs.append(song)
    return songs`,"With `songs=[]` as default, all the calls would share one list, and the second call would still have the first song.","A default list is made only once. Where can you make a new list for every call?",{tests:{'(add("Rain"), add("Moss"))[1]':"['Moss']",'add("Ash", ["Go"])':"['Go', 'Ash']"},keys:["def","=None","if","is None","[]",".append(","return"]}),t("Back Too Early",2,"`count_big(numbers)` should count all numbers above 10. For `[20, 3, 50]`, it returns 1 and not 2.",`def count_big(numbers):
    n = 0
    for x in numbers:
        if x > 10:
            n += 1
        return n`,`def count_big(numbers):
    n = 0
    for x in numbers:
        if x > 10:
            n += 1
    return n`,"`return` ends the whole function at once. It stood inside the loop, so only the first number was checked.","How many rounds does the loop make before it comes to `return`?",{tests:{"count_big([20, 3, 50])":"2","count_big([])":"0"}}),t("The List That Remembers",2,"Every call without a list should start with a new, empty basket. But the second call still contains the things of the first one.",`def put(thing, basket=[]):
    basket.append(thing)
    return basket`,`def put(thing, basket=None):
    if basket is None:
        basket = []
    basket.append(thing)
    return basket`,"Python creates a default value only once, when it reads the `def`. So all calls shared one list. With `None`, every call makes its own.","Use `None` as the default value, and create the list inside the function.",{then:`a = put("tea")
b = put("pen")`,tests:{"a, b":"(['tea'], ['pen'])",'put("x", ["y"])':"['y', 'x']"}}),e("Roman Numbers","clipboard",3,'Write `roman(n)` for 1 to 39. `X` is 10, `IX` is 9, `V` is 5, `IV` is 4 and `I` is 1. `roman(14)` gives `"XIV"`.',`def roman(n):
    signs = [(10, "X"), (9, "IX"),
             (5, "V"), (4, "IV"),
             (1, "I")]
    out = ""
    for value, sign in signs:
        while n >= value:
            out += sign
            n -= value
    return out`,"Start with the biggest sign and take it as often as it fits. Because 9 and 4 are in the list, you need no special rules for them.","Make a list of values and signs, the biggest first. Take a sign as often as it fits, and subtract its value.",{tests:{"roman(3)":"'III'","roman(14)":"'XIV'","roman(29)":"'XXIX'","roman(38)":"'XXXVIII'"},keys:["def","out","for","in","while",">=","+=","-=","return"]}),e("Is It a Date","calendar",3,"Write `valid(day, month)`. It returns `True` if this day exists in a normal year with 28 days in February, otherwise `False`.",`def valid(day, month):
    if not 1 <= month <= 12:
        return False
    last = 31
    if month == 2:
        last = 28
    elif month in (4, 6, 9, 11):
        last = 30
    return 1 <= day <= last`,"First you check the month. Then you find the last day of this month. The comparison at the end is already True or False.","Which months have 30 days? April, June, September and November. Find the last day, then compare.",{tests:{"valid(31, 1)":"True","valid(31, 4)":"False","valid(29, 2)":"False","valid(1, 13)":"False","valid(0, 5)":"False","valid(30, 11)":"True"},keys:["def","day","month","if","elif","in","<=","return","True","False"]}),e("Any Figure","turtle",2,"Write `figure(t, n, side)`. It draws a figure with `n` equal sides with the pen `t`. Each side is `side` long. At the end, the pen stands and looks like at the beginning.",`def figure(t, n, side):
    for i in range(n):
        t.forward(side)
        t.left(360 / n)`,"One function for triangles, squares and everything else. With 36 sides, it looks like a circle.","All turns together are 360 degrees. How much is one of `n` turns?",{given:"import turtle",then:`pen = turtle.Turtle()
figure(pen, 5, 60)
figure(pen, 8, 60)
from trinity import lines`,tests:{"lines()":"13","pen.pos()":"(0.00,0.00)","round(pen.heading()) % 360":"0"},keys:["def","figure(t, n, side):","for i in","range(n):","t.forward(side)","t.left(360 / n)"]})]),r=JSON.parse(`{"1l41dv42z":{"steps":[{"l":0,"f":[{"n":"main","v":[["add",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"add"}}}],"out":""},"1m71lhk5f":{"steps":[{"l":0,"f":[{"n":"main","v":[["check",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"check"}}}],"out":""},"1p7suxr2d":{"steps":[{"l":0,"f":[{"n":"main","v":[["pay",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"pay"}}}],"out":""},"1pap5s12y":{"steps":[{"l":0,"f":[{"n":"main","v":[["count_big",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"count_big"}}}],"out":""},"513uct6k":{"steps":[{"l":0,"f":[{"n":"main","v":[["roman",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"roman"}}}],"out":""},"gag24s17":{"steps":[{"l":0,"f":[{"n":"main","v":[["loud",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"loud"}}}],"out":""},"j928o440":{"steps":[{"l":0,"f":[{"n":"main","v":[["put",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"put"}}},{"l":0,"f":[{"n":"main","v":[["put",{"r":"1"}]],"l":5},{"n":"put","v":[["thing","'tea'"],["basket","None"]]}],"o":0,"e":"call"},{"l":1,"o":0,"b":1},{"l":2,"f":[0,{"n":"put","v":[["thing","'tea'"],["basket",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[]}}},{"l":3,"o":0,"h":{"2":{"t":"list","i":["'tea'"]}}},{"l":4,"o":0,"e":"return","rv":{"r":"2"}},{"l":5,"f":[{"n":"main","v":[["put",{"r":"1"}],["a",{"r":"2"}]]}],"o":0},{"l":0,"f":[{"n":"main","v":[["put",{"r":"1"}],["a",{"r":"2"}]],"l":6},{"n":"put","v":[["thing","'pen'"],["basket","None"]]}],"o":0,"e":"call"},{"l":1,"o":0,"b":1},{"l":2,"f":[0,{"n":"put","v":[["thing","'pen'"],["basket",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":[]}}},{"l":3,"o":0,"h":{"3":{"t":"list","i":["'pen'"]}}},{"l":4,"o":0,"e":"return","rv":{"r":"3"}},{"l":6,"f":[{"n":"main","v":[["put",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]]}],"o":0}],"out":""},"jrcuq42i":{"steps":[{"l":0,"f":[{"n":"main","v":[["seat",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"seat"}}}],"out":""},"rbx7up5m":{"steps":[{"l":0,"f":[{"n":"main","v":[["valid",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"valid"}}}],"out":""},"u9f7ko23":{"steps":[{"l":0,"f":[{"n":"main","v":[["clock",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"clock"}}}],"out":""},"y0onbov":{"steps":[{"l":0,"f":[{"n":"main","v":[["double",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"double"}}}],"out":""}}`);export{a as default,r as traces};
