import{J as n,K as e,L as i,M as s}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const t={re:"\\byield\\b|\\([^()]*\\bfor\\b",say:"It gives the right values. Now make it a generator, with `yield`."},l=n("py6-u1-code","Iterators and Generators","P6.1",[e("Skip the Title","csv",1,"The first line is a title. Take it out with `next` and store it in `title`. Store the sum of all the other lines in `total`. Use the lines only through the iterator `rows`.",`title = next(rows)
total = sum(int(r) for r in rows)`,"After `next`, the title is gone from the iterator. So the loop starts with the first number.","`next(rows)` takes the first line. What is left in `rows` after that?",{given:'rows = iter(["PRICE", "4", "9", "2"])',tests:{title:"'PRICE'",total:"15"},need:i("rows"),then:"print(title, total)",keys:["title","total","next(","rows","sum(","int(","for","in"]}),e("Only the Even Ones","belt",1,"Write the generator `evens(nums)`. It gives the even numbers, one at a time.",`def evens(nums):
    for n in nums:
        if n % 2 == 0:
            yield n`,"`yield` gives one number and waits. With `return`, the function would end at the first match.","It is a normal loop with an `if`. Which word gives a value and then waits?",{tests:{"list(evens([3, 4, 7, 8]))":"[4, 8]","next(evens([1, 2, 3]))":"2","list(evens([]))":"[]"},need:[t],keys:["def","evens(nums):","for","in","if","% 2","== 0","yield"]}),e("Powers Without End","layers",1,"Write the generator `powers(n)`. It gives 1, n, n·n, n·n·n and so on, **without an end**: for 2 it is 1, 2, 4, 8 …",`def powers(n):
    x = 1
    while True:
        yield x
        x *= n`,"The loop never ends, but it works only when somebody asks. The tests ask for five values.","Use `while True`. What do you do with the value after each `yield`?",{given:"from itertools import islice",tests:{"list(islice(powers(2), 5))":"[1, 2, 4, 8, 16]","list(islice(powers(10), 3))":"[1, 10, 100]"},keys:["def","powers(n):","while","True:","yield","*="]}),s("Empty the Second Time",1,"The program should print the sum and then the biggest number. But `max` stops: the generator is empty.",`squares = (n * n for n in (3, 1, 2))
print(sum(squares))
print(max(squares))`,`squares = [n * n for n in (3, 1, 2)]
print(sum(squares))
print(max(squares))`,"You can go through a generator only once. If you need the values twice, store them in a list.","Which brackets make a list?",{out:`14
9`}),e("Fibonacci","plant",2,"Every number is the sum of the two before it: 0, 1, 1, 2, 3, 5, 8 … Write the generator `fib(limit)`. It gives all these numbers up to and including `limit`.",`def fib(limit):
    a, b = 0, 1
    while a <= limit:
        yield a
        a, b = b, a + b`,"Both names change in one line, so you need no third name. Python works out the right side first.","Keep two numbers, `a` and `b`. What are they in the next turn?",{tests:{"list(fib(10))":"[0, 1, 1, 2, 3, 5, 8]","list(fib(13))":"[0, 1, 1, 2, 3, 5, 8, 13]","list(fib(0))":"[0]"},need:[t],keys:["def","fib(limit):","a, b","= 0, 1","while","<=","yield","b, a + b"]}),e("Words from Many Lines","scroll",2,"Write the generator `words(lines)`. It goes through all the lines and gives every word in small letters, one by one. Empty lines give nothing.",`def words(lines):
    for line in lines:
        yield from line.lower().split()`,"`yield from` gives every item of the list. A second loop with `yield` does the same. It never needs more than one line at a time.","Split each line. How do you give out all the words of a list, one by one?",{tests:{'list(words(["The Van", "", "is Late"]))':"['the', 'van', 'is', 'late']",'next(words(["Hi Lou", 5]))':"'hi'"},need:[t],keys:["def","words(lines):","for","in","yield","from",".lower()",".split()"]}),e("A Deck You Can Loop Over","playing-cards",2,'Write the class `Deck`. `Deck("♠♥", "78")` has the suits and the values. A loop over the deck gives all cards: `♠7`, `♠8`, `♥7`, `♥8`. You must be able to loop **twice**.',`class Deck:
    def __init__(self, suits, values):
        self.suits = suits
        self.values = values

    def __iter__(self):
        for s in self.suits:
            for v in self.values:
                yield s + v`,"Every loop calls `__iter__` and gets a new generator, so the deck itself is never used up.","Which method does a `for` loop call first? With a `yield` in it, every loop gets a new generator.",{then:'d = Deck("♠♥", "78")',tests:{"list(d)":"['♠7', '♠8', '♥7', '♥8']","len(list(d))":"4"},keys:["class","Deck:","def","__init__(","self.suits","self.values","__iter__(self):","for","in","yield"]}),s("Only One Value Comes Out",2,"`evens(6)` should give 0, 2, 4. But you get only 0.",`def evens(end):
    for n in range(0, end, 2):
        return n`,`def evens(end):
    for n in range(0, end, 2):
        yield n`,"`return` ends the function with the first value. `yield` gives one value and waits, and then goes on with the loop.","Which word gives a value and then goes on?",{tests:{"list(evens(6))":"[0, 2, 4]","list(evens(0))":"[]"}}),e("Runs of the Same Letter","zip",3,'Write the generator `runs(text)`. It gives pairs of a letter and how often it comes in a row: `"aaab"` gives `("a", 3)` and `("b", 1)`. This is how some files are made smaller.',`def runs(text):
    last, n = None, 0
    for c in text:
        if c == last:
            n += 1
        else:
            if n:
                yield last, n
            last, n = c, 1
    if n:
        yield last, n`,"When a new letter comes, the old run is finished and you give it out. The last run is finished only after the loop, and that is easy to forget.","Remember the letter and a counter. When is a run finished? And what about the last one?",{tests:{'list(runs("aaab"))':"[('a', 3), ('b', 1)]",'list(runs("aba"))':"[('a', 1), ('b', 1), ('a', 1)]",'list(runs(""))':"[]"},need:[t],keys:["def","runs(text):","last","n","for","in","if","else:","==","+= 1","yield"]}),e("Tree of Folders","folder",3,'A folder is a dict: the keys are names, and the values are folders again, or a number (the size of a file). Write the generator `paths(folder)`. It gives the path of every **file**, like `"photos/cat.jpg"`.',`def paths(folder, start=""):
    for name, x in folder.items():
        if isinstance(x, dict):
            yield from paths(
                x, start + name + "/")
        else:
            yield start + name`,"For a folder, the generator uses itself and passes on everything it gives. The second parameter carries the path so far.","Use recursion. A second parameter with a default can carry the path so far.",{given:`disk = {"a.txt": 3, "photos": {
    "cat.jpg": 90,
    "old": {"dog.jpg": 80}}}`,tests:{"list(paths(disk))":"['a.txt', 'photos/cat.jpg', 'photos/old/dog.jpg']","list(paths({}))":"[]"},need:[t],keys:["def","paths(","folder",'start=""',"for","in",".items()","if","isinstance(","dict","yield","from",'"/"',"else:"]})]),h=JSON.parse(`{"17lmwla62":{"steps":[{"l":0,"f":[{"n":"main","v":[["runs",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"runs"}}}],"out":""},"1dux1ae2l":{"steps":[{"l":0,"f":[{"n":"main","v":[["fib",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"fib"}}}],"out":""},"1ezzjq224":{"steps":[{"l":0,"f":[{"n":"main","v":[["squares",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["9","1","4"]}}},{"l":1,"o":3},{"l":2,"o":5}],"out":"14\\n9\\n"},"1n532uw28":{"steps":[{"l":0,"f":[{"n":"main","v":[["words",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"words"}}}],"out":""},"1tsa1vq32":{"steps":[{"l":0,"f":[{"n":"main","v":[["rows",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list_iterator","s":""}}},{"l":1,"f":[{"n":"main","v":[["rows",{"r":"1"}],["title","'PRICE'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["rows",{"r":"1"}],["title","'PRICE'"],["total","15"]]}],"o":0},{"l":3,"o":9}],"out":"PRICE 15\\n"},"1wvmg8z6r":{"steps":[{"l":0,"f":[{"n":"main","v":[["Deck",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Deck"}}},{"l":1,"f":[{"n":"main","v":[["Deck",{"r":"1"}]],"l":9},{"n":"Deck.__init__","v":[["self",{"r":"2"}],["suits","'♠♥'"],["values","'78'"]]}],"o":0,"e":"call","h":{"2":{"t":"Deck","k":[]}}},{"l":2,"o":0,"h":{"2":{"t":"Deck","k":[["suits","'♠♥'"]]}}},{"l":3,"o":0,"e":"return","h":{"2":{"t":"Deck","k":[["suits","'♠♥'"],["values","'78'"]]}}},{"l":9,"f":[{"n":"main","v":[["Deck",{"r":"1"}],["d",{"r":"2"}]]}],"o":0}],"out":""},"2keznj26":{"steps":[{"l":0,"f":[{"n":"main","v":[["evens",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"evens"}}}],"out":""},"p7yyue81":{"steps":[{"l":0,"f":[{"n":"main","v":[["disk",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'a.txt'","3"],["'photos'",{"r":"2"}]]},"2":{"t":"dict","k":[["'cat.jpg'","90"],["'old'",{"r":"3"}]]},"3":{"t":"dict","k":[["'dog.jpg'","80"]]}}},{"l":3,"f":[{"n":"main","v":[["disk",{"r":"1"}],["paths",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"paths"}}}],"out":""},"r7dqkh2s":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["powers",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"powers"}}}],"out":""},"wah53p1q":{"steps":[{"l":0,"f":[{"n":"main","v":[["evens",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"evens"}}}],"out":""}}`);export{l as default,h as traces};
