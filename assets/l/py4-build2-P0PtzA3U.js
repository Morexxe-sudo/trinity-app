import{F as o,G as t}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const e=`from trinity import run_tests
print(run_tests())`,r=`def check(word):
    return []`,s=`def test_length():
    assert "too short" in check("abc")
    assert "too short" not in check("long enough")`,n=`def check(word):
    problems = []
    if len(word) < 8:
        problems.append("too short")
    return problems`,a=`def check(word):
    problems = []
    if len(word) < 8:
        problems.append("too short")
    if not any(c.isdigit() for c in word):
        problems.append("no digit")
    return problems`,w=o("py4-build2","The Password Checker","lock","P4.4",`import pytest

`+r,[t("First the Test",'You write this program test first, with real pytest. `check(word)` will return a list of problems. At the moment, it always returns `[]`. Write `test_length`: for `"abc"`, the list contains `"too short"`, and for `"long enough"` it doesn’t. Your test must be **red** now.',s,"A red test is the right start. Now you know that it can fail, and what your program must do next.","Two `assert` lines: one with `in`, and one with `not in`.",{then:e,tests:{"run_tests()":"'red'",'run_tests(check=lambda w: ["too short"] if len(w) < 8 else [])':"'green'",'run_tests(check=lambda w: ["too short"])':"'red'"},keys:["def","test_length():","assert",'"too short"',"in","not in",'check("abc")','check("long enough")']}),t("Make It Green",'Now change `check`. If the word has fewer than 8 characters, the list contains `"too short"`. Write only as much as the test needs.',n,"Red, then green. You didn’t write a line that no test needs.","Start with an empty list, and append the problem if the word is too short.",{swap:r,then:e,tests:{"run_tests()":"'green'",'check("1234567")':"['too short']",'check("12345678")':"[]"},keys:["problems","[]","if","len(word)","< 8:",'.append("too short")',"return problems"]}),t("The Second Rule",'Two things: write `test_digit`, which checks that `"password"` has the problem `"no digit"` and `"passw0rd"` doesn’t. Then add this rule to `check`, after the first one. All tests must be green.',a+`

`+s+`

def test_digit():
    assert "no digit" in check("password")
    assert "no digit" not in check("passw0rd")`,"The old test still runs, too. So you notice at once if the new rule breaks the old one.","`any(c.isdigit() for c in word)` is `True` if there is at least one digit.",{swap:n+`

`+s,then:e,tests:{"run_tests()":"'green'",'check("abc")':"['too short', 'no digit']",'check("passw0rd")':"[]","run_tests(check=lambda w: [])":"'red'",'run_tests(check=lambda w: ["too short"] if len(w) < 8 else [])':"'red'"},need:[{re:"def test_digit",say:"Write the test `test_digit`, too."}],keys:["def","test_digit():","assert",'"no digit"',"in","not in",'check("password")','check("passw0rd")',"if","any(","c.isdigit()","for c in word","problems.append("]}),t("How Strong Is It?",'Write `strength(word)`: with problems, it is `"weak"`. Without problems, it is `"strong"` from 12 characters on, and `"ok"` below that. Then write **one** test `test_strength` with `@pytest.mark.parametrize`, with at least three cases. Test the limit 12, too.',`def strength(word):
    if check(word):
        return "weak"
    return "strong" if len(word) >= 12 else "ok"

@pytest.mark.parametrize("word, want", [
    ("abc", "weak"), ("passw0rd", "ok"),
    ("passw0rd123", "ok"),
    ("passw0rd1234", "strong")])
def test_strength(word, want):
    assert strength(word) == want`,"Mistakes like to sit at the limits. That is why there is one case with 11 and one with 12 characters.","An empty list counts as false, so `if check(word):` means “if there are problems”.",{then:e,tests:{"run_tests()":"'green'",'[strength(w) for w in ("abc", "passw0rd", "passw0rd1234")]':"['weak', 'ok', 'strong']",'run_tests(strength=lambda w: "weak" if check(w) else "strong" if len(w) > 12 else "ok")':"'red'",'run_tests(strength=lambda w: "ok")':"'red'"},need:[{re:"parametrize",say:"Use `@pytest.mark.parametrize`."}],keys:["def","strength(word):","if","check(word):","return",'"weak"','"strong"','"ok"',"len(word)",">= 12","@pytest.mark.parametrize(",'"word, want"',"[","])","test_strength(word, want):","assert","== want"]}),t("Ask Until It Is Good","Write `ask()`. It asks `Password? ` with `input`. For a weak word, it prints the problems, separated by `, `, and asks again. It returns the first word that isn’t weak.",`def ask():
    while True:
        word = input("Password? ")
        problems = check(word)
        if not problems:
            return word
        print(", ".join(problems))`,"The rules are in `check`, and `ask` only talks to the user. So you can test the rules without typing anything.","A `while True` loop with `return` when there are no problems.",{typed:["abc","password","passw0rd"],tests:{"ask()":"'passw0rd'"},keys:["def","ask():","while","True:","word",'input("Password? ")',"problems","check(word)","if","not problems:","return word","print(",'", ".join(problems)',")"]}),t("Test the Conversation",'Test `ask`, too, without a person. In `test_ask(monkeypatch)`, `input` is replaced by a function that gives `"abc"` first and then `"passw0rd"`. The result of `ask()` must be `"passw0rd"`.',`def test_ask(monkeypatch):
    answers = iter(["abc", "passw0rd"])
    monkeypatch.setattr(
        "builtins.input", lambda q: next(answers))
    assert ask() == "passw0rd"`,"Your program has five functions with tests for all of them. If you change a rule next year, you know in one second whether everything still works.",'`iter([…])` and `next(…)` give one answer after the other. `input` is called `"builtins.input"` here.',{play:`word = ask()
print("That is", strength(word))`,then:e,tests:{"run_tests()":"'green'",'run_tests(ask=lambda: "abc")':"'red'"},need:[{re:"def test_ask\\(\\s*monkeypatch",say:"Write `test_ask(monkeypatch)`."}],keys:["def","test_ask(monkeypatch):","answers",'iter(["abc", "passw0rd"])',"monkeypatch.setattr(",'"builtins.input",',"lambda q: next(answers)",")","assert","ask()",'== "passw0rd"']})]),c=JSON.parse("{}");export{w as default,c as traces};
