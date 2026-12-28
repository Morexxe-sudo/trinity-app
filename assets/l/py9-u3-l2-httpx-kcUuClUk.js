import{l as i,a as t,c as a,t as h,v as o,o as p,k as l,m as d,z as n,d as u}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const c=(s,r={})=>o(s,{lang:"text",...r}),e=(s,r={})=>o(s,{lang:"pyx",...r}),w=i("py9-u3-l2-httpx","Use an API with httpx","get, params, json, post and raise_for_status.","P9.3",[t("","There is no book 9. What does this program do?",["It prints `done`, then it crashes in the last line",["It crashes in line 1, because of the 404","It looks like that. But a 404 is also an answer, and `get` accepts every answer."],["It prints `done`, then an empty line",'The answer has no `"title"`, so the last line fails.']],'The server answered `{"error": "no such book"}`, and `get` accepted that. The error comes later: `KeyError: \'title\'`. So the message doesn’t show the real problem.',"Does `get` raise an error for a 404?",{v:e(`r = httpx.get(f"{API}/books/9")
print("done")
book = r.json()
print(book["title"])`,{out:"done",err:"KeyError: 'title'"})}),a("py9.3-httpx-get py9.3-json-answer","This request works. `httpx` is a package (`uv add httpx`), and `r` is the whole response.",e(`import httpx
r = httpx.get(f"{API}/books/2")
print(r.status_code)
print(r.headers["content-type"])
print(r.text)
print(r.json()["title"])`,{out:`200
application/json
{"id": 2, "title": "Soup", …}
Soup`,caption:"`API` contains the address of the server."}),"text is a string. json() is a dict."),h("py9.3-json-answer",'The body of the answer is `{"title": "Soup", "days": 12}`. What does this print?',"13","`json()` makes a dict with real numbers, so 12 + 1 is 13.","After `json()`, is `days` a text or a number?",{v:e(`r = httpx.get(f"{API}/books/2")
print(r.json()["days"] + 1)`,{out:"13"})}),t("py9.3-params py9.3-url-parts","Somebody searches for *war & peace*, and the program puts this title directly into the URL. What does the server search for?",["`['war ']`",["`['war & peace']`","That was the idea. But `&` has a special meaning in a URL."],["`['peace']`","The part after the `&` counts as a new name."]],"In a query, `&` starts a new pair. So the rest of the title is lost, and nobody gets an error.","What does `&` mean in a URL?",{v:o(`from urllib.parse import parse_qs
title = "war & peace"
query = f"q={title}"
print(parse_qs(query)["q"])`,{out:"['war ']"})}),a("py9.3-params","Don’t build the URL yourself. Pass a dict as `params=`, and httpx writes every character correctly.",e(`r = httpx.get(f"{API}/books",
    params={"q": "war & peace"})
print(r.url)`,{out:"http://localhost:8771/books?q=war+%26+peace"}),"%26 stands for the character &."),t("py9.3-raise-for-status","The program should stop **at the 404**, not later. Where do you write `r.raise_for_status()`?",["Right after `httpx.get(…)`",["Right after `r.json()`","Then you have already read the error message as if it were a book."],["In an `except` at the end","Without this line, there is no error that you could catch."]],"For a good answer, it does nothing. For every 4xx and 5xx, it raises an error with the real reason: `404 Not Found`, and the URL.","When do you know the status for the first time?",{sure:!0,v:c(`httpx.HTTPStatusError:
Client error '404 Not Found'
for url 'http://localhost:8771/…
…`,{caption:"This is the error message."})}),p("py9.3-raise-for-status py9.3-httpx-get py9.3-json-answer","You will write these four lines very often. Put them in order.",["`r = httpx.get(url)`","`r.raise_for_status()`","`book = r.json()`",'`print(book["title"])`'],"Ask, check, read, use.","First you need an answer. Then you can check it, and then read it."),a("py9.3-post-json","To send data, you use `post`. `json=` puts your dict into the **body** and sets the right `Content-Type`.",l({type:"scene",cols:3,rows:1,seq:!0,nodes:[{id:"me",icon:"laptop",col:0,row:0,label:"your program"},{id:"net",icon:"cloud",col:1,row:0,label:"the network"},{id:"srv",icon:"books",col:2,row:0,label:"the library"}],links:[{from:"me",to:"net"},{from:"net",to:"srv"}],flows:[{path:["me","net","srv"],hue:"yellow",label:"`POST`, with the title in the body"},{path:["srv","net","me"],hue:"green",label:"`201`, and the new book with its id"}]},e(`r = httpx.post(f"{API}/books",
    json={"title": "Knots"})
print(r.status_code)
print(r.json())`,{out:`201
{'id': 4, 'title': 'Knots'}`})),"The server added an id to the new book."),d("py9.3-post-json py9.3-params py9.3-headers","You can pass data in three ways. Where does each one go?",{"`params=`":"into the URL, after the question mark","`json=`":"into the body","`headers=`":"into the headers"},"Search text goes into the URL, your data goes into the body, and information like a key goes into the headers.","Where did you see `?q=…`? And where was the new book?"),t("py9.3-requests-lib","An old project uses `requests.get(url, params=…)` and `r.raise_for_status()`. You know httpx. What do you do?",["Just read on, the calls mean the same",["Change everything to httpx first","It works, and very many programs use it. You don’t have to change it."],["Learn a completely new library","The names are almost the same."]],"`requests` is older and still used everywhere. httpx has the same names, and also `async` and a timeout by default. (You may also see `httpx2`. It has the same calls.)","Compare the names. What is different?"),n("py9.3-raise-for-status py9.3-json-answer py2.5-listcomp-if","Write `late(r)`. First check the answer, then return the titles of all books with more than 30 `days`. The class `Fake` works like a response from httpx.",`
def late(r):
    r.raise_for_status()
    return [b["title"]
            for b in r.json()
            if b["days"] > 30]`,"This also works with a real response, because the function needs only these two methods.","There are two steps: `r.raise_for_status()`, and then a loop over `r.json()`.",{given:`
class Fake:
    def __init__(self, books):
        self.books = books
    def raise_for_status(self):
        self.checked = True
    def json(self):
        assert self.checked
        return self.books`,starter:"def late(r):",tests:{'late(Fake([{"title": "Fog", "days": 400}, {"title": "Soup", "days": 3}]))':"['Fog']","late(Fake([]))":"[]",'late(Fake([{"title": "It", "days": 30}, {"title": "Knots", "days": 31}]))':"['Knots']"},keys:["r.","raise_for_status()","json()","return",'["title"]','["days"]',"for","if"]}),n("py9.3-httpx-get py9.3-raise-for-status py9.3-json-answer","Now with **real** httpx. (The app loads it the first time. A small server inside the app answers, so you need no network.) Write `pages(client, n)`: ask for `/books/2` (or another number), check the answer with `raise_for_status`, and return the number in `pages`.",`def pages(client, n):
    r = client.get(f"/books/{n}")
    r.raise_for_status()
    return r.json()["pages"]`,"For a book that doesn’t exist, you get a clear error with the status 404, not a strange `KeyError`.","Three steps: ask, check, read.",{given:`import httpx
from trinity import book_api
client = book_api()`,then:`try:
    pages(client, 9)
    end = "nothing"
except httpx.HTTPStatusError as e:
    end = e.response.status_code`,tests:{"pages(client, 2)":"300",end:"404"},keys:["def","pages(client, n):","r","client.get(",'f"/books/{n}"',")","r.raise_for_status()","return","r.json()",'["pages"]']}),u(["`r = httpx.get(url, params={…})`","Call `r.raise_for_status()` before you read the data","`r.json()` gives you dicts and lists","`httpx.post(url, json={…})` sends data","`requests` is older, but the calls are almost the same"],"Ask, check, read.")]),k=JSON.parse(`{"ty81yl91":{"steps":[{"l":0,"f":[{"n":"main","v":[["Fake",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Fake"}}},{"l":8,"f":[{"n":"main","v":[["Fake",{"r":"1"}],["late",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"late"}}}],"out":""},"xrswkp2w":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["title","'war & peace'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["title","'war & peace'"],["query","'q=war & peace'"]]}],"o":0},{"l":3,"o":9}],"out":"['war ']\\n"}}`);export{w as default,k as traces};
