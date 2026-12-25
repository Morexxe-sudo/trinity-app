import{l as a,a as t,v as e,c as r,B as n,x as s,w as o,z as l,d as i}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const d=a("py8-u1-l3-richer","More Exact Types","Literal, TypedDict, Callable and Iterable.","P8.1",[t("",'The program has a test mode, `"dry"`, which moves no files. But here is a typing mistake in the call. What does it do?',["It moves the files",["It only prints what it would do",'It would do that for `"dry"`. But this text is `"dri"`.'],["It gives an error","Nobody told Python which words are allowed."]],'Everything that isn’t `"dry"` moves the files. The hint `mode: str` doesn’t help, because `"dri"` is also a text.','Is `"dri"` equal to `"dry"`?',{v:e(`def clean(mode: str) -> str:
    if mode == "dry":
        return "only talking"
    return "files moved!"

print(clean("dri"))`,{out:"files moved!"})}),r("py8.1-literal",'Now the hint is `mode: Literal["dry", "real"]`. So only these two texts are allowed. With a ==Literal==, the type checker finds the typing mistake.',e(`$ uv run mypy butler.py
butler.py:9: error: Argument 1 to
"clean" has incompatible type
"Literal['dri']"; expected
"Literal['dry', 'real']"
[arg-type]
    print(clean("dri"))
                ^~~~~`,{lang:"text"}),"Only the two listed values are allowed."),n("py8.1-literal",'The function is `clean(mode: Literal["dry", "real"])`. Does the type checker accept this call?',["Accepted","Refused"],[['clean("dry")',0],['clean("dri")',1,"This isn’t one of the two words."],['clean("real")',0],['clean("Dry")',1,'Capital letters matter: `"Dry"` isn’t `"dry"`.'],["clean(input())",1,"The user can type anything, so this is just a `str`."],['clean("")',1]],"Only the listed words are accepted."),s("py8.1-typeddict",'This rule is a dict with two fixed keys: `{"ends": ".pdf", "to": "papers"}`. A ==TypedDict== says which keys such a dict must have. Complete it.',`
from typing import TypedDict

class Rule(⟦TypedDict⟧):
    ends: str
    ⟦to⟧: str
r: Rule = {"ends": ".pdf",
           "to": "papers"}
print(*Rule.__annotations__)
print(type(r).__name__)`,["Literal","papers"],'Now the type checker finds a mistake like `r["too"]`. But when the program runs, it is a normal dict, as you see in the last line.',"One gap is the type of the class. The other is a key of the dict.",{out:`ends to
dict`}),t("py8.1-alias","The hint `dict[str, list[str]]` is used in seven functions. Now there is this first line. What does it do?",["It gives a long hint a short name",["It makes a new class","You can’t make objects with it. The value is still a dict."],["It makes an empty dict","This line doesn’t store any data. It only names a type."]],"This is called a ==type alias==. Wherever you write `Rules`, the type checker uses the long hint.","Is there a value on the right side, or a type?",{v:e(`type Rules = dict[str, list[str]]

def load(path: str) -> Rules:
    return {"papers": [".pdf"]}

print(load("rules.json"))`,{out:"{'papers': ['.pdf']}"})}),n("py8.1-callable","`pick` has a parameter `keep` with the hint `Callable[[str], bool]`: a function that gets a text and returns True or False. Does this function fit?",["Fits","Does not fit"],[["str.isupper",0],['lambda n: n.endswith(".pdf")',0],["len",1,"It returns a number, not True or False."],["lambda n: n.upper()",1,"It returns a text."],["lambda a, b: a == b",1,"It needs two arguments, but the hint says one."]],"In the inner brackets are the types of the arguments. After them comes the type of the result."),t("py8.1-iterable","The type checker refuses this call: it got `set[str]`, but expected `list[str]`. The function only loops over the names. Which hint is the best repair?",["`names: Iterable[str]`",["`names: set[str]`","Then nobody could pass a list any more."],["`names: Any`","Then the type checker would also accept the number 5."]],"The function only needs something that it can loop over: an ==Iterable==. Lists, sets and generators all fit.","What does the function really do with `names`?",{v:e(`def say(names: list[str]) -> None:
    for name in names:
        print(name)

say({"cv.pdf"})`,{out:"cv.pdf"}),sure:!0}),o("py8.1-iterable","The hint is now `Iterable`, and the program passes a generator. It crashes. Which line needs more than an `Iterable`?",`
from collections import abc
def count(names: abc.Iterable):
    total = len(names)
    return total
found = (n for n in ["a", "b"])
print(count(found))`,3,"    total = sum(1 for _ in names)",'You can only loop over an `Iterable`. It doesn’t need to have a length. The type checker says it too: `expected "Sized"`.',"What can’t you do with a generator?",{err:"TypeError: object of type 'generator' has no len()",out:"2"}),l("py8.1-callable py8.1-iterable","Return a **list** of all names for which `keep(name)` is true.",`
def pick(
    names: Iterable[str],
    keep: Callable[[str], bool],
) -> list[str]:
    return [n for n in names
            if keep(n)]`,"The function accepts everything you can loop over, and it returns exactly a list.","Use a comprehension with an `if`. Call `keep` for each name.",{given:`from collections.abc import (
    Callable, Iterable)`,starter:`
def pick(
    names: Iterable[str],
    keep: Callable[[str], bool],
) -> list[str]:`,tests:{'pick(["a.pdf", "b.jpg"], lambda n: n.endswith("f"))':"['a.pdf']",'pick(iter(["AB", "c"]), str.isupper)':"['AB']","pick([], str.isupper)":"[]"},keys:["return","for n in names","keep("]}),i(['`Literal["dry", "real"]` allows only these values',"`TypedDict` says which keys a dict must have","`type Rules = …` gives a long hint a short name","`Callable[[str], bool]`: a function that gets a text and returns True or False","Accept `Iterable[str]`, return `list[str]`"],"The more exact the hint, the more it finds.")]),u=JSON.parse(`{"1gb2tvi4i":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["count",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"count"}}},{"l":4,"f":[{"n":"main","v":[["count",{"r":"1"}],["found",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"generator","s":"genexpr"}}},{"l":1,"f":[{"n":"main","v":[["count",{"r":"1"}],["found",{"r":"2"}]],"l":5},{"n":"count","v":[["names",{"r":"2"}]]}],"o":0,"e":"call"},{"l":2,"f":[0,{"n":"count","v":[["names",{"r":"2"}],["total","2"]]}],"o":0},{"l":3,"o":0,"e":"return","rv":"2"},{"l":5,"f":[{"n":"main","v":[["count",{"r":"1"}],["found",{"r":"2"}]]}],"o":2}],"out":"2\\n"},"1iy76vt5b":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["pick",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"pick"}}}],"out":""},"1ugxv0p3j":{"steps":[{"l":0,"f":[{"n":"main","v":[["clean",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"clean"}}},{"l":0,"f":[{"n":"main","v":[["clean",{"r":"1"}]],"l":5},{"n":"clean","v":[["mode","'dri'"]]}],"o":0,"e":"call"},{"l":1,"o":0,"b":0},{"l":3,"o":0,"e":"return","rv":"'files moved!'"},{"l":5,"f":[{"n":"main","v":[["clean",{"r":"1"}]]}],"o":13}],"out":"files moved!\\n"},"hteo6455":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Rule",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Rule"}}},{"l":5,"f":[{"n":"main","v":[["Rule",{"r":"1"}],["r",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"dict","k":[["'ends'","'.pdf'"],["'to'","'papers'"]]}}},{"l":7,"o":8},{"l":8,"o":13}],"out":"ends to\\ndict\\n"},"m1g0jk3f":{"steps":[{"l":0,"f":[{"n":"main","v":[["Rules",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"TypeAliasType","s":"Rules"}}},{"l":2,"f":[{"n":"main","v":[["Rules",{"r":"1"}],["load",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"load"}}},{"l":2,"f":[{"n":"main","v":[["Rules",{"r":"1"}],["load",{"r":"2"}]],"l":5},{"n":"load","v":[["path","'rules.json'"]]}],"o":0,"e":"call"},{"l":3,"o":0,"e":"return","rv":{"r":"3"},"h":{"3":{"t":"dict","k":[["'papers'",{"r":"4"}]]},"4":{"t":"list","i":["'.pdf'"]}}},{"l":5,"f":[{"n":"main","v":[["Rules",{"r":"1"}],["load",{"r":"2"}]]}],"o":21}],"out":"{'papers': ['.pdf']}\\n"},"skyj0z2m":{"steps":[{"l":0,"f":[{"n":"main","v":[["say",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"say"}}},{"l":0,"f":[{"n":"main","v":[["say",{"r":"1"}]],"l":4},{"n":"say","v":[["names",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"set","i":["'cv.pdf'"]}}},{"l":1,"f":[0,{"n":"say","v":[["names",{"r":"2"}],["name","'cv.pdf'"]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":7,"t":[1,1]},{"l":1,"o":7,"e":"return","b":0},{"l":4,"f":[{"n":"main","v":[["say",{"r":"1"}]]}],"o":7}],"out":"cv.pdf\\n"},"vyoog047":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["count",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"count"}}},{"l":4,"f":[{"n":"main","v":[["count",{"r":"1"}],["found",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"generator","s":"genexpr"}}},{"l":1,"f":[{"n":"main","v":[["count",{"r":"1"}],["found",{"r":"2"}]],"l":5},{"n":"count","v":[["names",{"r":"2"}]]}],"o":0,"e":"call"},{"l":2,"o":0,"e":"exc","err":"TypeError: object of type 'generator' has no len()"},{"l":5,"f":[{"n":"main","v":[["count",{"r":"1"}],["found",{"r":"2"}]]}],"o":0,"e":"exc","err":"TypeError: object of type 'generator' has no len()"}],"out":"","err":"TypeError: object of type 'generator' has no len()"}}`);export{d as default,u as traces};
