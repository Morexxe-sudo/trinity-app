import{l as h,a as e,c as o,k as s,m as l,n as d,o as u,x as c,z as r,d as p,v as a}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const f=n=>a(n,{lang:"text"}),t=(n,i={})=>a(n,{lang:"pyx",...i}),m=h("py9-u4-l3-errors-deps","Errors and Dependencies","`HTTPException`, `Depends`, and a token.","P9.4",[e("","Bo’s program asks for book 9, which doesn’t exist. Then it calls `raise_for_status()`. What happens?",["No error: the status is `200`",["A `404`","The **text** says that there is an error. But nobody changed the status."],["A `500`","Nothing crashed here. The function returned a dict, as always."]],"A `return` always means success, even if the text says “error”. So Bo’s program uses the error message as if it were a book. You saw this problem in unit 3, from the other side.","Which status does a normal `return` give?",{v:t(`@app.get("/books/{n}")
def one(n: int):
    if n not in BOOKS:
        return {"error": "gone"}
    return BOOKS[n]`)}),o("py9.4-httpexception","So don’t return an error, **raise** it. The route stops, and FastAPI sends the right answer.",s(t(`if n not in BOOKS:
    raise HTTPException(
        status_code=404,
        detail="no such book")`),f(`$ curl -i …/books/9
HTTP/1.1 404 Not Found
…
{"detail":"no such book"}`)),"Now the number and the text both say it."),l("py9.4-status-choice","Which status code fits each situation?",{"The loan was stored":"`201`","It is deleted, and there is nothing more to say":"`204`","Who are you?":"`401`","I know who you are, but you may not do this":"`403`","This book is already on loan":"`409`"},"`201` and `204` mean success. `409` means conflict: the request is fine, but it doesn’t fit the current situation.","Two of them are a success. And `401` means that you aren’t logged in."),e("py9.4-uncaught-500","You forgot the check, and `BOOKS[9]` raises a `KeyError`. What does the visitor see?",["Only `Internal Server Error`",["`KeyError: 9` and the traceback","You see that in your terminal. Strangers shouldn’t see how your program works inside."],["`404`, not found","FastAPI can’t know that a missing key means a missing book."]],"The status is `500`, and the details are only in **your** log. So a `500` always means: there is an error that you didn’t think of.","Who should see your traceback?",{sure:!0}),o("py9.4-depends py9.4-yield-dep","Every route needs the database. With `Depends`, FastAPI calls `get_lib` first and gives the result to your route.",s(d(3,1,{r:["browser",0,0,"request"],d:["database",1,0,"`get_lib`"],b:["books",2,0,"your route"]},["r-d","d-b"],[["r d","Before `yield`: open the database"],["d b","The route gets `lib` and runs"],["b d","`finally`: close it, also after an error","green"]]),t(`def get_lib():
    lib = Library("library.db")
    try:
        yield lib
    finally:
        lib.close()

@app.get("/books")
def books(lib=Depends(get_lib)):
    …`,{hi:[4,9]})),"The route asks for it. FastAPI opens it and closes it."),u("py9.4-yield-dep py6.3-finally-yield","One visitor uses one database connection. What happens first, and what comes after it?",['`Library("library.db")` opens',"`yield lib` gives it to the route","`books(lib)` does its work","`lib.close()`"],"Everything before `yield` runs before the route, and everything after it runs after the route. The next visitor gets a new connection.","The route runs while `get_lib` waits at `yield`."),e("py9.4-yield-dep","There is a `KeyError` in the middle of the route. The visitor gets a `500`. What happens to the connection?",["It is closed",["It stays open","That would happen without `finally`. After a thousand visits like this, nothing would work."],["The next visitor gets it","Everybody gets a new one."]],"The log of a real test shows `open`, `work`, `close`. `finally` always runs, also here.","What does `finally` do if there is an error?"),e("py9.4-depends py3.4-first-class","The server doesn’t start: `<generator object get_lib …> is not a callable object`. What is the mistake?",["`Depends(get_lib())`",["`get_lib` has no `return`","It has a `yield`, and that is right."],["`lib` has no type hint","It can have one, but it doesn’t need one."]],"With brackets, **you** call it, only once, when the file is read. Without brackets, you pass the function, and FastAPI calls it for every visitor.","What must you pass: a function, or the result of a function?",{sure:!0,role:"miscon"}),e("py9.4-depends","Today, the FastAPI documentation writes it like this: first a name for “a library that comes from `get_lib`”, then only `: Lib`. What does `books` get?",["An open library, as before",["The class `Library`, not an object","That is only the type, for you and your editor. The value comes from `Depends`."],["Nothing, because `Depends` isn’t a default here","FastAPI reads the hints, and in this one it finds `Depends`."]],"In `Annotated[type, extra]`, the first part is the type, so your editor can help you when you write `lib.`. The second part is for FastAPI. You will still see `lib=Depends(get_lib)` in many projects, and it works. For new code, use `Annotated`.","Who reads the hints of a route?",{v:t(`from typing import Annotated

Lib = Annotated[Library,
                Depends(get_lib)]

@app.get("/books")
def books(lib: Lib):
    …`)}),c("py9.4-depends py3.4-first-class","This shows how `Depends` works: `serve` first calls the function that the route needs, then the route.",`def get_name():
    return "Ilse"
def hello(who):
    return f"Hello, {who}"
def serve(route, needs):
    return route(⟦needs()⟧)
print(serve(⟦hello⟧, ⟦get_name⟧))`,["needs","hello()"],"You pass two functions without calling them. `serve` decides when they run. The route doesn’t know where its value comes from, so it is easy to test.","Who calls the functions: you, or `serve`?",{out:"Hello, Ilse"}),e("py9.4-token-check","Only Ilse may delete books. Otto tries it without a token. What happens?",["He gets a `401`, and `remove` never runs",["`remove` runs, then comes a `401`","Then the book would be deleted. But the dependency runs **before** the route."],["He gets a `204`, and the book is deleted","Not without the right `KEY`. `check` raises an error first."]],"This check has three lines, and every route with `Depends(check)` is protected. `KEY` comes from the environment, never from the code. (In a real program, compare with `secrets.compare_digest`. With `!=`, an attacker could measure the time and guess the key.)","Which one runs first, `check` or `remove`?",{v:t(`def check(
        token: str = Header("")):
    if token != KEY:
        raise HTTPException(401)

@app.delete("/books/{n}",
            status_code=204)
def remove(n: int,
           _=Depends(check)):
    del BOOKS[n]`)}),r("py9.4-httpexception","Write `one(n)`. It returns the title of book `n`, or raises an `HTTPException` with the status 404. (Here we use a small copy of the real `HTTPException`.)",`
def one(n):
    if n not in BOOKS:
        raise HTTPException(404)
    return BOOKS[n]`,'With `@app.get("/books/{n}")` above it, this is a finished route.',"First handle the missing book with `raise`. Then return the title.",{given:`
BOOKS = {1: "Fog", 2: "Soup"}
class HTTPException(Exception):
    def __init__(
            self, status_code,
            detail=""):
        self.nr = status_code
def visit(n):
    try:
        return one(n)
    except HTTPException as e:
        return e.nr`,starter:"def one(n):",tests:{"visit(1)":"'Fog'","visit(9)":"404","visit(2)":"'Soup'"},keys:["if","n","not in","BOOKS","raise","HTTPException(","404","return"]}),r("py9.4-httpexception",'Now with **real** FastAPI. Write `GET /books/{n}`: it answers with the title as a text (`"Fog"`), or with a 404 and the detail `no such book`.',`@app.get("/books/{n}")
def one(n: int):
    if n not in BOOKS:
        raise HTTPException(404, "no such book")
    return BOOKS[n]`,"The client gets a clear answer with the right status, and your program doesn’t crash.",'First check, then `raise HTTPException(404, "…")`.',{given:`from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient
app = FastAPI()
BOOKS = {1: "Fog"}`,then:"client = TestClient(app)",tests:{'client.get("/books/1").json()':"'Fog'",'client.get("/books/7").status_code':"404",'client.get("/books/7").json()':"{'detail': 'no such book'}"},keys:["@app.get(",'"/books/{n}"',")","def","one(n: int):","if","n not in BOOKS:","raise",'HTTPException(404, "no such book")',"return BOOKS[n]"]}),p(['`raise HTTPException(404, "…")` sends the right number and a text',"A normal `return` always means success","`Annotated[Library, Depends(get_lib)]` gets the library before the route runs","`yield` gives the value to the route, `finally` closes everything","If a dependency raises an error, the route doesn’t run"],"Raise errors. Don’t return them.")]),v=JSON.parse(`{"prhkv09o":{"steps":[{"l":0,"f":[{"n":"main","v":[["BOOKS",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["1","'Fog'"],["2","'Soup'"]]}}},{"l":1,"f":[{"n":"main","v":[["BOOKS",{"r":"1"}],["HTTPException",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"HTTPException"}}},{"l":6,"f":[{"n":"main","v":[["BOOKS",{"r":"1"}],["HTTPException",{"r":"2"}],["visit",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"visit"}}},{"l":11,"f":[{"n":"main","v":[["BOOKS",{"r":"1"}],["HTTPException",{"r":"2"}],["visit",{"r":"3"}],["one",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"one"}}}],"out":""},"sa0bpb4d":{"steps":[{"l":0,"f":[{"n":"main","v":[["get_name",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"get_name"}}},{"l":2,"f":[{"n":"main","v":[["get_name",{"r":"1"}],["hello",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"hello"}}},{"l":4,"f":[{"n":"main","v":[["get_name",{"r":"1"}],["hello",{"r":"2"}],["serve",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"serve"}}},{"l":4,"f":[{"n":"main","v":[["get_name",{"r":"1"}],["hello",{"r":"2"}],["serve",{"r":"3"}]],"l":6},{"n":"serve","v":[["route",{"r":"2"}],["needs",{"r":"1"}]]}],"o":0,"e":"call"},{"l":0,"f":[0,{"n":"serve","v":[["route",{"r":"2"}],["needs",{"r":"1"}]],"l":5},{"n":"get_name","v":[]}],"o":0,"e":"call"},{"l":1,"o":0,"e":"return","rv":"'Ilse'"},{"l":2,"f":[0,0,{"n":"hello","v":[["who","'Ilse'"]]}],"o":0,"e":"call"},{"l":3,"o":0,"e":"return","rv":"'Hello, Ilse'"},{"l":5,"f":[0,{"n":"serve","v":[["route",{"r":"2"}],["needs",{"r":"1"}]]}],"o":0,"e":"return","rv":"'Hello, Ilse'"},{"l":6,"f":[{"n":"main","v":[["get_name",{"r":"1"}],["hello",{"r":"2"}],["serve",{"r":"3"}]]}],"o":12}],"out":"Hello, Ilse\\n"}}`);export{m as default,v as traces};
