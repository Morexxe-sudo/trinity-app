import{J as s,K as e,M as n}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const t=r=>({re:`^([ \\t]+|def .*:).*\\b${r}\\s*\\(`,say:`Try it with recursion this time: \`${r}\` calls itself with something smaller.`}),l=s("py3-u3-code","Scope and the Stack","P3.3",[e("Without Changing the List","books",1,"Write `without_first(books)`. It returns a new list without the first book. The list of the caller must not change.",`def without_first(books):
    return books[1:]`,"A slice is a new list, so the original stays as it is. `books.pop(0)` would change the list of the caller.","`pop` changes the list of the caller. Which short way makes a new list?",{then:`mine = ["Fog", "Tea", "Owl"]
rest = without_first(mine)`,tests:{rest:"['Tea', 'Owl']",mine:"['Fog', 'Tea', 'Owl']","without_first([])":"[]"},keys:["def","books","return","[1:]",".copy()"]}),e("Empty It for Everybody","trash",1,"Write `reset(scores)`. It sets **every** number in the list to 0, in the list of the caller. It returns nothing.",`def reset(scores):
    for i in range(len(scores)):
        scores[i] = 0`,"`scores[i] = 0` changes the list itself. `scores = [0, 0]` would only change the name inside the function. `scores[:] = [0] * len(scores)` also works.","If you write `scores = …`, the caller sees nothing. Change the places in the list, one by one.",{then:`game = [4, 9, 2]
reset(game)`,tests:{game:"[0, 0, 0]"},keys:["def","scores","for","in range(","len(","[i]","= 0"]}),e("Factorial","stack-calls",1,"`fact(4)` is 4 * 3 * 2 * 1, so 24. `fact(0)` is 1. Write `fact(n)` with recursion.",`def fact(n):
    if n == 0:
        return 1
    return n * fact(n - 1)`,"0 is the base case. For every other number: this number times the answer for one less.","For which number do you know the answer immediately? For all the others, use the answer for `n - 1`.",{tests:{"fact(0)":"1","fact(1)":"1","fact(4)":"24","fact(10)":"3628800"},need:[t("fact")],keys:["def","fact(","n","if","== 0","return","- 1","*"]}),n("A Name in Two Places",1,"`add_point()` should make the score one bigger. Python stops with an `UnboundLocalError`. Write a function that gets the score and **returns** the new one. Then use it.",`score = 5
def add_point():
    score += 1
add_point()`,`score = 5
def add_point(score):
    return score + 1
score = add_point(score)`,"If a function changes a name, Python takes it as a local name, and that one had no value yet. `global` would also work, but a function that gets and returns values is easier to test.","Pass the score in, and store what comes back.",{tests:{score:"6","add_point(1)":"2"}}),e("Turn a Word Around","scroll",2,"Write `back(word)` with recursion, without `[::-1]`. The last letter comes first, then the rest of the word turned around.",`def back(word):
    if not word:
        return ""
    return word[-1] + back(word[:-1])`,"The empty text is the base case. Each call takes one letter from the end and gives the shorter word to the next call.","What is the answer for an empty text? Otherwise: the last letter, plus the result for the rest.",{tests:{'back("van")':"'nav'",'back("")':"''",'back("sofa")':"'afos'"},need:[t("back"),{re:"::\\s*-1",not:!0,say:"This time without `[::-1]`."}],keys:["def","back(","word","if","not","return","[-1]","[:-1]","+"]}),e("How Many Files","folder",2,"A folder is a list. In it are file names (texts) and more folders (lists). Write `files(folder)`: it counts all the files on every level.",`def files(folder):
    n = 0
    for x in folder:
        if isinstance(x, list):
            n += files(x)
        else:
            n += 1
    return n`,"A text counts as one. For a list, the function calls itself and adds that result.","`isinstance(x, list)` tells you whether it is a folder. What do you add then?",{tests:{'files(["a", ["b", "c"], "d"])':"4","files([])":"0",'files([[["x"]], []])':"1"},need:[t("files")],keys:["def","files(","for","in","isinstance(","list","if","else:","+=","return"]}),e("Count Every Click","mouse",2,"Write `counter()`. It returns a function that counts its own calls: the first call gives 1, the second 2. Two counters must be separate.",`def counter():
    n = 0
    def click():
        nonlocal n
        n += 1
        return n
    return click`,"`nonlocal n` lets the inner function change the `n` of `counter`. Every call of `counter()` makes its own `n`.","Write a function inside a function. The inner one changes a name of the outer one, so it needs a special word.",{then:`a = counter()
b = counter()`,tests:{"(a(), a(), a())":"(1, 2, 3)","b()":"1"},need:[{re:"\\bglobal\\b",not:!0,say:"With `global`, both counters would share one number. Use `nonlocal`."}],keys:["def","counter(","click(","nonlocal","+= 1","return"]}),e("Price Maker","till",2,"Write `maker(percent)`. It returns a function that lowers a price by this percentage, with `//` for whole numbers. `half = maker(50)`, then `half(80)` gives `40`.",`def maker(percent):
    rest = 100 - percent
    def price(p):
        return p * rest // 100
    return price`,"The inner function remembers `rest`. So one function can make many different ones.","Return the inner function itself, without brackets. It remembers `percent`.",{then:`half = maker(50)
staff = maker(20)`,tests:{"half(80)":"40","staff(50)":"40","maker(0)(9)":"9"},keys:["def","maker(","percent","price(","return","100","//"]}),n("Endless Calls",2,"`steps(n)` should return `n + (n-1) + … + 1`, so `steps(3)` is 6. But it stops with a `RecursionError`.",`def steps(n):
    return n + steps(n - 1)`,`def steps(n):
    if n == 0:
        return 0
    return n + steps(n - 1)`,"A function that calls itself needs a case where it stops. Without it, `n` goes to 0, −1, −2 and so on.","For which `n` do you know the answer without calling the function again?",{tests:{"steps(3)":"6","steps(0)":"0"}}),e("All the Orders","puzzle",3,'Write `orders(word)`. It returns a list with every order of the letters: `orders("abc")` gives 6 words. Use recursion: take each letter as the first one, and put all orders of the rest behind it.',`def orders(word):
    if len(word) < 2:
        return [word]
    out = []
    for i, c in enumerate(word):
        rest = word[:i] + word[i + 1:]
        for o in orders(rest):
            out.append(c + o)
    return out`,"A word with one letter has only one order. For each letter `c`, the function calls itself with the other letters, and puts `c` in front of each result.","Base case: a word with one letter. Otherwise, for each letter: make the word without it, and get all its orders.",{tests:{'sorted(orders("abc"))':"['abc', 'acb', 'bac', 'bca', 'cab', 'cba']",'orders("x")':"['x']",'len(orders("moss"))':"24"},need:[t("orders")],keys:["def","orders(","word","if","len(","for","in","enumerate(","[:i]","[i + 1:]",".append(","return"]}),e("Tower of Boxes","layers",3,'Move a tower of `n` boxes from place `a` to `c`, one box at a time. A big box may never stand on a small one. Write `moves(n, a, b, c)`: it returns the list of steps, like `["A>C"]`.',`def moves(n, a, b, c):
    if n == 0:
        return []
    first = moves(n - 1, a, c, b)
    last = moves(n - 1, b, a, c)
    return first + [f"{a}>{c}"] + last`,"First move the smaller tower out of the way to `b`. Then move the biggest box. Then move the smaller tower onto it. For 3 boxes, that is 7 steps.","To move the biggest box, the others must stand at `b` first. That is the same problem with one box less.",{tests:{'moves(1, "A", "B", "C")':"['A>C']",'moves(2, "A", "B", "C")':"['A>B', 'A>C', 'B>C']",'len(moves(5, "A", "B", "C"))':"31"},need:[t("moves")],keys:["def","moves(","n - 1","a","b","c","if","== 0","return","[]",'f"',"+"]}),n("The Counter Stays at 1",3,"Every call of `ring()` should give the next number: 1, 2, 3. But Python stops with an `UnboundLocalError`.",`def bell():
    n = 0
    def ring():
        n += 1
        return n
    return ring`,`def bell():
    n = 0
    def ring():
        nonlocal n
        n += 1
        return n
    return ring`,"A function can read names of the function around it. To change them, it needs `nonlocal`.","`global` is for names of the whole file. Which word is for the function around it?",{then:`ring = bell()
got = [ring(), ring(), ring()]`,tests:{got:"[1, 2, 3]","bell()()":"1"}}),e("A Tree That Draws Itself","turtle",3,"Write `tree(t, size)`. If `size` is under 10, do nothing. Otherwise: draw a branch (`t.forward(size)`), turn left by 30 degrees, draw a smaller tree with `size * 0.7`, turn right by 60, draw the same smaller tree again, turn left by 30, and go back with `t.backward(size)`.",`def tree(t, size):
    if size < 10:
        return
    t.forward(size)
    t.left(30)
    tree(t, size * 0.7)
    t.right(60)
    tree(t, size * 0.7)
    t.left(30)
    t.backward(size)`,"Each branch carries two smaller trees. It works because every tree brings the pen back to where it was: only then the next one begins at the right place.","First the test for the end. Then follow the text line by line: `tree` calls itself two times.",{given:"import turtle",then:`pen = turtle.Turtle()
pen.left(90)
tree(pen, 60)
from trinity import lines`,tests:{"lines()":"126","pen.pos()":"(0.00,0.00)","pen.heading()":"90.0"},keys:["def","tree(t, size):","if size < 10:","return","t.forward(size)","t.left(30)","t.right(60)","tree(t, size * 0.7)","t.backward(size)"]})]),c=JSON.parse(`{"14gj41z":{"steps":[{"l":0,"f":[{"n":"main","v":[["fact",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"fact"}}}],"out":""},"15xxmzb45":{"steps":[{"l":0,"f":[{"n":"main","v":[["bell",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"bell"}}},{"l":0,"f":[{"n":"main","v":[["bell",{"r":"1"}]],"l":7},{"n":"bell","v":[]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"bell","v":[["n","0"]]}],"o":0},{"l":2,"f":[0,{"n":"bell","v":[["ring",{"r":"2"}],["n","0"]]}],"o":0,"h":{"2":{"t":"function","s":"ring","k":[["n","0"]]}}},{"l":6,"o":0,"e":"return","rv":{"r":"2"}},{"l":7,"f":[{"n":"main","v":[["bell",{"r":"1"}],["ring",{"r":"2"}]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["bell",{"r":"1"}],["ring",{"r":"2"}]],"l":8},{"n":"ring","v":[["n","0"]],"b":["n"]}],"o":0,"e":"call"},{"l":4,"f":[0,{"n":"ring","v":[["n","1"]],"b":["n"]}],"o":0,"h":{"2":{"t":"function","s":"ring","k":[["n","1"]]}}},{"l":5,"o":0,"e":"return","rv":"1"},{"l":2,"o":0,"e":"call"},{"l":4,"f":[0,{"n":"ring","v":[["n","2"]],"b":["n"]}],"o":0,"h":{"2":{"t":"function","s":"ring","k":[["n","2"]]}}},{"l":5,"o":0,"e":"return","rv":"2"},{"l":2,"o":0,"e":"call"},{"l":4,"f":[0,{"n":"ring","v":[["n","3"]],"b":["n"]}],"o":0,"h":{"2":{"t":"function","s":"ring","k":[["n","3"]]}}},{"l":5,"o":0,"e":"return","rv":"3"},{"l":8,"f":[{"n":"main","v":[["bell",{"r":"1"}],["ring",{"r":"2"}],["got",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":["1","2","3"]}}}],"out":""},"18sobi866":{"steps":[{"l":0,"f":[{"n":"main","v":[["orders",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"orders"}}}],"out":""},"1gu4p1y49":{"steps":[{"l":0,"f":[{"n":"main","v":[["files",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"files"}}}],"out":""},"1r28j0w21":{"steps":[{"l":0,"f":[{"n":"main","v":[["steps",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"steps"}}}],"out":""},"1s5eqy541":{"steps":[{"l":0,"f":[{"n":"main","v":[["maker",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"maker"}}},{"l":0,"f":[{"n":"main","v":[["maker",{"r":"1"}]],"l":5},{"n":"maker","v":[["percent","50"]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"maker","v":[["percent","50"],["rest","50"]]}],"o":0},{"l":2,"f":[0,{"n":"maker","v":[["percent","50"],["price",{"r":"2"}],["rest","50"]]}],"o":0,"h":{"2":{"t":"function","s":"price","k":[["rest","50"]]}}},{"l":4,"o":0,"e":"return","rv":{"r":"2"}},{"l":5,"f":[{"n":"main","v":[["maker",{"r":"1"}],["half",{"r":"2"}]]}],"o":0},{"l":0,"f":[{"n":"main","v":[["maker",{"r":"1"}],["half",{"r":"2"}]],"l":6},{"n":"maker","v":[["percent","20"]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"maker","v":[["percent","20"],["rest","80"]]}],"o":0},{"l":2,"f":[0,{"n":"maker","v":[["percent","20"],["price",{"r":"3"}],["rest","80"]]}],"o":0,"h":{"3":{"t":"function","s":"price","k":[["rest","80"]]}}},{"l":4,"o":0,"e":"return","rv":{"r":"3"}},{"l":6,"f":[{"n":"main","v":[["maker",{"r":"1"}],["half",{"r":"2"}],["staff",{"r":"3"}]]}],"o":0}],"out":""},"3c8gtl2u":{"steps":[{"l":0,"f":[{"n":"main","v":[["without_first",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"without_first"}}},{"l":2,"f":[{"n":"main","v":[["without_first",{"r":"1"}],["mine",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["'Fog'","'Tea'","'Owl'"]}}},{"l":0,"f":[{"n":"main","v":[["without_first",{"r":"1"}],["mine",{"r":"2"}]],"l":3},{"n":"without_first","v":[["books",{"r":"2"}]]}],"o":0,"e":"call"},{"l":1,"o":0,"e":"return","rv":{"r":"3"},"h":{"3":{"t":"list","i":["'Tea'","'Owl'"]}}},{"l":3,"f":[{"n":"main","v":[["without_first",{"r":"1"}],["mine",{"r":"2"}],["rest",{"r":"3"}]]}],"o":0}],"out":""},"6k02q4h":{"steps":[{"l":0,"f":[{"n":"main","v":[["moves",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"moves"}}}],"out":""},"hutkhe2u":{"steps":[{"l":0,"f":[{"n":"main","v":[["reset",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"reset"}}},{"l":3,"f":[{"n":"main","v":[["reset",{"r":"1"}],["game",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["4","9","2"]}}},{"l":0,"f":[{"n":"main","v":[["reset",{"r":"1"}],["game",{"r":"2"}]],"l":4},{"n":"reset","v":[["scores",{"r":"2"}]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"reset","v":[["scores",{"r":"2"}],["i","0"]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":0,"t":[1,1],"h":{"2":{"t":"list","i":["0","9","2"]}}},{"l":1,"f":[0,{"n":"reset","v":[["scores",{"r":"2"}],["i","1"]]}],"o":0,"t":[1,2],"b":1},{"l":2,"o":0,"t":[1,2],"h":{"2":{"t":"list","i":["0","0","2"]}}},{"l":1,"f":[0,{"n":"reset","v":[["scores",{"r":"2"}],["i","2"]]}],"o":0,"t":[1,3],"b":1},{"l":2,"o":0,"t":[1,3],"h":{"2":{"t":"list","i":["0","0","0"]}}},{"l":1,"o":0,"e":"return","b":0},{"l":4,"f":[{"n":"main","v":[["reset",{"r":"1"}],["game",{"r":"2"}]]}],"o":0}],"out":""},"ivnjfe3t":{"steps":[{"l":0,"f":[{"n":"main","v":[["counter",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"counter"}}},{"l":0,"f":[{"n":"main","v":[["counter",{"r":"1"}]],"l":7},{"n":"counter","v":[]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"counter","v":[["n","0"]]}],"o":0},{"l":2,"f":[0,{"n":"counter","v":[["click",{"r":"2"}],["n","0"]]}],"o":0,"h":{"2":{"t":"function","s":"click","k":[["n","0"]]}}},{"l":6,"o":0,"e":"return","rv":{"r":"2"}},{"l":7,"f":[{"n":"main","v":[["counter",{"r":"1"}],["a",{"r":"2"}]]}],"o":0},{"l":0,"f":[{"n":"main","v":[["counter",{"r":"1"}],["a",{"r":"2"}]],"l":8},{"n":"counter","v":[]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"counter","v":[["n","0"]]}],"o":0},{"l":2,"f":[0,{"n":"counter","v":[["click",{"r":"3"}],["n","0"]]}],"o":0,"h":{"3":{"t":"function","s":"click","k":[["n","0"]]}}},{"l":6,"o":0,"e":"return","rv":{"r":"3"}},{"l":8,"f":[{"n":"main","v":[["counter",{"r":"1"}],["a",{"r":"2"}],["b",{"r":"3"}]]}],"o":0}],"out":""},"ix0dcz2g":{"steps":[{"l":0,"f":[{"n":"main","v":[["back",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"back"}}}],"out":""},"ol32m725":{"steps":[{"l":0,"f":[{"n":"main","v":[["score","5"]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["score","5"],["add_point",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"add_point"}}},{"l":1,"f":[{"n":"main","v":[["score","5"],["add_point",{"r":"1"}]],"l":3},{"n":"add_point","v":[["score","5"]]}],"o":0,"e":"call"},{"l":2,"o":0,"e":"return","rv":"6"},{"l":3,"f":[{"n":"main","v":[["score","6"],["add_point",{"r":"1"}]]}],"o":0}],"out":""}}`);export{l as default,c as traces};
