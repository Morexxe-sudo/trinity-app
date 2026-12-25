import{l as o,t as r,v as t,a as e,x as n,w as l,y as a,z as i}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const v=o("py4-u1-check","Unit 1 Test","Tracebacks, `except`, `else` and `finally`.","P4.1",[r("py4.1-try-except","One of the three texts isn’t a number. What does this print?","8","It adds 3, then 1 for the word it can’t read, then 4. That is 8.","",{v:t(`n = 0
for w in ["3", "some", "4"]:
    try:
        n += int(w)
    except ValueError:
        n += 1
print(n)`,{out:"8"})}),e("py4.1-finally py4.1-climbs","The key isn’t in the dict. What does this print?",["`bag shut no key`",["`no key bag shut`","x"],["`no key`","x"],["`bag shut`, then it crashes","x"]],"`finally` runs while the `KeyError` leaves `find`. Then the `except` outside catches it, because a `KeyError` is a kind of `LookupError`.","",{v:t(`def find(bag):
    try:
        return bag["key"]
    finally:
        print("bag shut", end=" ")
try:
    find({"map": 1})
except LookupError:
    print("no key")`,{out:"bag shut no key"})}),e("py4.1-traceback","This is an error report. Which line of code do you look at first?",["`chat.py`, line 3",["`decoder.py`, line 363","x"],["`chat.py`, line 6","x"],["`__init__.py`, line 352","x"]],"Look for the lowest line that belongs to your own file. The lines below it are in Python’s library.","",{v:t(`  File "chat.py", line 6
  File "chat.py", line 3, in load
  File "…/__init__.py", line 352
  File "…/decoder.py", line 345
  File "…/decoder.py", line 363
JSONDecodeError: Expecting value`,{lang:"text"})}),n("py3.3-nonlocal py3.3-closure","An earlier topic: this function remembers the total. Fill in the gaps.",`def till():
    total = 0
    def ring(price):
        ⟦nonlocal⟧ total
        total += price
        return total
    return ⟦ring⟧
add = till()
print(add(4), add(3))`,["global","ring()"],"`nonlocal` lets the inner function change the outer name. Return `ring` without brackets, because you want the function itself.","",{out:"4 7"}),e("py4.1-except-order","There are three `except` blocks. What does this print?",["`lookup`",["`key`","x"],["`lookup` and `key`","x"],["`anything`","x"]],"A `KeyError` is a kind of `LookupError`, and that block comes first. So Python never gets to `except KeyError`.","",{v:t(`try:
    print({}["bass"])
except LookupError:
    print("lookup")
except KeyError:
    print("key")
except Exception:
    print("anything")`,{out:"lookup"}),sure:!0}),n("py4.1-families py4.1-as-e","One list is too short, and the other key is missing. Catch both errors with one `except`, and print the message.",`van = {"amp": [2, 3]}
for name in ["amp", "mic"]:
    try:
        print(van[name][2])
    except ⟦LookupError⟧ ⟦as⟧ e:
        print("no:", e)`,["KeyError","IndexError","in"],'Index 2 gives an `IndexError`, and `"mic"` gives a `KeyError`. Both are kinds of `LookupError`. `e` holds the message.',"",{out:`no: list index out of range
no: 'mic'`}),l("py4.1-swallowed","The function should skip what it can’t read and add up the rest: 5. But it stops too early. Which line is wrong?",`def total(votes):
    n = 0
    for v in votes:
        try:
            n += int(v)
        except ValueError:
            return n
    return n
print(total(["2", "?", "3"]))`,7,"            continue","`return` ends the whole function at the first bad value, so the ones after it are never added.","",{wrong:"2",out:"5"}),a("py4.1-else py4.1-climbs","The function should say `saved` only if the text is a number. Build it.",`def save(text):
    try:
        n = int(text)
    except ValueError:
        return "not a number"
    else:
        return f"saved {n}"
print(save("12"))`,"First the line that can fail, then the `except`, then the `else` for success.","",{out:"saved 12"}),e("py2.4-costs py2.4-deque","An earlier topic: thousands of orders are added at the back and taken from the front. Which type do you use?",["A `deque`, with `popleft()`",["A list, with `pop(0)`","x"],["A set, with `pop()`","x"],["A tuple, with a slice `[1:]`","x"]],"With `pop(0)`, all the others move one place each time. The slice copies all of them. A set has no first item.","",{sure:!0}),i("py4.1-try-except py4.1-specific",'Write `length(songs, name)`. It returns the minutes from the dict, or `0` if the song isn’t in it. Don’t catch any other error. `length({"Rain": 3}, "Snow")` gives `0`.',`def length(songs, name):
    try:
        return songs[name]
    except KeyError:
        return 0`,"You catch only the `KeyError`, so you still see your other mistakes. `songs.get(name, 0)` is also right, and shorter.","",{tests:{'length({"Rain": 3}, "Rain")':"3",'length({"Rain": 3}, "Snow")':"0",'length({}, "Rain")':"0"},keys:["def ","length","songs","name","return ","try:","except "]})],"check"),f=JSON.parse(`{"15cub2w4j":{"steps":[{"l":0,"f":[{"n":"main","v":[["find",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"find"}}},{"l":5,"o":0},{"l":0,"f":[{"n":"main","v":[["find",{"r":"1"}]],"l":6},{"n":"find","v":[["bag",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"dict","k":[["'map'","1"]]}}},{"l":1,"o":0},{"l":2,"o":0,"e":"exc","err":"KeyError: 'key'"},{"l":6,"f":[{"n":"main","v":[["find",{"r":"1"}]]}],"o":9,"e":"exc","err":"KeyError: 'key'"},{"l":7,"o":9,"e":"catch","err":"KeyError: 'key'"},{"l":8,"o":16}],"out":"bag shut no key\\n"},"16u53ay4k":{"steps":[{"l":0,"f":[{"n":"main","v":[["till",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"till"}}},{"l":0,"f":[{"n":"main","v":[["till",{"r":"1"}]],"l":7},{"n":"till","v":[]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"till","v":[["total","0"]]}],"o":0},{"l":2,"f":[0,{"n":"till","v":[["ring",{"r":"2"}],["total","0"]]}],"o":0,"h":{"2":{"t":"function","s":"ring","k":[["total","0"]]}}},{"l":6,"o":0,"e":"return","rv":{"r":"2"}},{"l":7,"f":[{"n":"main","v":[["till",{"r":"1"}],["add",{"r":"2"}]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["till",{"r":"1"}],["add",{"r":"2"}]],"l":8},{"n":"ring","v":[["price","4"],["total","0"]],"b":["total"]}],"o":0,"e":"call"},{"l":4,"f":[0,{"n":"ring","v":[["price","4"],["total","4"]],"b":["total"]}],"o":0,"h":{"2":{"t":"function","s":"ring","k":[["total","4"]]}}},{"l":5,"o":0,"e":"return","rv":"4"},{"l":2,"f":[0,{"n":"ring","v":[["price","3"],["total","4"]],"b":["total"]}],"o":0,"e":"call"},{"l":4,"f":[0,{"n":"ring","v":[["price","3"],["total","7"]],"b":["total"]}],"o":0,"h":{"2":{"t":"function","s":"ring","k":[["total","7"]]}}},{"l":5,"o":0,"e":"return","rv":"7"},{"l":8,"f":[{"n":"main","v":[["till",{"r":"1"}],["add",{"r":"2"}]]}],"o":4}],"out":"4 7\\n"},"18l9web3v":{"steps":[{"l":0,"f":[{"n":"main","v":[["van",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'amp'",{"r":"2"}]]},"2":{"t":"list","i":["2","3"]}}},{"l":1,"f":[{"n":"main","v":[["van",{"r":"1"}],["name","'amp'"]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":0,"t":[1,1]},{"l":3,"o":0,"t":[1,1],"e":"exc","err":"IndexError: list index out of range"},{"l":4,"f":[{"n":"main","v":[["van",{"r":"1"}],["name","'amp'"],["e",{"r":"3"}]]}],"o":0,"t":[1,1],"e":"catch","err":"IndexError: list index out of range","h":{"3":{"t":"IndexError","s":"list index out of range"}}},{"l":5,"f":[{"n":"main","v":[["van",{"r":"1"}],["name","'amp'"]]}],"o":28,"t":[1,1]},{"l":1,"f":[{"n":"main","v":[["van",{"r":"1"}],["name","'mic'"]]}],"o":28,"t":[1,2],"b":1},{"l":2,"o":28,"t":[1,2]},{"l":3,"o":28,"t":[1,2],"e":"exc","err":"KeyError: 'mic'"},{"l":4,"f":[{"n":"main","v":[["van",{"r":"1"}],["name","'mic'"],["e",{"r":"4"}]]}],"o":28,"t":[1,2],"e":"catch","err":"KeyError: 'mic'","h":{"4":{"t":"KeyError","s":"'mic'"}}},{"l":5,"f":[{"n":"main","v":[["van",{"r":"1"}],["name","'mic'"]]}],"o":38,"t":[1,2]},{"l":1,"o":38,"b":0}],"out":"no: list index out of range\\nno: 'mic'\\n"},"1fykl5n32":{"steps":[{"l":0,"f":[{"n":"main","v":[["n","0"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["n","0"],["w","'3'"]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":0,"t":[1,1]},{"l":3,"f":[{"n":"main","v":[["n","3"],["w","'3'"]]}],"o":0,"t":[1,1]},{"l":1,"f":[{"n":"main","v":[["n","3"],["w","'some'"]]}],"o":0,"t":[1,2],"b":1},{"l":2,"o":0,"t":[1,2]},{"l":3,"o":0,"t":[1,2],"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'some'"},{"l":4,"o":0,"t":[1,2],"e":"catch","err":"ValueError: invalid literal for int() with base 10: 'some'"},{"l":5,"f":[{"n":"main","v":[["n","4"],["w","'some'"]]}],"o":0,"t":[1,2]},{"l":1,"f":[{"n":"main","v":[["n","4"],["w","'4'"]]}],"o":0,"t":[1,3],"b":1},{"l":2,"o":0,"t":[1,3]},{"l":3,"f":[{"n":"main","v":[["n","8"],["w","'4'"]]}],"o":0,"t":[1,3]},{"l":1,"o":0,"b":0},{"l":6,"o":2}],"out":"8\\n"},"1tayi5t3w":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0,"e":"exc","err":"KeyError: 'bass'"},{"l":2,"o":0,"e":"catch","err":"KeyError: 'bass'"},{"l":3,"o":7}],"out":"lookup\\n"},"8asoy24b":{"steps":[{"l":0,"f":[{"n":"main","v":[["save",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"save"}}},{"l":0,"f":[{"n":"main","v":[["save",{"r":"1"}]],"l":7},{"n":"save","v":[["text","'12'"]]}],"o":0,"e":"call"},{"l":1,"o":0},{"l":2,"f":[0,{"n":"save","v":[["text","'12'"],["n","12"]]}],"o":0},{"l":6,"o":0,"e":"return","rv":"'saved 12'"},{"l":7,"f":[{"n":"main","v":[["save",{"r":"1"}]]}],"o":9}],"out":"saved 12\\n"},"kvqxf42q":{"steps":[{"l":0,"f":[{"n":"main","v":[["length",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"length"}}}],"out":""},"of28894v":{"steps":[{"l":0,"f":[{"n":"main","v":[["total",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"total"}}},{"l":0,"f":[{"n":"main","v":[["total",{"r":"1"}]],"l":8},{"n":"total","v":[["votes",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"list","i":["'2'","'?'","'3'"]}}},{"l":1,"f":[0,{"n":"total","v":[["votes",{"r":"2"}],["n","0"]]}],"o":0},{"l":2,"f":[0,{"n":"total","v":[["votes",{"r":"2"}],["n","0"],["v","'2'"]]}],"o":0,"t":[2,1],"b":1},{"l":3,"o":0,"t":[2,1]},{"l":4,"f":[0,{"n":"total","v":[["votes",{"r":"2"}],["n","2"],["v","'2'"]]}],"o":0,"t":[2,1]},{"l":2,"f":[0,{"n":"total","v":[["votes",{"r":"2"}],["n","2"],["v","'?'"]]}],"o":0,"t":[2,2],"b":1},{"l":3,"o":0,"t":[2,2]},{"l":4,"o":0,"t":[2,2],"e":"exc","err":"ValueError: invalid literal for int() with base 10: '?'"},{"l":5,"o":0,"t":[2,2],"e":"catch","err":"ValueError: invalid literal for int() with base 10: '?'"},{"l":6,"o":0,"t":[2,2]},{"l":2,"f":[0,{"n":"total","v":[["votes",{"r":"2"}],["n","2"],["v","'3'"]]}],"o":0,"t":[2,3],"b":1},{"l":3,"o":0,"t":[2,3]},{"l":4,"f":[0,{"n":"total","v":[["votes",{"r":"2"}],["n","5"],["v","'3'"]]}],"o":0,"t":[2,3]},{"l":2,"o":0,"b":0},{"l":7,"o":0,"e":"return","rv":"5"},{"l":8,"f":[{"n":"main","v":[["total",{"r":"1"}]]}],"o":2}],"out":"5\\n"},"z9ruek4v":{"steps":[{"l":0,"f":[{"n":"main","v":[["total",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"total"}}},{"l":0,"f":[{"n":"main","v":[["total",{"r":"1"}]],"l":8},{"n":"total","v":[["votes",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"list","i":["'2'","'?'","'3'"]}}},{"l":1,"f":[0,{"n":"total","v":[["votes",{"r":"2"}],["n","0"]]}],"o":0},{"l":2,"f":[0,{"n":"total","v":[["votes",{"r":"2"}],["n","0"],["v","'2'"]]}],"o":0,"t":[2,1],"b":1},{"l":3,"o":0,"t":[2,1]},{"l":4,"f":[0,{"n":"total","v":[["votes",{"r":"2"}],["n","2"],["v","'2'"]]}],"o":0,"t":[2,1]},{"l":2,"f":[0,{"n":"total","v":[["votes",{"r":"2"}],["n","2"],["v","'?'"]]}],"o":0,"t":[2,2],"b":1},{"l":3,"o":0,"t":[2,2]},{"l":4,"o":0,"t":[2,2],"e":"exc","err":"ValueError: invalid literal for int() with base 10: '?'"},{"l":5,"o":0,"t":[2,2],"e":"catch","err":"ValueError: invalid literal for int() with base 10: '?'"},{"l":6,"o":0,"t":[2,2],"e":"return","rv":"2"},{"l":8,"f":[{"n":"main","v":[["total",{"r":"1"}]]}],"o":2}],"out":"2\\n"}}`);export{v as default,f as traces};
