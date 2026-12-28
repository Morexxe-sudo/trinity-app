import{J as o,K as e,M as s}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const n=`from fastapi import FastAPI
from fastapi.testclient import TestClient
app = FastAPI()`,t="client = TestClient(app)",l=o("py9-u4-code","Build an API","P9.4",[e("Your First Real Route","server",1,'This is **real** FastAPI. (The app loads it the first time, about 2 MB.) Write a route for `GET /hello`. It answers with `{"hello": "Ilse"}`.',`@app.get("/hello")
def hello():
    return {"hello": "Ilse"}`,"FastAPI turns your dict into JSON and answers with 200. The `TestClient` asks your app without a server.","One line with `@app.get(…)`, and below it a normal function that returns a dict.",{given:n,then:t+`
print(client.get("/hello").json())`,tests:{'client.get("/hello").json()':"{'hello': 'Ilse'}",'client.get("/hello").status_code':"200",'client.get("/bye").status_code':"404"},keys:["@app.get(",'"/hello"',")","def","hello():","return",'{"hello": "Ilse"}']}),e("A Number in the Address","signpost",1,'Write a route for addresses like `GET /weeks/3`. It answers with the days, for example `{"days": 21}`. FastAPI must refuse a text like `/weeks/x`.',`@app.get("/weeks/{n}")
def weeks(n: int):
    return {"days": n * 7}`,"The hint `int` does two jobs: FastAPI turns the text into a number, and it answers with 422 if that isn’t possible.","Write `{n}` in the path, and give the parameter `n` a type hint.",{given:n,then:t,tests:{'client.get("/weeks/3").json()':"{'days': 21}",'client.get("/weeks/x").status_code':"422"},keys:["@app.get(",'"/weeks/{n}"',")","def","weeks(n: int):","return",'{"days":',"n * 7","}"]}),s("The Wrong Number",1,"A small API answers with a status and a dict. If a book is missing, it should answer 404, and a new book should give 201. Both say 200.",`def get(n):
    if n not in books:
        return 200, {"error": "no book"}
    return 200, books[n]

def post(n, title):
    books[n] = {"title": title}
    return 200, books[n]`,`def get(n):
    if n not in books:
        return 404, {"error": "no book"}
    return 200, books[n]

def post(n, title):
    books[n] = {"title": title}
    return 201, books[n]`,"Other programs look at the status first. 200 means “here it is”, 201 means “created”, and 404 means “not found”.","Which status means “not found”, and which one means “created”?",{given:'books = {1: {"title": "Fog"}}',tests:{"get(9)[0], get(1)[0]":"(404, 200)",'post(2, "Tea")':"(201, {'title': 'Tea'})"}}),e("Search","magnifier",2,"Write `GET /search`. The parameter `word` comes after the `?`, like in `/search?word=fog`. Answer with the list of all titles that contain it (big or small letters). Without `word`, answer with all titles.",`@app.get("/search")
def search(word: str = ""):
    w = word.lower()
    return [t for t in TITLES if w in t.lower()]`,"A parameter that isn’t in the path comes from the part after the `?`. The default value makes it optional.","The path has no `{…}`. Give the parameter a default value.",{given:n+`
TITLES = ["Fog", "Soup", "Foggy Days"]`,then:t,tests:{'client.get("/search?word=fog").json()':"['Fog', 'Foggy Days']",'len(client.get("/search").json())':"3",'client.get("/search?word=zz").json()':"[]"},keys:["@app.get(",'"/search"',")","def",'search(word: str = ""):',"return","t for t in TITLES","if","in",".lower()"]}),e("No Such Book","warning",2,'Write `GET /books/{n}`. It answers with `{"title": …}`. If there is no such book, raise an `HTTPException` with the status 404 and the detail `no such book`.',`@app.get("/books/{n}")
def one(n: int):
    if n not in BOOKS:
        raise HTTPException(404, "no such book")
    return {"title": BOOKS[n]}`,"With `raise`, the function ends at once. FastAPI turns the exception into an answer with the right status.",'`raise HTTPException(404, "…")` before the `return`.',{given:n.replace("import FastAPI","import FastAPI, HTTPException")+`
BOOKS = {1: "Fog", 2: "Soup"}`,then:t,tests:{'client.get("/books/2").json()':"{'title': 'Soup'}",'client.get("/books/9").status_code':"404",'client.get("/books/9").json()':"{'detail': 'no such book'}"},keys:["@app.get(",'"/books/{n}"',")","def","one(n: int):","if","not in BOOKS:","raise",'HTTPException(404, "no such book")',"return",'{"title": BOOKS[n]}']}),e("Check What Comes In","clipboard",2,"Write the pydantic model `Loan` with `title` (a text) and `days` (a whole number, at least 1, use `Field`). Then write `POST /loans`: it appends the loan to `LOANS` and answers with 201 and the loan.",`class Loan(BaseModel):
    title: str
    days: int = Field(ge=1)

@app.post("/loans", status_code=201)
def add(loan: Loan):
    LOANS.append(loan)
    return loan`,"If the data is wrong, your function isn’t called at all. FastAPI answers with 422 and says which field is the problem.","`days: int = Field(ge=1)`, and in the route `status_code=201`.",{given:n+`
from pydantic import BaseModel, Field
LOANS = []`,then:t+`
good = {"title": "Fog", "days": 3}
bad = {"title": "Fog", "days": 0}
a = client.post("/loans", json=good)
b = client.post("/loans", json=bad)`,tests:{"a.status_code, a.json()":"(201, {'title': 'Fog', 'days': 3})",'b.status_code, b.json()["detail"][0]["loc"]':"(422, ['body', 'days'])","len(LOANS)":"1"},keys:["class","Loan(BaseModel):","title: str","days: int","= Field(ge=1)","@app.post(",'"/loans"',", status_code=201",")","def","add(loan: Loan):","LOANS.append(loan)","return loan"]}),e("Nobody Sees the Phone Number","shield",2,"`MEMBERS` contains phone numbers, and they must stay private. Write the model `Public` with only `name` and `town`. Then write `GET /members/{n}` with `response_model=Public`. The function itself returns the whole dict.",`class Public(BaseModel):
    name: str
    town: str

@app.get("/members/{n}",
         response_model=Public)
def member(n: int):
    return MEMBERS[n]`,"FastAPI sends only the fields of the model. If somebody adds a new secret field to the data later, it stays inside.",'`@app.get("/members/{n}", response_model=Public)`.',{given:n+`
from pydantic import BaseModel
MEMBERS = {1: {"name": "Ida",
    "town": "Oslo", "phone": "0170"}}`,then:t,tests:{'client.get("/members/1").json()':"{'name': 'Ida', 'town': 'Oslo'}","len(MEMBERS[1])":"3"},need:[{re:"response_model",say:"Use `response_model`."}],keys:["class","Public(BaseModel):","name: str","town: str","@app.get(",'"/members/{n}",',"response_model=Public",")","def","member(n: int):","return MEMBERS[n]"]}),s("Too Much in the Answer",2,"`show(user)` sends a user to the browser. But it also sends the `pin`! Return only `name` and `town`. Don’t change `user` itself.",`def show(user):
    return user`,`def show(user):
    return {"name": user["name"],
            "town": user["town"]}`,"Name the fields that may go out, not the ones that must stay. If somebody adds a new secret field later, it stays inside. In FastAPI, a `response_model` does this.","Build a new dict with the two allowed fields.",{given:`mia = {"name": "Mia", "town": "Rome",
       "pin": 1234}`,tests:{"show(mia)":"{'name': 'Mia', 'town': 'Rome'}","len(mia)":"3",'show({"name": "Bo", "town": "Oslo", "key": 7})':"{'name': 'Bo', 'town': 'Oslo'}"}}),e("Your Own FastAPI","app",3,'Write the class `App`. `@app.get("/books/{n}")` stores a function. `app.call("/books/7")` finds the route and calls it with the text `"7"`, or with a number if the parameter has the hint `int`. The answer is `(200, result)`. No route fits: `(404, None)`. The text isn’t a number: `(422, None)`. Every path here has exactly one `{…}` at its end.',`class App:
    def __init__(self):
        self.routes = {}
    def get(self, path):
        start = path[:path.index("{")]
        def keep(f):
            self.routes[start] = f
            return f
        return keep
    def call(self, url):
        start, _, x = url.rpartition("/")
        f = self.routes.get(start + "/")
        if f is None:
            return 404, None
        try:
            for kind in f.__annotations__.values():
                x = kind(x)
        except ValueError: return 422, None
        return 200, f(x)`,'The hint is a type, and a type can be called: `int("7")` gives 7. FastAPI does the same with your hints, only for many more cases.','Store the function under the part before the `{`. `f.__annotations__` is a dict like `{"n": int}`, and `int(x)` converts.',{then:`app = App()
@app.get("/books/{n}")
def one(n: int):
    return n + 1
@app.get("/hello/{who}")
def hello(who):
    return "Hi " + who`,tests:{'app.call("/books/7")':"(200, 8)",'app.call("/hello/Ida")':"(200, 'Hi Ida')",'app.call("/books/x")':"(422, None)",'app.call("/nope/1")':"(404, None)","one(1)":"2"},keys:["class","App:","def","__init__(self):","self.routes","{}","get(self, path):","keep(f):","call(self, url):",'.index("{")','.rpartition("/")',".get(","f.__annotations__","if","is None","try:","except","ValueError:","return"]}),e("Only with the Key","key",3,'Write the dependency `check(x_key: str = Header(""))`. If the key isn’t `KEY`, it raises a 401. Then write `DELETE /books/{n}` with status 204, which needs this check. It removes the book.',`def check(x_key: str = Header("")):
    if x_key != KEY:
        raise HTTPException(401, "wrong key")

@app.delete("/books/{n}", status_code=204,
            dependencies=[Depends(check)])
def remove(n: int):
    BOOKS.pop(n, None)`,"`Header` reads the header `X-Key`. The check runs before your function. If it raises an error, `remove` is never called.","`dependencies=[Depends(check)]` stands in the brackets of `@app.delete`.",{given:`from fastapi import (FastAPI, Depends,
    Header, HTTPException)
from fastapi.testclient import TestClient
app = FastAPI()
KEY = "owl"
BOOKS = {1: "Fog", 2: "Soup"}`,then:t+`
a = client.delete("/books/1")
left = len(BOOKS)
b = client.delete("/books/1",
    headers={"X-Key": "owl"})`,tests:{"a.status_code, left":"(401, 2)","b.status_code, BOOKS":"(204, {2: 'Soup'})"},keys:["def",'check(x_key: str = Header("")):',"if","x_key != KEY:","raise",'HTTPException(401, "wrong key")',"@app.delete(",'"/books/{n}",',"status_code=204,","dependencies=[Depends(check)]",")","remove(n: int):","BOOKS.pop(n, None)"]}),e("A Whole Small API","database",3,'Write three routes for notes. `POST /notes` with `{"text": …}` answers with 201 and `{"id": 1, "text": …}` (the numbers go up). `GET /notes` answers with the list of all. `DELETE /notes/{n}` answers with 204, or with 404 if there is no such note.',`@app.post("/notes", status_code=201)
def add(new: New):
    n = next(numbers)
    NOTES[n] = {"id": n, "text": new.text}
    return NOTES[n]

@app.get("/notes")
def everything():
    return list(NOTES.values())

@app.delete("/notes/{n}", status_code=204)
def remove(n: int):
    if NOTES.pop(n, None) is None:
        raise HTTPException(404, "no such note")`,"Create, read, delete: most APIs in the world consist of these few forms. `numbers` never gives the same number twice, also after a delete.","`next(numbers)` gives the next free number. Store each note under its number in `NOTES`.",{given:n.replace("import FastAPI","import FastAPI, HTTPException")+`
from pydantic import BaseModel
from itertools import count
class New(BaseModel):
    text: str
NOTES, numbers = {}, count(1)`,then:t+`
for t in ("tea", "fog"):
    last = client.post("/notes",
                       json={"text": t})
gone = client.delete("/notes/1")
again = client.delete("/notes/1")`,tests:{"last.status_code, last.json()":"(201, {'id': 2, 'text': 'fog'})","gone.status_code, again.status_code":"(204, 404)",'client.get("/notes").json()':"[{'id': 2, 'text': 'fog'}]"},keys:["@app.post(","@app.get(","@app.delete(",'"/notes"','"/notes/{n}"',"status_code=201","status_code=204",")","def","add(new: New):","remove(n: int):","next(numbers)","NOTES[n]",'{"id": n, "text": new.text}',"list(NOTES.values())","NOTES.pop(n, None)",'raise HTTPException(404, "no such note")',"return"]})]),p=JSON.parse(`{"176oxzriq":{"steps":[{"l":0,"f":[{"n":"main","v":[["App",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"App"}}},{"l":1,"f":[{"n":"main","v":[["App",{"r":"1"}]],"l":19},{"n":"App.__init__","v":[["self",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"App","k":[]}}},{"l":2,"o":0,"e":"return","h":{"2":{"t":"App","k":[["routes",{"r":"3"}]]},"3":{"t":"dict","k":[]}}},{"l":19,"f":[{"n":"main","v":[["App",{"r":"1"}],["app",{"r":"2"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["App",{"r":"1"}],["app",{"r":"2"}]],"l":21},{"n":"App.get","v":[["self",{"r":"2"}],["path","'/books/{n}'"]]}],"o":0,"e":"call"},{"l":4,"f":[0,{"n":"App.get","v":[["self",{"r":"2"}],["path","'/books/{n}'"],["start","'/books/'"]]}],"o":0},{"l":5,"f":[0,{"n":"App.get","v":[["self",{"r":"2"}],["path","'/books/{n}'"],["keep",{"r":"4"}],["start","'/books/'"]]}],"o":0,"h":{"4":{"t":"function","s":"keep","k":[["self",{"r":"2"}],["start","'/books/'"]]}}},{"l":8,"o":0,"e":"return","rv":{"r":"4"}},{"l":5,"f":[0,{"n":"keep","v":[["f",{"r":"5"}],["self",{"r":"2"}],["start","'/books/'"]],"b":["self","start"]}],"o":0,"e":"call","h":{"5":{"t":"function","s":"one"}}},{"l":6,"o":0,"h":{"3":{"t":"dict","k":[["'/books/'",{"r":"5"}]]}}},{"l":7,"o":0,"e":"return","rv":{"r":"5"}},{"l":21,"f":[{"n":"main","v":[["App",{"r":"1"}],["app",{"r":"2"}],["one",{"r":"5"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["App",{"r":"1"}],["app",{"r":"2"}],["one",{"r":"5"}]],"l":24},{"n":"App.get","v":[["self",{"r":"2"}],["path","'/hello/{who}'"]]}],"o":0,"e":"call"},{"l":4,"f":[0,{"n":"App.get","v":[["self",{"r":"2"}],["path","'/hello/{who}'"],["start","'/hello/'"]]}],"o":0},{"l":5,"f":[0,{"n":"App.get","v":[["self",{"r":"2"}],["path","'/hello/{who}'"],["keep",{"r":"6"}],["start","'/hello/'"]]}],"o":0,"h":{"6":{"t":"function","s":"keep","k":[["self",{"r":"2"}],["start","'/hello/'"]]}}},{"l":8,"o":0,"e":"return","rv":{"r":"6"}},{"l":5,"f":[0,{"n":"keep","v":[["f",{"r":"7"}],["self",{"r":"2"}],["start","'/hello/'"]],"b":["self","start"]}],"o":0,"e":"call","h":{"7":{"t":"function","s":"hello"}}},{"l":6,"o":0,"h":{"3":{"t":"dict","k":[["'/books/'",{"r":"5"}],["'/hello/'",{"r":"7"}]]}}},{"l":7,"o":0,"e":"return","rv":{"r":"7"}},{"l":24,"f":[{"n":"main","v":[["App",{"r":"1"}],["app",{"r":"2"}],["one",{"r":"5"}],["hello",{"r":"7"}]]}],"o":0}],"out":""},"1c4et445s":{"steps":[{"l":0,"f":[{"n":"main","v":[["books",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["1",{"r":"2"}]]},"2":{"t":"dict","k":[["'title'","'Fog'"]]}}},{"l":1,"f":[{"n":"main","v":[["books",{"r":"1"}],["get",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"get"}}},{"l":6,"f":[{"n":"main","v":[["books",{"r":"1"}],["get",{"r":"3"}],["post",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"post"}}}],"out":""},"rojjpl3x":{"steps":[{"l":0,"f":[{"n":"main","v":[["mia",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'name'","'Mia'"],["'town'","'Rome'"],["'pin'","1234"]]}}},{"l":2,"f":[{"n":"main","v":[["mia",{"r":"1"}],["show",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"show"}}}],"out":""}}`);export{l as default,p as traces};
