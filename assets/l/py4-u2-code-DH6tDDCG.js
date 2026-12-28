import{J as n,K as e,M as t}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const r=`def error(f, *args):
    try:
        return f(*args)
    except Exception as e:
        return type(e).__name__`,i=n("py4-u2-code","Raise Errors","P4.2",[e("Possible Age","users",1,"Write `age(n)`. It returns `n` if it is between 0 and 130. Otherwise it raises a `ValueError`. (`error` in the tests shows the name of the error.)",`def age(n):
    if not 0 <= n <= 130:
        raise ValueError(f"age {n}?")
    return n`,"The wrong value is refused immediately, and the message says which value it was.","First test for the impossible values. Which word raises an error?",{given:r,tests:{"age(41)":"41","age(0)":"0","error(age, -1)":"'ValueError'","error(age, 200)":"'ValueError'"},keys:["def","if","not","<=","raise","ValueError(","return"]}),e("Only a Text","nametag",1,'Write `greet(name)`. It returns `"Hi Lou"`. If `name` isn’t a text, it raises a `TypeError`.',`def greet(name):
    if not isinstance(name, str):
        raise TypeError("no text")
    return "Hi " + name`,"The **type** is wrong here, so `TypeError` fits better than `ValueError`.","`isinstance(name, str)` tells you whether it is a text.",{given:r,tests:{'greet("Lou")':"'Hi Lou'","error(greet, 7)":"'TypeError'","error(greet, None)":"'TypeError'"},need:[{re:"\\braise\\b",say:"Raise the error yourself, with a clear message."}],keys:["def","if","not","isinstance(","str","raise","TypeError(","return"]}),t("Return Is Not Raise",1,"`check(age)` should raise a `ValueError` for negative numbers. But it only gives the error back like a normal value, and nobody notices.",`def check(age):
    if age < 0:
        return ValueError("too small")
    return age`,`def check(age):
    if age < 0:
        raise ValueError("too small")
    return age`,"An error is an object, too. Only `raise` stops the function and looks for an `except`.","Which word throws an error?",{then:`try:
    check(-1)
    end = "nothing"
except ValueError:
    end = "stopped"`,tests:{end:"'stopped'","check(5)":"5"}}),e("Empty Van","van",2,"Make your own error type `EmptyVan`. Then write `unload(van)`: it removes the last thing from the list and returns it. If the list is empty, it raises `EmptyVan`.",`class EmptyVan(Exception):
    pass

def unload(van):
    if not van:
        raise EmptyVan("nothing left")
    return van.pop()`,"With your own type, the caller can catch exactly this problem and nothing else.","An error type is a class with `Exception` in the brackets, and `pass` inside.",{given:r,tests:{'unload(["amp", "mic"])':"'mic'","error(unload, [])":"'EmptyVan'","issubclass(EmptyVan, Exception)":"True"},keys:["class","EmptyVan","(Exception):","pass","def","if","not","raise","return",".pop()"]}),e("Read the Clock","stopwatch",2,'Write `minutes(text)`: `"2:05"` gives 125. If the minutes are above 59, or the hour above 23, raise a `ValueError` that has the text in its message.',`def minutes(text):
    h, m = map(int, text.split(":"))
    if h > 23 or m > 59:
        raise ValueError(text + "?")
    return h * 60 + m`,"The message names the bad value, so you can find it later in a long file.","Split at the colon and make two numbers. Test them before you calculate.",{then:`try:
    minutes("9:75")
except ValueError as e:
    print("9:75" in str(e))`,out:"True",tests:{'minutes("2:05")':"125",'minutes("23:59")':"1439"},keys:["def",'.split(":")',"int(","if","or","> 59","raise","ValueError(",'f"',"return"]}),e("Keep the Reason","scroll",2,"Write `setting(data, key)`. It returns `data[key]`. If the key is missing, raise a `ConfigError`, and keep the original `KeyError` as its reason.",`def setting(data, key):
    try:
        return data[key]
    except KeyError as e:
        raise ConfigError(key) from e`,"`from e` stores the first error in the new one. Python shows both, and the reader sees the real reason.","Catch the `KeyError` with a name. Two small words connect the new error with the old one.",{given:`class ConfigError(Exception):
    pass`,then:`try:
    setting({}, "port")
except ConfigError as e:
    why = type(e.__cause__).__name__`,tests:{'setting({"port": 80}, "port")':"80",why:"'KeyError'"},keys:["def","try:","return","data[key]","except","KeyError","as e:","raise","ConfigError(","from e"]}),t("The Lost Reason",2,"If the setting is wrong, `load` raises your own `SetupError`. But the old error should stay visible as the reason (`__cause__`). At the moment, it is `None`.",`def load(text):
    try:
        return int(text)
    except ValueError:
        raise SetupError("no number")`,`def load(text):
    try:
        return int(text)
    except ValueError as e:
        raise SetupError("no number") from e`,"With `from e`, the report shows both errors and says that one was the direct reason for the other. That helps a lot when you look for the mistake.","Give the old error a name with `as`, and write `from` after the new one.",{given:`class SetupError(Exception):
    pass`,then:`try:
    load("x")
except SetupError as err:
    why = type(err.__cause__).__name__`,tests:{why:"'ValueError'",'load("7")':"7"}}),t("Checked Too Late",2,"`pay(purse, price)` should raise a `ValueError` if there isn’t enough money, and then the purse must **not** change. But after the error, it contains a negative number.",`def pay(purse, price):
    purse["coins"] -= price
    if purse["coins"] < 0:
        raise ValueError("not enough")`,`def pay(purse, price):
    if purse["coins"] < price:
        raise ValueError("not enough")
    purse["coins"] -= price`,"First check everything, then change something. So an error never leaves half a change behind.","Do the check before the subtraction.",{then:`p = {"coins": 5}
try:
    pay(p, 9)
    end = "paid"
except ValueError:
    end = "refused"`,tests:{"end, p":"('refused', {'coins': 5})","pay(p, 5), p":"(None, {'coins': 0})"}}),e("Book Some Seats","ticket",3,"Write `book(free, n)`: it returns how many seats are left. For `n` below 1, raise a `ValueError`. If there aren’t enough seats, raise `SoldOut` with the number of free seats in the message.",`def book(free, n):
    if n < 1:
        raise ValueError(f"{n} seats?")
    if n > free:
        raise SoldOut(f"{free} left")
    return free - n`,"These are two different problems, so they get two different types. The caller can offer fewer seats for `SoldOut`.","Test two problems, one after the other. The normal case comes last.",{given:r+`
class SoldOut(Exception):
    pass`,then:`try:
    book(3, 8)
except SoldOut as e:
    print("3" in str(e))`,out:"True",tests:{"book(10, 4)":"6","book(2, 2)":"0","error(book, 5, 0)":"'ValueError'","error(book, 1, 2)":"'SoldOut'"},keys:["def","if","<",">","raise","ValueError(","SoldOut(",'f"',"return"]}),e("All Problems at Once","clipboard",3,'Write `check(order)` for a dict. It finds **all** problems: `"no name"` if the name is missing or empty, `"no items"` if there are no items. If there are any, raise one `ValueError` with all of them, joined by `, `. Otherwise return `True`.',`def check(order):
    bad = []
    if not order.get("name"):
        bad.append("no name")
    if not order.get("items"):
        bad.append("no items")
    if bad:
        raise ValueError(", ".join(bad))
    return True`,"If you raised an error at the first problem, people would have to repair their order several times.","Don’t raise immediately. Collect the problems in a list first. When do you raise?",{given:`def says(order):
    try:
        return check(order)
    except ValueError as e:
        return str(e)`,tests:{'says({"name": "Lou", "items": [3]})':"True",'says({"name": "Lou"})':"'no items'",'says({"name": "", "items": []})':"'no name, no items'"},keys:["def","bad","if","not","order",".get(",".append(","raise","ValueError(",'", ".join(',"return","True"]})]),l=JSON.parse(`{"11pyhqs60":{"steps":[{"l":0,"f":[{"n":"main","v":[["minutes",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"minutes"}}},{"l":5,"o":0},{"l":0,"f":[{"n":"main","v":[["minutes",{"r":"1"}]],"l":6},{"n":"minutes","v":[["text","'9:75'"]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"minutes","v":[["text","'9:75'"],["h","9"],["m","75"]]}],"o":0},{"l":2,"o":0,"b":1},{"l":3,"o":0,"e":"exc","err":"ValueError: 9:75?"},{"l":6,"f":[{"n":"main","v":[["minutes",{"r":"1"}]]}],"o":0,"e":"exc","err":"ValueError: 9:75?"},{"l":7,"f":[{"n":"main","v":[["minutes",{"r":"1"}],["e",{"r":"2"}]]}],"o":0,"e":"catch","err":"ValueError: 9:75?","h":{"2":{"t":"ValueError","s":"9:75?"}}},{"l":8,"f":[{"n":"main","v":[["minutes",{"r":"1"}]]}],"o":5}],"out":"True\\n"},"1hh5j4u5w":{"steps":[{"l":0,"f":[{"n":"main","v":[["pay",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"pay"}}},{"l":4,"f":[{"n":"main","v":[["pay",{"r":"1"}],["p",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"dict","k":[["'coins'","5"]]}}},{"l":5,"o":0},{"l":0,"f":[{"n":"main","v":[["pay",{"r":"1"}],["p",{"r":"2"}]],"l":6},{"n":"pay","v":[["purse",{"r":"2"}],["price","9"]]}],"o":0,"e":"call"},{"l":1,"o":0,"b":1},{"l":2,"o":0,"e":"exc","err":"ValueError: not enough"},{"l":6,"f":[{"n":"main","v":[["pay",{"r":"1"}],["p",{"r":"2"}]]}],"o":0,"e":"exc","err":"ValueError: not enough"},{"l":8,"o":0,"e":"catch","err":"ValueError: not enough"},{"l":9,"f":[{"n":"main","v":[["pay",{"r":"1"}],["p",{"r":"2"}],["end","'refused'"]]}],"o":0}],"out":""},"1vmzbk791":{"steps":[{"l":0,"f":[{"n":"main","v":[["says",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"says"}}},{"l":5,"f":[{"n":"main","v":[["says",{"r":"1"}],["check",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"check"}}}],"out":""},"1yqy1nq4i":{"steps":[{"l":0,"f":[{"n":"main","v":[["check",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"check"}}},{"l":4,"o":0},{"l":0,"f":[{"n":"main","v":[["check",{"r":"1"}]],"l":5},{"n":"check","v":[["age","-1"]]}],"o":0,"e":"call"},{"l":1,"o":0,"b":1},{"l":2,"o":0,"e":"exc","err":"ValueError: too small"},{"l":5,"f":[{"n":"main","v":[["check",{"r":"1"}]]}],"o":0,"e":"exc","err":"ValueError: too small"},{"l":7,"o":0,"e":"catch","err":"ValueError: too small"},{"l":8,"f":[{"n":"main","v":[["check",{"r":"1"}],["end","'stopped'"]]}],"o":0}],"out":""},"7nb2u166":{"steps":[{"l":0,"f":[{"n":"main","v":[["error",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"error"}}},{"l":5,"f":[{"n":"main","v":[["error",{"r":"1"}],["greet",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"greet"}}}],"out":""},"7owugc5l":{"steps":[{"l":0,"f":[{"n":"main","v":[["error",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"error"}}},{"l":5,"f":[{"n":"main","v":[["error",{"r":"1"}],["age",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"age"}}}],"out":""},"lxa1vda1":{"steps":[{"l":0,"f":[{"n":"main","v":[["error",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"error"}}},{"l":5,"f":[{"n":"main","v":[["error",{"r":"1"}],["SoldOut",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"SoldOut"}}},{"l":7,"f":[{"n":"main","v":[["error",{"r":"1"}],["SoldOut",{"r":"2"}],["book",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"book"}}},{"l":13,"o":0},{"l":7,"f":[{"n":"main","v":[["error",{"r":"1"}],["SoldOut",{"r":"2"}],["book",{"r":"3"}]],"l":14},{"n":"book","v":[["free","3"],["n","8"]]}],"o":0,"e":"call"},{"l":8,"o":0,"b":0},{"l":10,"o":0,"b":1},{"l":11,"o":0,"e":"exc","err":"SoldOut: 3 left"},{"l":14,"f":[{"n":"main","v":[["error",{"r":"1"}],["SoldOut",{"r":"2"}],["book",{"r":"3"}]]}],"o":0,"e":"exc","err":"SoldOut: 3 left"},{"l":15,"f":[{"n":"main","v":[["error",{"r":"1"}],["SoldOut",{"r":"2"}],["book",{"r":"3"}],["e",{"r":"4"}]]}],"o":0,"e":"catch","err":"SoldOut: 3 left","h":{"4":{"t":"SoldOut","s":"3 left"}}},{"l":16,"f":[{"n":"main","v":[["error",{"r":"1"}],["SoldOut",{"r":"2"}],["book",{"r":"3"}]]}],"o":5}],"out":"True\\n"},"my3aqh6q":{"steps":[{"l":0,"f":[{"n":"main","v":[["error",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"error"}}},{"l":5,"f":[{"n":"main","v":[["error",{"r":"1"}],["EmptyVan",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"EmptyVan"}}},{"l":8,"f":[{"n":"main","v":[["error",{"r":"1"}],["EmptyVan",{"r":"2"}],["unload",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"unload"}}}],"out":""},"o3rwm26s":{"steps":[{"l":0,"f":[{"n":"main","v":[["SetupError",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"SetupError"}}},{"l":2,"f":[{"n":"main","v":[["SetupError",{"r":"1"}],["load",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"load"}}},{"l":7,"o":0},{"l":2,"f":[{"n":"main","v":[["SetupError",{"r":"1"}],["load",{"r":"2"}]],"l":8},{"n":"load","v":[["text","'x'"]]}],"o":0,"e":"call"},{"l":3,"o":0},{"l":4,"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":5,"f":[0,{"n":"load","v":[["text","'x'"],["e",{"r":"3"}]]}],"o":0,"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'x'","h":{"3":{"t":"ValueError","s":"invalid literal for int() with base 10:…"}}},{"l":6,"o":0,"e":"exc","err":"SetupError: no number"},{"l":8,"f":[{"n":"main","v":[["SetupError",{"r":"1"}],["load",{"r":"2"}]]}],"o":0,"e":"exc","err":"SetupError: no number"},{"l":9,"f":[{"n":"main","v":[["SetupError",{"r":"1"}],["load",{"r":"2"}],["err",{"r":"4"}]]}],"o":0,"e":"catch","err":"SetupError: no number","h":{"4":{"t":"SetupError","s":"no number"}}},{"l":10,"f":[{"n":"main","v":[["SetupError",{"r":"1"}],["load",{"r":"2"}],["why","'ValueError'"]]}],"o":0}],"out":""},"uah4wd6z":{"steps":[{"l":0,"f":[{"n":"main","v":[["ConfigError",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"ConfigError"}}},{"l":2,"f":[{"n":"main","v":[["ConfigError",{"r":"1"}],["setting",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"setting"}}},{"l":7,"o":0},{"l":2,"f":[{"n":"main","v":[["ConfigError",{"r":"1"}],["setting",{"r":"2"}]],"l":8},{"n":"setting","v":[["data",{"r":"3"}],["key","'port'"]]}],"o":0,"e":"call","h":{"3":{"t":"dict","k":[]}}},{"l":3,"o":0},{"l":4,"o":0,"e":"exc","err":"KeyError: 'port'"},{"l":5,"f":[0,{"n":"setting","v":[["data",{"r":"3"}],["key","'port'"],["e",{"r":"4"}]]}],"o":0,"e":"catch","err":"KeyError: 'port'","h":{"4":{"t":"KeyError","s":"'port'"}}},{"l":6,"o":0,"e":"exc","err":"ConfigError: port"},{"l":8,"f":[{"n":"main","v":[["ConfigError",{"r":"1"}],["setting",{"r":"2"}]]}],"o":0,"e":"exc","err":"ConfigError: port"},{"l":9,"f":[{"n":"main","v":[["ConfigError",{"r":"1"}],["setting",{"r":"2"}],["e",{"r":"5"}]]}],"o":0,"e":"catch","err":"ConfigError: port","h":{"5":{"t":"ConfigError","s":"port"}}},{"l":10,"f":[{"n":"main","v":[["ConfigError",{"r":"1"}],["setting",{"r":"2"}],["why","'KeyError'"]]}],"o":0}],"out":""}}`);export{i as default,l as traces};
