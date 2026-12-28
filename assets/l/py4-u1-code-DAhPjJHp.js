import{J as t,K as e,M as r}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const s=t("py4-u1-code","Catch Errors","P4.1",[e("Number or Not","keyboard",1,"Write `number(text, other)`. It returns the text as a whole number. If the text isn’t a number, it returns `other`.",`def number(text, other):
    try:
        return int(text)
    except ValueError:
        return other`,"Only one line can fail, so only this line is in the `try`. And you catch only the error that you expect.","Which line can fail, and with which error?",{tests:{'number("12", 0)':"12",'number("sofa", 0)':"0",'number("-4", 0)':"-4",'number("", None)':"None"},keys:["def","try:","except","ValueError:","int(","return"]}),e("Song at a Place","guitar",1,'Write `song_at(songs, i)`. It returns the song at index `i`, or `"no song"` if the list is too short.',`def song_at(songs, i):
    try:
        return songs[i]
    except IndexError:
        return "no song"`,"An index that doesn’t exist gives an `IndexError`.","Which error do you get from `[1, 2][9]`?",{tests:{'song_at(["Rain", "Ash"], 1)':"'Ash'",'song_at(["Rain"], 5)':"'no song'","song_at([], 0)":"'no song'"},keys:["def","try:","except","IndexError:","return","[i]"]}),r("The Error That Nobody Sees",1,"`ages` should contain all texts that are numbers. For wrong texts, print `Skipped:` and the text. At the moment, nobody notices them. And one more thing: catch only the right error.",`for text in data:
    try:
        ages.append(int(text))
    except:
        pass`,`for text in data:
    try:
        ages.append(int(text))
    except ValueError:
        print("Skipped:", text)`,"An empty `except` also hides mistakes in your own program, for example a wrong name. Say which error you expect, and never lose it silently.",'Which error does `int("x")` raise?',{given:`data = ["31", "x", "9"]
ages = []`,out:"Skipped: x",tests:{ages:"[31, 9]"},need:[{re:"except\\s+ValueError",say:"Catch only the `ValueError`."}]}),e("Add What Works","scales",2,'Write `add_up(texts)`. It adds all texts that are numbers, and collects the others. It returns both: `add_up(["3", "x", "4"])` gives `(7, ["x"])`.',`def add_up(texts):
    total = 0
    bad = []
    for t in texts:
        try:
            total += int(t)
        except ValueError:
            bad.append(t)
    return total, bad`,"The `try` is inside the loop, so one bad text costs only one turn. And nothing disappears without a message, because you return the bad ones.","Put the `try` **inside** the loop. What do you do with a text that fails?",{tests:{'add_up(["3", "x", "4"])':"(7, ['x'])","add_up([])":"(0, [])",'add_up(["a", "b"])':"(0, ['a', 'b'])"},keys:["def","for","in","try:","except","ValueError:","+=","int(",".append(","return"]}),e("Which Error Was It","magnifier",2,'Write `result(job)`. It calls the function `job`. If there is an error, it returns the **name** of the error type as a text, otherwise `"fine"`.',`def result(job):
    try:
        job()
    except Exception as e:
        return type(e).__name__
    else:
        return "fine"`,"`e` is the error object, and `type(e).__name__` is the name of its type. Here you really want to catch every error, so `Exception` is right.","`except Exception as e:` gives you the error. How do you get the name of its type?",{tests:{"result(lambda: 1 / 0)":"'ZeroDivisionError'",'result(lambda: {}["x"])':"'KeyError'","result(lambda: 5)":"'fine'"},keys:["def","try:","job()","except","Exception as e:","type(e)",".__name__","else:","return"]}),e("Always Lock the Door","lock",2,'Write `visit(job, log)`. It adds `"open"` to `log`, calls `job()`, and adds `"lock"` **in any case**. It returns what `job` returns. An error from `job` must still reach the caller.',`def visit(job, log):
    log.append("open")
    try:
        return job()
    finally:
        log.append("lock")`,"`finally` runs after a `return` and also after an error. Without an `except`, the error goes on to the caller.","Which block runs after a success **and** after an error?",{then:`log = []
try:
    visit(lambda: int("x"), log)
except ValueError:
    log.append("seen")`,tests:{log:"['open', 'lock', 'seen']","visit(lambda: 7, [])":"7"},keys:["def","log",".append(","try:","job()","finally:","return"]}),e("First One That Works","phone",2,"Three phone numbers, and some of them don’t work. Write `first(calls)`: it calls the functions one after the other and returns the first result without an error. If all fail, it returns `None`.",`def first(calls):
    for call in calls:
        try:
            return call()
        except Exception:
            continue
    return None`,"The `return` ends the function at the first success. After an error, the loop goes on with the next one.","Use a `try` in a loop. What happens when a call works? What happens when it doesn’t?",{given:`def busy():
    raise OSError("busy")`,tests:{'first([busy, lambda: "Lou"])':"'Lou'","first([busy, busy])":"None","first([lambda: 0, busy])":"0"},keys:["def","for","in","try:","return","except","Exception:","continue","None"]}),r("The Big Net Comes First",2,"A missing key should print `no such thing`, every other error `something else`. But the program always prints `something else`.",`try:
    print(prices["tee"])
except Exception:
    print("something else")
except KeyError:
    print("no such thing")`,`try:
    print(prices["tee"])
except KeyError:
    print("no such thing")
except Exception:
    print("something else")`,"Python takes the first `except` that fits, and `Exception` fits nearly everything. So the special error must come first.","In which order does Python look at the `except` lines?",{given:'prices = {"tea": 2}',out:"no such thing",need:[{re:"something else",say:"Keep both messages."}]}),r("The Light Stays On",2,"`work()` should switch the light off at the end, also if there is an error. But after an error, it stays on.",`def work(job):
    light.append("on")
    job()
    light.append("off")`,`def work(job):
    light.append("on")
    try:
        job()
    finally:
        light.append("off")`,"`finally` always runs: after success, after an error, and also after `return`. The error itself still goes on to the caller.","Which part of a `try` always runs?",{given:"light = []",then:`def fall():
    raise ValueError
try:
    work(fall)
    end = "no error"
except ValueError:
    end = "error"`,tests:{light:"['on', 'off']",end:"'error'"}}),e("Try Again","wifi",3,"Write `retry(job, times)`. It calls `job()` up to `times` times and returns the first result. If every try fails with an `OSError`, the last error goes to the caller.",`def retry(job, times):
    for n in range(times):
        try:
            return job()
        except OSError:
            if n == times - 1:
                raise`,"After the last try, `raise` alone raises the same error again. Before that, the loop simply goes on.","In the `except`, you must know: was this the last try? `raise` alone passes the same error on.",{given:`tries = []
def weak():
    tries.append(1)
    if len(tries) < 3:
        raise OSError("no signal")
    return "hello"`,then:`got = retry(weak, 5)
def dead():
    raise OSError("dead")
try:
    retry(dead, 2)
except OSError as e:
    got += " / " + str(e)`,tests:{got:"'hello / dead'","len(tries)":"3"},keys:["def","for","in range(","try:","return","job()","except","OSError:","if","raise"]})]),i=JSON.parse(`{"106lij367":{"steps":[{"l":0,"f":[{"n":"main","v":[["light",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[]}}},{"l":1,"f":[{"n":"main","v":[["light",{"r":"1"}],["work",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"work"}}},{"l":7,"f":[{"n":"main","v":[["light",{"r":"1"}],["work",{"r":"2"}],["fall",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"fall"}}},{"l":9,"o":0},{"l":1,"f":[{"n":"main","v":[["light",{"r":"1"}],["work",{"r":"2"}],["fall",{"r":"3"}]],"l":10},{"n":"work","v":[["job",{"r":"3"}]]}],"o":0,"e":"call"},{"l":2,"o":0,"h":{"1":{"t":"list","i":["'on'"]}}},{"l":3,"o":0},{"l":7,"f":[0,{"n":"work","v":[["job",{"r":"3"}]],"l":4},{"n":"fall","v":[]}],"o":0,"e":"call"},{"l":8,"o":0,"e":"exc","err":"ValueError"},{"l":4,"f":[0,{"n":"work","v":[["job",{"r":"3"}]]}],"o":0,"e":"exc","err":"ValueError"},{"l":10,"f":[{"n":"main","v":[["light",{"r":"1"}],["work",{"r":"2"}],["fall",{"r":"3"}]]}],"o":0,"e":"exc","err":"ValueError","h":{"1":{"t":"list","i":["'on'","'off'"]}}},{"l":12,"o":0,"e":"catch","err":"ValueError"},{"l":13,"f":[{"n":"main","v":[["light",{"r":"1"}],["work",{"r":"2"}],["fall",{"r":"3"}],["end","'error'"]]}],"o":0}],"out":""},"1ls8r7150":{"steps":[{"l":0,"f":[{"n":"main","v":[["busy",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"busy"}}},{"l":2,"f":[{"n":"main","v":[["busy",{"r":"1"}],["first",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"first"}}}],"out":""},"1lv0jsu2v":{"steps":[{"l":0,"f":[{"n":"main","v":[["song_at",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"song_at"}}}],"out":""},"1o379pv51":{"steps":[{"l":0,"f":[{"n":"main","v":[["add_up",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"add_up"}}}],"out":""},"1u0gv7t5m":{"steps":[{"l":0,"f":[{"n":"main","v":[["visit",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"visit"}}},{"l":6,"f":[{"n":"main","v":[["visit",{"r":"1"}],["log",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[]}}},{"l":7,"o":0},{"l":0,"f":[{"n":"main","v":[["visit",{"r":"1"}],["log",{"r":"2"}]],"l":8},{"n":"visit","v":[["job",{"r":"3"}],["log",{"r":"2"}]]}],"o":0,"e":"call","h":{"3":{"t":"function","s":"lambda"}}},{"l":1,"o":0,"h":{"2":{"t":"list","i":["'open'"]}}},{"l":2,"o":0},{"l":3,"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":8,"f":[{"n":"main","v":[["visit",{"r":"1"}],["log",{"r":"2"}]]}],"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'x'","h":{"2":{"t":"list","i":["'open'","'lock'"]}}},{"l":9,"o":0,"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":10,"o":0,"h":{"2":{"t":"list","i":["'open'","'lock'","'seen'"]}}}],"out":""},"1w8eu1q3v":{"steps":[{"l":0,"f":[{"n":"main","v":[["prices",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'tea'","2"]]}}},{"l":1,"o":0},{"l":2,"o":0,"e":"exc","err":"KeyError: 'tee'"},{"l":3,"o":0,"e":"catch","err":"KeyError: 'tee'"},{"l":4,"o":14}],"out":"no such thing\\n"},"1x23r5742":{"steps":[{"l":0,"f":[{"n":"main","v":[["data",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'31'","'x'","'9'"]}}},{"l":1,"f":[{"n":"main","v":[["data",{"r":"1"}],["ages",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[]}}},{"l":2,"f":[{"n":"main","v":[["data",{"r":"1"}],["ages",{"r":"2"}],["text","'31'"]]}],"o":0,"t":[2,1],"b":1},{"l":3,"o":0,"t":[2,1]},{"l":4,"o":0,"t":[2,1],"h":{"2":{"t":"list","i":["31"]}}},{"l":2,"f":[{"n":"main","v":[["data",{"r":"1"}],["ages",{"r":"2"}],["text","'x'"]]}],"o":0,"t":[2,2],"b":1},{"l":3,"o":0,"t":[2,2]},{"l":4,"o":0,"t":[2,2],"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":5,"o":0,"t":[2,2],"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'x'"},{"l":6,"o":11,"t":[2,2]},{"l":2,"f":[{"n":"main","v":[["data",{"r":"1"}],["ages",{"r":"2"}],["text","'9'"]]}],"o":11,"t":[2,3],"b":1},{"l":3,"o":11,"t":[2,3]},{"l":4,"o":11,"t":[2,3],"h":{"2":{"t":"list","i":["31","9"]}}},{"l":2,"o":11,"b":0}],"out":"Skipped: x\\n"},"9h756t3m":{"steps":[{"l":0,"f":[{"n":"main","v":[["result",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"result"}}}],"out":""},"h2sqon2u":{"steps":[{"l":0,"f":[{"n":"main","v":[["number",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"number"}}}],"out":""},"khau9gbi":{"steps":[{"l":0,"f":[{"n":"main","v":[["tries",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[]}}},{"l":1,"f":[{"n":"main","v":[["tries",{"r":"1"}],["weak",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"weak"}}},{"l":6,"f":[{"n":"main","v":[["tries",{"r":"1"}],["weak",{"r":"2"}],["retry",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"retry"}}},{"l":6,"f":[{"n":"main","v":[["tries",{"r":"1"}],["weak",{"r":"2"}],["retry",{"r":"3"}]],"l":13},{"n":"retry","v":[["job",{"r":"2"}],["times","5"]]}],"o":0,"e":"call"},{"l":7,"f":[0,{"n":"retry","v":[["job",{"r":"2"}],["times","5"],["n","0"]]}],"o":0,"t":[7,1],"b":1},{"l":8,"o":0,"t":[7,1]},{"l":1,"f":[0,{"n":"retry","v":[["job",{"r":"2"}],["times","5"],["n","0"]],"l":9},{"n":"weak","v":[]}],"o":0,"e":"call"},{"l":2,"o":0,"h":{"1":{"t":"list","i":["1"]}}},{"l":3,"o":0,"b":1},{"l":4,"o":0,"e":"exc","err":"OSError: no signal"},{"l":9,"f":[0,{"n":"retry","v":[["job",{"r":"2"}],["times","5"],["n","0"]]}],"o":0,"t":[7,1],"e":"exc","err":"OSError: no signal"},{"l":10,"o":0,"t":[7,1],"e":"catch","err":"OSError: no signal"},{"l":11,"o":0,"t":[7,1],"b":0},{"l":7,"f":[0,{"n":"retry","v":[["job",{"r":"2"}],["times","5"],["n","1"]]}],"o":0,"t":[7,2],"b":1},{"l":8,"o":0,"t":[7,2]},{"l":1,"f":[0,{"n":"retry","v":[["job",{"r":"2"}],["times","5"],["n","1"]],"l":9},{"n":"weak","v":[]}],"o":0,"e":"call"},{"l":2,"o":0,"h":{"1":{"t":"list","i":["1","1"]}}},{"l":3,"o":0,"b":1},{"l":4,"o":0,"e":"exc","err":"OSError: no signal"},{"l":9,"f":[0,{"n":"retry","v":[["job",{"r":"2"}],["times","5"],["n","1"]]}],"o":0,"t":[7,2],"e":"exc","err":"OSError: no signal"},{"l":10,"o":0,"t":[7,2],"e":"catch","err":"OSError: no signal"},{"l":11,"o":0,"t":[7,2],"b":0},{"l":7,"f":[0,{"n":"retry","v":[["job",{"r":"2"}],["times","5"],["n","2"]]}],"o":0,"t":[7,3],"b":1},{"l":8,"o":0,"t":[7,3]},{"l":1,"f":[0,{"n":"retry","v":[["job",{"r":"2"}],["times","5"],["n","2"]],"l":9},{"n":"weak","v":[]}],"o":0,"e":"call"},{"l":2,"o":0,"h":{"1":{"t":"list","i":["1","1","1"]}}},{"l":3,"o":0,"b":0},{"l":5,"o":0,"e":"return","rv":"'hello'"},{"l":9,"f":[0,{"n":"retry","v":[["job",{"r":"2"}],["times","5"],["n","2"]]}],"o":0,"t":[7,3],"e":"return","rv":"'hello'"},{"l":13,"f":[{"n":"main","v":[["tries",{"r":"1"}],["weak",{"r":"2"}],["retry",{"r":"3"}],["got","'hello'"]]}],"o":0},{"l":14,"f":[{"n":"main","v":[["tries",{"r":"1"}],["weak",{"r":"2"}],["retry",{"r":"3"}],["got","'hello'"],["dead",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"dead"}}},{"l":16,"o":0},{"l":6,"f":[{"n":"main","v":[["tries",{"r":"1"}],["weak",{"r":"2"}],["retry",{"r":"3"}],["got","'hello'"],["dead",{"r":"4"}]],"l":17},{"n":"retry","v":[["job",{"r":"4"}],["times","2"]]}],"o":0,"e":"call"},{"l":7,"f":[0,{"n":"retry","v":[["job",{"r":"4"}],["times","2"],["n","0"]]}],"o":0,"t":[7,1],"b":1},{"l":8,"o":0,"t":[7,1]},{"l":14,"f":[0,{"n":"retry","v":[["job",{"r":"4"}],["times","2"],["n","0"]],"l":9},{"n":"dead","v":[]}],"o":0,"e":"call"},{"l":15,"o":0,"e":"exc","err":"OSError: dead"},{"l":9,"f":[0,{"n":"retry","v":[["job",{"r":"4"}],["times","2"],["n","0"]]}],"o":0,"t":[7,1],"e":"exc","err":"OSError: dead"},{"l":10,"o":0,"t":[7,1],"e":"catch","err":"OSError: dead"},{"l":11,"o":0,"t":[7,1],"b":0},{"l":7,"f":[0,{"n":"retry","v":[["job",{"r":"4"}],["times","2"],["n","1"]]}],"o":0,"t":[7,2],"b":1},{"l":8,"o":0,"t":[7,2]},{"l":14,"f":[0,{"n":"retry","v":[["job",{"r":"4"}],["times","2"],["n","1"]],"l":9},{"n":"dead","v":[]}],"o":0,"e":"call"},{"l":15,"o":0,"e":"exc","err":"OSError: dead"},{"l":9,"f":[0,{"n":"retry","v":[["job",{"r":"4"}],["times","2"],["n","1"]]}],"o":0,"t":[7,2],"e":"exc","err":"OSError: dead"},{"l":10,"o":0,"t":[7,2],"e":"catch","err":"OSError: dead"},{"l":11,"o":0,"t":[7,2],"b":1},{"l":12,"o":0,"t":[7,2],"e":"exc","err":"OSError: dead"},{"l":17,"f":[{"n":"main","v":[["tries",{"r":"1"}],["weak",{"r":"2"}],["retry",{"r":"3"}],["got","'hello'"],["dead",{"r":"4"}]]}],"o":0,"e":"exc","err":"OSError: dead"},{"l":18,"f":[{"n":"main","v":[["tries",{"r":"1"}],["weak",{"r":"2"}],["retry",{"r":"3"}],["got","'hello'"],["dead",{"r":"4"}],["e",{"r":"5"}]]}],"o":0,"e":"catch","err":"OSError: dead","h":{"5":{"t":"OSError","s":"dead"}}},{"l":19,"f":[{"n":"main","v":[["tries",{"r":"1"}],["weak",{"r":"2"}],["retry",{"r":"3"}],["got","'hello / dead'"],["dead",{"r":"4"}]]}],"o":0}],"out":""}}`);export{s as default,i as traces};
