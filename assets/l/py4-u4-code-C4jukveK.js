import{J as n,K as e,M as s}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const t=`def says(test, f):
    try:
        test(f)
        return "passed"
    except Exception:
        return "failed"`,i=n("py4-u4-code","Testing","P4.4",[e("Your First Test","target",1,"Write `test(double)`. With `assert`, it checks that the function `double` doubles a number. It must fail for `x + 2` and for `x * x`. Choose the numbers for your test carefully.",`def test(double):
    assert double(5) == 10
    assert double(0) == 0`,"With 2, all three functions give 4, so the test wouldn’t notice anything. 5 shows the difference.","For 2, all three give the same answer: 2 * 2, 2 + 2 and 2 * 2. Take another number.",{given:t,tests:{"says(test, lambda x: x * 2)":"'passed'","says(test, lambda x: x + 2)":"'failed'","says(test, lambda x: x * x)":"'failed'"},keys:["def","test(double):","assert","double(","=="]}),e("Test the Limit","weather",1,"It is a storm **from** 30 on, so 30 is included. Write `test(storm)`. It must fail for a function with `wind > 30`, and also for one with `wind >= 29`.",`def test(storm):
    assert storm(30)
    assert not storm(29)`,"Bugs like to hide at the limit. You need two values: the last one that is no storm, and the first one that is.","Which two numbers are directly at the limit, one on each side?",{given:t,tests:{"says(test, lambda w: w >= 30)":"'passed'","says(test, lambda w: w > 30)":"'failed'","says(test, lambda w: w >= 29)":"'failed'"},keys:["def","test(storm):","assert","not","storm("]}),e("Your First Real pytest","testtube",1,"This program runs your tests with **real** pytest. Write `test_child`: `price(5)` is 0. And write `test_adult`: `price(40)` is 4. Then we put wrong functions in place of `price`, and your tests must notice it.",`def test_child():
    assert price(5) == 0

def test_adult():
    assert price(40) == 4`,"pytest finds every function whose name starts with `test_`. You don’t have to call them yourself.","Two functions without arguments. In each one stands one `assert`.",{given:`def price(age):
    return 0 if age < 6 else 4`,then:`from trinity import run_tests
print(run_tests())`,tests:{"run_tests()":"'green'","run_tests(price=lambda age: 0)":"'red'","run_tests(price=lambda age: 4)":"'red'"},keys:["def","test_child():","test_adult():","assert","price(5)","price(40)","==","0","4"]}),s("A Test That Can’t Fail",1,"This test is green, although `double` is wrong. Repair the **test**, so that it is red for the wrong function and green for the right one.",`def test_double():
    double(4) == 8`,`def test_double():
    assert double(4) == 8`,"Without `assert`, Python calculates `False` and throws it away. A test must be able to fail.","Which word turns a comparison into a test?",{given:`def double(n):
    return n + 2`,then:`def says(f):
    try: f()
    except AssertionError:
        return "red"
    return "green"
one = says(test_double)
double = lambda n: n * 2
two = says(test_double)`,tests:{"one, two":"('red', 'green')"}}),e("Forgotten Cases","scroll",2,'`longest(words)` returns the longest word, or `""` for an empty list. If two are equally long, it returns the first. Write `test(longest)`, so that it finds three broken versions: one crashes for an empty list, one returns the last of two equal ones, and one takes the last word of the alphabet.',`def test(longest):
    assert longest(["a", "bc"]) == "bc"
    assert longest([]) == ""
    assert longest(["ab", "cd"]) == "ab"`,"One line for the normal case, one for the empty list, and one for equal lengths.","Three rules stand in the text. Write one `assert` for each of them.",{given:t+`
def right(ws):
    return max(ws, key=len,
               default="")`,tests:{"says(test, right)":"'passed'","says(test, lambda ws: max(ws, key=len))":"'failed'","says(test, lambda ws: right(ws[::-1]))":"'failed'",'says(test, lambda ws: max(ws, default=""))':"'failed'"},keys:["def","test(longest):","assert","longest([","])","==",'""']}),e("Hands Off My List","books",2,"`tidy(xs)` returns a sorted list. It must **not** change the list it gets. Write `test(tidy)`, which checks both.",`def test(tidy):
    mine = [3, 1, 2]
    assert tidy(mine) == [1, 2, 3]
    assert mine == [3, 1, 2]`,"The second `assert` looks at your own list after the call. Many people forget this check.","Keep the list in a name. After the call, check the result **and** your list.",{given:t+`
def rude(xs):
    xs.sort()
    return xs`,tests:{"says(test, sorted)":"'passed'","says(test, rude)":"'failed'","says(test, list)":"'failed'"},keys:["def","test(tidy):","mine","=","assert","tidy(mine)","=="]}),e("It Should Crash","warning",2,"`hay(sheep)` must raise a `ValueError` for a negative number. Write `test(hay)`: it fails if there is **no** error. Without pytest, you need `try` and `else`.",`def test(hay):
    try:
        hay(-1)
    except ValueError:
        pass
    else:
        assert False`,"If the error comes, everything is fine: `pass`. The `else` runs only without an error, and then the test must fail.","In which block do you land if there was no error? There the test must fail, for example with `assert False`.",{given:t+`
def good(n):
    if n < 0:
        raise ValueError(n)
    return n * 2`,tests:{"says(test, good)":"'passed'","says(test, lambda n: n * 2)":"'failed'","says(test, lambda n: abs(n) * 2)":"'failed'"},keys:["def","test(hay):","try:","hay(-1)","except","ValueError:","pass","else:","assert","False"]}),e("Loaded Dice","dice",2,"For a test, you want dice that give the numbers **you** choose. Write `fake(*numbers)`. It returns a function that gives these numbers one after the other.",`def fake(*numbers):
    left = list(numbers)
    def roll():
        return left.pop(0)
    return roll`,"The inner function remembers the list and takes the first number each time. `iter(numbers)` with `next` also works.","Return a function. It remembers a list, and takes the first number out of it at every call.",{then:`def turn(roll):
    a, b = roll(), roll()
    return "6-6" if a == b else a + b`,tests:{"turn(fake(6, 6))":"'6-6'","turn(fake(6, 5))":"11","fake(4)()":"4"},keys:["def","*numbers","list(","return",".pop(0)"]}),e("One Test, Many Cases","table",2,"Write **one** test function with `@pytest.mark.parametrize` for `fee(days)`. Up to 14 days are free, then each day costs 1. Test at least 14, 15 and 0 days.",`@pytest.mark.parametrize("days, want", [
    (0, 0), (14, 0), (15, 1), (20, 6)])
def test_fee(days, want):
    assert fee(days) == want`,"pytest runs the function once for each pair and reports each case separately. For a new case, you add only one pair.",'The first argument is a text with the names: `"days, want"`. The second one is a list of pairs.',{given:`import pytest

def fee(days):
    return max(0, days - 14)`,then:`from trinity import run_tests
print(run_tests())`,tests:{"run_tests()":"'green'","run_tests(fee=lambda d: max(0, d - 13))":"'red'","run_tests(fee=lambda d: d - 14)":"'red'","run_tests(fee=lambda d: 0)":"'red'"},need:[{re:"parametrize",say:"Use `@pytest.mark.parametrize`."}],keys:["@pytest.mark.parametrize(",'"days, want"',"[","(14, 0)",",","(15, 1)","(0, 0)","])","def","test_fee(days, want):","assert","fee(days)","== want"]}),e("A Fresh Cart Every Time","bag",2,'Both tests use `cart`, but nobody has written it yet. Write the pytest **fixture** `cart`. It returns a new list with only `"tea"` in it, for each test.',`@pytest.fixture
def cart():
    return ["tea"]`,"pytest sees the parameter name `cart`, looks for a fixture with this name and calls it before each test. So no test sees the changes of another one.","A function with the name `cart`, and one line above it.",{given:"import pytest",then:`def test_add(cart):
    cart.append("pen")
    assert len(cart) == 2
def test_new(cart):
    assert cart == ["tea"]
from trinity import run_tests
print(run_tests())`,tests:{"run_tests()":"'green'"},need:[{re:"@pytest\\.fixture",say:"The function needs `@pytest.fixture` above it."}],keys:["@pytest.fixture","def","cart():","return",'["tea"]']}),e("It Must Refuse","shield",2,'Write `test_refuse` with `pytest.raises`. It checks that `read("x")` raises a `ValueError`, and that the message contains `not a number`.',`def test_refuse():
    with pytest.raises(
            ValueError, match="not a number"):
        read("x")`,"The test is green only if the right error comes with the right message. `match` looks for the text in the message.",'`with pytest.raises(ValueError, match="…"):` and below it the call.',{given:`import pytest

def read(text):
    if not text.isdigit():
        raise ValueError("not a number")
    return int(text)`,then:`def other(text):
    raise ValueError("oops")
from trinity import run_tests
print(run_tests())`,tests:{"run_tests()":"'green'","run_tests(read=lambda t: 0)":"'red'","run_tests(read=other)":"'red'"},need:[{re:"pytest\\.raises",say:"Use `pytest.raises`."}],keys:["def","test_refuse():","with","pytest.raises(","ValueError,",'match="not a number"',"):",'read("x")']}),s("Tests That Depend on Each Other",2,"Both tests should be green in every order. But they share one list, so the second one is red.",`box = []

def test_add():
    box.append("tea")
    assert box == ["tea"]

def test_two():
    box.append("pen")
    box.append("hat")
    assert len(box) == 2`,`def test_add():
    box = []
    box.append("tea")
    assert box == ["tea"]

def test_two():
    box = []
    box.append("pen")
    box.append("hat")
    assert len(box) == 2`,"Every test needs its own fresh data. In pytest, a fixture does this for you.","Where must the empty list be created, so that each test gets a new one?",{then:`def says(*tests):
    try:
        for t in tests: t()
    except AssertionError:
        return "red"
    return "green"`,tests:{"says(test_add, test_two)":"'green'","says(test_two, test_add, test_two)":"'green'"},need:[{re:"assert[^]*assert",say:"Keep both `assert` lines."}]}),e("Table of Cases","table",3,"Write `run(f, cases)`. `cases` is a list of pairs: an input, and the right answer. Return a list of all the inputs where `f` gives a wrong answer **or crashes**.",`def run(f, cases):
    bad = []
    for x, answer in cases:
        try:
            ok = f(x) == answer
        except Exception:
            ok = False
        if not ok:
            bad.append(x)
    return bad`,"You wrote a small version of `parametrize`: every case is tested, even after a crash.","Put the call into a `try`. A crash counts as a wrong answer.",{tests:{'run(len, [("ab", 2), ("", 1)])':"['']",'run(int, [("4", 4), ("x", 0), ("7", 7)])':"['x']","run(abs, [(-3, 3)])":"[]"},keys:["def","bad","for","in","try:","except","Exception:","if","not","==",".append(","return"]}),e("Make Them Pass","browser",3,"The tests are already written. Now write `slug(title)`, which makes the end of a web address: small letters, words joined with `-`, and no signs like `!` or `?`.",`def slug(title):
    words = []
    for w in title.lower().split():
        w = w.strip("!?.,:")
        if w:
            words.append(w)
    return "-".join(words)`,'You worked test by test. The case `"Why?!  Me"` shows why it is good to have the difficult cases first.',"Work step by step: small letters, split into words, clean every word, join them with `-`.",{tests:{'slug("Hello World")':"'hello-world'",'slug("Why?!  Me")':"'why-me'",'slug("Fog, Tea, Owls")':"'fog-tea-owls'",'slug("? !")':"''"},keys:["def","for","in",".lower()",".split()",".strip(","if",".append(",'"-".join(',"return"]}),e("What Did It Print?","monitor",3,"`hello(name)` prints a text and returns nothing. Write `test_hello` with the pytest fixture `capsys`: `capsys.readouterr().out` is everything that was printed. For `Mia`, it must be `Hello, Mia!` and a line break.",`def test_hello(capsys):
    hello("Mia")
    out = capsys.readouterr().out
    assert out == "Hello, Mia!\\n"`,"`capsys` is a fixture that pytest brings with it. You get it because your test has a parameter with this name.","First call the function. Then read what was printed, and compare.",{given:`def hello(name):
    print(f"Hello, {name}!")`,then:`from trinity import run_tests
print(run_tests())`,tests:{"run_tests()":"'green'",'run_tests(hello=lambda n: print("Hello!"))':"'red'","run_tests(hello=lambda n: None)":"'red'"},need:[{re:"capsys",say:"Use the fixture `capsys`."}],keys:["def","test_hello(capsys):",'hello("Mia")',"out","capsys.readouterr().out","assert","==",'"Hello, Mia!\\n"']}),e("Always a Six","dice",3,'`play()` throws a dice with `random.randint`. Write `test_win` with the fixture `monkeypatch`. It replaces `random.randint`, so that it always gives 6, and checks that `play()` returns `"You win"`.',`def test_win(monkeypatch):
    monkeypatch.setattr(
        random, "randint", lambda a, b: 6)
    assert play() == "You win"`,"After the test, `monkeypatch` puts the real `randint` back. So the next test gets real dice again.",'`monkeypatch.setattr(random, "randint", …)`. The new function gets two arguments and returns 6.',{given:`import random

def play():
    n = random.randint(1, 6)
    return "You win" if n == 6 else f"Only {n}"`,then:`from trinity import run_tests
print(run_tests())`,tests:{"run_tests()":"'green'",'run_tests(play=lambda: "Only 6")':"'red'","random.randint(1, 1)":"1"},need:[{re:"monkeypatch\\.setattr",say:"Use `monkeypatch.setattr`."}],keys:["def","test_win(monkeypatch):","monkeypatch.setattr(","random,",'"randint",',"lambda a, b: 6",")","assert","play()",'== "You win"']})]),l=JSON.parse(`{"1389j218o":{"steps":[{"l":0,"f":[{"n":"main","v":[["says",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"says"}}},{"l":6,"f":[{"n":"main","v":[["says",{"r":"1"}],["right",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"right"}}},{"l":9,"f":[{"n":"main","v":[["says",{"r":"1"}],["right",{"r":"2"}],["test",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"test"}}}],"out":""},"15d19q453":{"steps":[{"l":0,"f":[{"n":"main","v":[["fake",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"fake"}}},{"l":5,"f":[{"n":"main","v":[["fake",{"r":"1"}],["turn",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"turn"}}}],"out":""},"1i581xt89":{"steps":[{"l":0,"f":[{"n":"main","v":[["test_add",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"test_add"}}},{"l":5,"f":[{"n":"main","v":[["test_add",{"r":"1"}],["test_two",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"test_two"}}},{"l":10,"f":[{"n":"main","v":[["test_add",{"r":"1"}],["test_two",{"r":"2"}],["says",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"says"}}}],"out":""},"1m7bb044l":{"steps":[{"l":0,"f":[{"n":"main","v":[["slug",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"slug"}}}],"out":""},"1stn5gp74":{"steps":[{"l":0,"f":[{"n":"main","v":[["says",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"says"}}},{"l":6,"f":[{"n":"main","v":[["says",{"r":"1"}],["rude",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"rude"}}},{"l":9,"f":[{"n":"main","v":[["says",{"r":"1"}],["rude",{"r":"2"}],["test",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"test"}}}],"out":""},"39w8ol6q":{"steps":[{"l":0,"f":[{"n":"main","v":[["double",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"double"}}},{"l":2,"f":[{"n":"main","v":[["double",{"r":"1"}],["test_double",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"test_double"}}},{"l":4,"f":[{"n":"main","v":[["double",{"r":"1"}],["test_double",{"r":"2"}],["says",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"says"}}},{"l":4,"f":[{"n":"main","v":[["double",{"r":"1"}],["test_double",{"r":"2"}],["says",{"r":"3"}]],"l":9},{"n":"says","v":[["f",{"r":"2"}]]}],"o":0,"e":"call"},{"l":2,"f":[0,{"n":"says","v":[["f",{"r":"2"}]],"l":5},{"n":"test_double","v":[]}],"o":0,"e":"call"},{"l":0,"f":[0,0,{"n":"test_double","v":[],"l":3},{"n":"double","v":[["n","4"]]}],"o":0,"e":"call"},{"l":1,"o":0,"e":"return","rv":"6"},{"l":3,"f":[0,0,{"n":"test_double","v":[]}],"o":0,"e":"exc","err":"AssertionError"},{"l":5,"f":[0,{"n":"says","v":[["f",{"r":"2"}]]}],"o":0,"e":"exc","err":"AssertionError"},{"l":6,"o":0,"e":"catch","err":"AssertionError"},{"l":7,"o":0,"e":"return","rv":"'red'"},{"l":9,"f":[{"n":"main","v":[["double",{"r":"1"}],["test_double",{"r":"2"}],["says",{"r":"3"}],["one","'red'"]]}],"o":0},{"l":10,"f":[{"n":"main","v":[["double",{"r":"4"}],["test_double",{"r":"2"}],["says",{"r":"3"}],["one","'red'"]]}],"o":0,"h":{"4":{"t":"function","s":"lambda"}}},{"l":4,"f":[{"n":"main","v":[["double",{"r":"4"}],["test_double",{"r":"2"}],["says",{"r":"3"}],["one","'red'"]],"l":11},{"n":"says","v":[["f",{"r":"2"}]]}],"o":0,"e":"call"},{"l":2,"f":[0,{"n":"says","v":[["f",{"r":"2"}]],"l":5},{"n":"test_double","v":[]}],"o":0,"e":"call"},{"l":10,"f":[0,0,{"n":"test_double","v":[],"l":3},{"n":"double","v":[["n","4"]]}],"o":0,"e":"call"},{"l":10,"o":0,"e":"return","rv":"8"},{"l":3,"f":[0,0,{"n":"test_double","v":[]}],"o":0,"e":"return"},{"l":5,"f":[0,{"n":"says","v":[["f",{"r":"2"}]]}],"o":0},{"l":8,"o":0,"e":"return","rv":"'green'"},{"l":11,"f":[{"n":"main","v":[["double",{"r":"4"}],["test_double",{"r":"2"}],["says",{"r":"3"}],["one","'red'"],["two","'green'"]]}],"o":0}],"out":""},"64jyko4w":{"steps":[{"l":0,"f":[{"n":"main","v":[["says",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"says"}}},{"l":6,"f":[{"n":"main","v":[["says",{"r":"1"}],["test",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"test"}}}],"out":""},"g1yhi45x":{"steps":[{"l":0,"f":[{"n":"main","v":[["run",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"run"}}}],"out":""},"h2785f54":{"steps":[{"l":0,"f":[{"n":"main","v":[["says",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"says"}}},{"l":6,"f":[{"n":"main","v":[["says",{"r":"1"}],["test",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"test"}}}],"out":""},"jxxii584":{"steps":[{"l":0,"f":[{"n":"main","v":[["says",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"says"}}},{"l":6,"f":[{"n":"main","v":[["says",{"r":"1"}],["good",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"good"}}},{"l":10,"f":[{"n":"main","v":[["says",{"r":"1"}],["good",{"r":"2"}],["test",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"test"}}}],"out":""}}`);export{i as default,l as traces};
