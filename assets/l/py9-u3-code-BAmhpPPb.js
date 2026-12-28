import{J as o,K as e,M as r}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const t=`import httpx
from trinity import book_api
client = book_api()`,n=`from trinity import book_api
log = []  # every request is noted here
client = book_api(log)`,l=o("py9-u3-code","Use an API","P9.3",[e("Build a Link","cable",1,'Write `link(base, **params)`. It returns a complete URL: `link("https://lib.org/books", q="war & peace", page=2)`. `urlencode` turns a dict into a query. Without parameters, there is no `?`.',`def link(base, **params):
    if not params:
        return base
    return base + "?" + urlencode(params)`,"`urlencode` writes `&` as `%26`, so the text stays together. httpx does the same for `params=`.","`params` is a dict. What should happen if it is empty?",{given:"from urllib.parse import urlencode",tests:{'link("https://lib.org/books", q="war & peace", page=2)':"'https://lib.org/books?q=war+%26+peace&page=2'",'link("https://lib.org")':"'https://lib.org'"},keys:["def","link(","base","**params","if","not","return",'"?"',"urlencode(","+"]}),e("What Does the Number Mean","rubberstamp",1,'Write `verdict(status)`. `2xx` gives `"ok"`, `429` and all `5xx` give `"try again"`, every other number gives `"give up"`.',`def verdict(status):
    if 200 <= status < 300:
        return "ok"
    if status == 429 or status >= 500:
        return "try again"
    return "give up"`,"A busy server or a server error may be better in a minute. A wrong request stays wrong.","There are three cases. Which errors can disappear by themselves?",{tests:{"verdict(201)":"'ok'","verdict(404)":"'give up'","verdict(429)":"'try again'","verdict(503)":"'try again'","verdict(400)":"'give up'"},keys:["def","verdict(status):","if","<=","<",">=","==","or","return","200","300","429","500"]}),e("Ask a Real Client","cable",1,"This is **real** httpx. `client` talks to a small library server inside the app, so you need no network. Write `title(client, n)`: it asks for `/books/1` (or another number) and returns the title from the JSON answer.",`def title(client, n):
    r = client.get(f"/books/{n}")
    return r.json()["title"]`,"The client knows the start of the address, so you write only the path. `r.json()` makes a dict from the text of the answer.","`client.get(…)` gives you the answer. What does `.json()` give?",{given:t,tests:{"title(client, 1)":"'Fog'","title(client, 2)":"'Soup'"},keys:["def","title(client, n):","r","client.get(",'f"/books/{n}"',")","return","r.json()",'["title"]']}),e("Search with Parameters","magnifier",1,"Write `search(client, word, limit)`. It asks `/search` with the parameters `q` (the word) and `limit`, and returns the list from the answer. Use `params`, so that words with spaces and signs like `&` work, too.",`def search(client, word, limit):
    r = client.get("/search", params={
        "q": word, "limit": limit})
    return r.json()`,"httpx writes the address for you, and it turns special signs into codes: `&` becomes `%26`.",'`params={"q": word, "limit": limit}`.',{given:n,tests:{'search(client, "fo", 9)':"['Fog', 'Foxes']",'search(client, "fo", 1)':"['Fog']",'search(client, "a&b", 5), log[-1]':"([], 'GET /search?q=a%26b&limit=5')"},need:[{re:"params",say:"Pass the values with `params`."}],keys:["def","search(client, word, limit):","client.get(",'"/search"',"params=",'{"q": word,','"limit": limit}',")","return",".json()"]}),e("Longer and Longer Pauses","hourglass",2,"Write `stubborn(fetch, wait, tries)`. It calls `fetch()`. After a `TimeoutError`, it calls `wait(1)`, then `wait(2)`, `wait(4)` and so on, and tries again. After the last try, the error goes to the caller, without another pause.",`def stubborn(fetch, wait, tries):
    for n in range(tries):
        try:
            return fetch()
        except TimeoutError:
            if n == tries - 1:
                raise
            wait(2 ** n)`,"In a real program, you pass `time.sleep` as `wait`. For a test, you pass a list’s `append` and see all the pauses at once.","`2 ** n` gives 1, 2, 4. In the last round, use `raise` before the pause.",{given:`left = [TimeoutError, TimeoutError, "ok"]
def flaky():
    x = left.pop(0)
    if x == "ok":
        return x
    raise x
def dead():
    raise TimeoutError`,then:`a, b = [], []
got = stubborn(flaky, a.append, 5)
try:
    stubborn(dead, b.append, 3)
except TimeoutError:
    b.append("gave up")`,tests:{"(got, a)":"('ok', [1, 2])",b:"[1, 2, 'gave up']"},keys:["def","stubborn(fetch, wait, tries):","for","in range(","try:","return","fetch()","except","TimeoutError:","if","==","raise","wait(","2 ** n"]}),e("Ask Only Once","vault",2,"Write the class `Cache(fetch)`. `cache.get(url)` calls `fetch(url)` only the first time, and later gives the stored answer. If `fetch` raises an error, nothing is stored. `cache.forget(url)` removes one answer; for an unknown URL it does nothing.",`class Cache:
    def __init__(self, fetch):
        self.fetch = fetch
        self.known = {}

    def get(self, url):
        if url not in self.known:
            self.known[url] = self.fetch(url)
        return self.known[url]

    def forget(self, url):
        self.known.pop(url, None)`,"If `fetch` raises an error, Python never gets to the `=`. So nothing wrong is stored, and the next call tries again.","A dict from the URL to its answer. When do you call `fetch`?",{given:`asked = []
def fetch(url):
    asked.append(url)
    return url.upper()`,then:`c = Cache(fetch)
got = [c.get("a"), c.get("a"), c.get("b")]
c.forget("a")
c.forget("zzz")
c.get("a")`,tests:{got:"['A', 'A', 'B']",asked:"['a', 'b', 'a']"},keys:["class","Cache:","def","__init__(self, fetch):","self.fetch","self.known","{}","get(self, url):","forget(self, url):","if","not in","return",".pop(","None"]}),e("Links on a Page","browser",2,"This is **real** BeautifulSoup. Store the links of all books in `links`: a list of the `href` values, but only from the list with the class `books`.",`links = [a["href"]
         for a in page.select("ul.books a")]`,"The link to *Home* isn’t in the list, because it stands in another part of the page.",'`page.select("ul.books a")` finds all `a` inside `<ul class="books">`. And `a["href"]` reads one value.',{given:`from bs4 import BeautifulSoup
PAGE = """<a href="/">Home</a>
<ul class="books">
  <li><a href="/b/1">Fog</a></li>
  <li><a href="/b/2">Soup</a></li>
</ul>"""
page = BeautifulSoup(PAGE, "html.parser")`,then:"print(links)",tests:{links:"['/b/1', '/b/2']"},need:[{re:"page",say:"Search in `page`."}],keys:["links","[",'a["href"]',"for a in","page.select(",'"ul.books a"',")","]","page.find("]}),e("Good Answer or Not","rubberstamp",2,"Write `book(client, path)`. It returns the JSON of the answer. For status 404, it returns `None`. For every other error status, it raises the error of httpx (`raise_for_status`).",`def book(client, path):
    r = client.get(path)
    if r.status_code == 404:
        return None
    r.raise_for_status()
    return r.json()`,"“Not found” is a normal answer here. A 500 isn’t, so it must not be hidden.","First handle 404 yourself. For the rest, httpx has a method that raises an error.",{given:t,then:`try:
    book(client, "/broken")
    end = "nothing"
except httpx.HTTPStatusError as e:
    end = e.response.status_code`,tests:{'book(client, "/books/1")["title"]':"'Fog'",'book(client, "/books/9")':"None",end:"500"},keys:["def","book(client, path):","r","client.get(path)","if","r.status_code","== 404:","return","None","r.raise_for_status()","r.json()"]}),e("Send a New Book","box-open",2,'Write `add(client, title, key)`. It sends `POST /books` with the JSON `{"title": …}` and the header `X-Key`. It returns the `id` from the answer, or `None` if the status isn’t 201.',`def add(client, title, key):
    r = client.post(
        "/books", json={"title": title},
        headers={"X-Key": key})
    if r.status_code != 201:
        return None
    return r.json()["id"]`,"With `json=`, httpx turns the dict into JSON and sets the right content type. Keep the key in a setting and never in the code.","`client.post(path, json=…, headers=…)`.",{given:t,tests:{'add(client, "Owl", "owl")':"4",'add(client, "Owl", "cat")':"None",'client.get("/books/4").json()["title"]':"'Owl'"},keys:["def","add(client, title, key):","r","client.post(",'"/books",','json={"title": title},','headers={"X-Key": key}',")","if","r.status_code","!= 201:","return","None",'r.json()["id"]']}),e("All the Pages","scroll",2,'`/books` gives only two books at a time: `{"items": […], "next": "/books?page=2"}`. On the last page, `next` is `None`. Write `all_titles(client)`: it follows the pages and returns the titles of all books.',`def all_titles(client):
    found, path = [], "/books"
    while path:
        data = client.get(path).json()
        found += [b["title"] for b in data["items"]]
        path = data["next"]
    return found`,"The server tells you where to go on. So your program also works if there are 500 pages one day.","Use a loop that runs as long as there is a path. After each page, take the next one.",{given:n,tests:{"all_titles(client)":"['Fog', 'Soup', 'Foxes']",log:"['GET /books', 'GET /books?page=2']"},keys:["def","all_titles(client):","found","[]","path",'"/books"',"while","path:","data","client.get(path).json()",'b["title"]',"for b in",'data["items"]','data["next"]',"return"]}),r("It Reads the Error Page",2,"`title(answer)` should return the title. If the status is 400 or more, it should raise a `ValueError` with the status. At the moment, you get a strange `KeyError`.",`def title(answer):
    return answer["json"]["title"]`,`def title(answer):
    if answer["status"] >= 400:
        raise ValueError(answer["status"])
    return answer["json"]["title"]`,"First look at the status, then read the data. With httpx, `r.raise_for_status()` does this check for you.","Which part of the answer tells you whether it worked?",{given:`good = {"status": 200,
        "json": {"title": "Fog"}}
bad = {"status": 404,
       "json": {"detail": "no book"}}`,then:`try:
    title(bad)
    end = "nothing"
except ValueError as e:
    end = e.args`,tests:{"title(good)":"'Fog'",end:"(404,)"}}),r("Try Again, but Not Forever",2,"`fetch` should try at most 3 times. But if the server never answers, this program never ends. After the third `TimeoutError`, the error should go to the caller.",`def fetch(ask):
    while True:
        try:
            return ask()
        except TimeoutError:
            print("again")`,`def fetch(ask):
    for n in range(3):
        try:
            return ask()
        except TimeoutError:
            if n == 2:
                raise`,"Every repeat needs an end. And the last error must not get lost, or the caller thinks that everything is fine.","Use `for n in range(3)`. What must happen in the last round?",{then:`tries = []
def dead():
    tries.append(1)
    if len(tries) > 9:
        raise SystemExit
    raise TimeoutError
try:
    fetch(dead)
    end = "nothing"
except TimeoutError:
    end = "TimeoutError"`,tests:{"end, len(tries)":"('TimeoutError', 3)",'fetch(lambda: "ok")':"'ok'"}}),e("Weather Report","weather",3,'Write `report(fetch, cities)`. `fetch(city)` returns `{"temp": 4}` or raises a `LookupError` for an unknown city. Return a list of lines, the **warmest** city first: `"Rome 21"`. Unknown cities come at the end, in their old order: `"Atlantis ?"`.',`def report(fetch, cities):
    good, bad = [], []
    for city in cities:
        try:
            temp = fetch(city)["temp"]
        except LookupError:
            bad.append(f"{city} ?")
        else:
            good.append((temp, city))
    good.sort(key=lambda x: -x[0])
    return [f"{c} {t}" for t, c in good] + bad`,"One city that fails must not stop the whole report. And nothing disappears: the unknown ones are shown with a `?`.","Collect the good ones as pairs, and the bad ones as finished lines. Then sort only the good ones.",{given:`NOW = {"Rome": {"temp": 21},
       "Oslo": {"temp": 4},
       "Bonn": {"temp": 12}}
def fetch(city):
    return NOW[city]`,tests:{'report(fetch, ["Oslo", "Atlantis", "Rome", "Bonn", "Ys"])':"['Rome 21', 'Bonn 12', 'Oslo 4', 'Atlantis ?', 'Ys ?']","report(fetch, [])":"[]"},keys:["def","report(fetch, cities):","good","bad","[]","for","in","try:","fetch(city)",'["temp"]',"except","LookupError:","else:",".append(",".sort(","key=","lambda x:","return",'f"']}),e("Prices from a Page","till",3,'Write `prices(page)`. It returns a dict with the name and the price of every row in the table, like `{"Tea": 2.5}`. Leave out the header row, which has `th` and no `td`.',`def prices(page):
    found = {}
    for row in page.find_all("tr"):
        cells = row.find_all("td")
        if len(cells) == 2:
            text = cells[1].get_text(strip=True)
            found[cells[0].get_text(strip=True)] = \\
                float(text.removesuffix(" €"))
    return found`,"`get_text(strip=True)` gives the text without spaces at the ends. For real pages, first look whether there is an API, and whether scraping is allowed.","For each `tr`: take all `td`. How many are there in the header row?",{given:`from bs4 import BeautifulSoup
PAGE = """<table>
<tr><th>What</th><th>Price</th></tr>
<tr><td>Tea</td><td> 2.50 €</td></tr>
<tr><td> Soup</td><td>4 €</td></tr>
</table>"""
page = BeautifulSoup(PAGE, "html.parser")`,then:"print(prices(page))",tests:{"prices(page)":"{'Tea': 2.5, 'Soup': 4.0}",'prices(BeautifulSoup("", "html.parser"))':"{}"},keys:["def","prices(page):","found","{}","for row in",'page.find_all("tr"):','row.find_all("td")',"cells","if","len(cells)",".get_text(strip=True)","float(",'.removesuffix(" €")',".split()[0]","return"]}),e("When the Server Is Slow","hourglass",3,"Write `patient(client, path, times)`. It asks for `path` and returns the JSON. After an `httpx.TimeoutException`, it waits 0.01 seconds and tries again, at most `times` requests in all. If the last one is too slow as well, the error goes to the caller.",`def patient(client, path, times):
    for n in range(1, times + 1):
        try:
            return client.get(path).json()
        except httpx.TimeoutException:
            if n == times:
                raise
            time.sleep(0.01)`,"Repeat a `GET` as often as you like. Be careful with a `POST`: the server may have done the work already, and only the answer got lost.","A loop with `try` inside. In the `except`, check whether this was the last try.",{given:`import httpx, time
from trinity import book_api
log = []
client = book_api(log)`,then:`try:
    patient(client, "/never", 2)
    end = "nothing"
except httpx.TimeoutException:
    end = len(log)`,tests:{end:"2",'patient(client, "/slow", 3)':"{'tries': 3}"},keys:["def","patient(client, path, times):","for n in","range(1, times + 1):","try:","return","client.get(path).json()","except","httpx.TimeoutException:","if","n == times:","raise","time.sleep(0.01)"]})]),h=JSON.parse(`{"173zzry3x":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["link",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"link"}}}],"out":""},"3iprkzdr":{"steps":[{"l":0,"f":[{"n":"main","v":[["left",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["TimeoutError","TimeoutError","'ok'"]}}},{"l":1,"f":[{"n":"main","v":[["left",{"r":"1"}],["flaky",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"flaky"}}},{"l":6,"f":[{"n":"main","v":[["left",{"r":"1"}],["flaky",{"r":"2"}],["dead",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"dead"}}},{"l":8,"f":[{"n":"main","v":[["left",{"r":"1"}],["flaky",{"r":"2"}],["dead",{"r":"3"}],["stubborn",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"stubborn"}}},{"l":16,"f":[{"n":"main","v":[["left",{"r":"1"}],["flaky",{"r":"2"}],["dead",{"r":"3"}],["stubborn",{"r":"4"}],["a",{"r":"5"}],["b",{"r":"6"}]]}],"o":0,"h":{"5":{"t":"list","i":[]},"6":{"t":"list","i":[]}}},{"l":8,"f":[{"n":"main","v":[["left",{"r":"1"}],["flaky",{"r":"2"}],["dead",{"r":"3"}],["stubborn",{"r":"4"}],["a",{"r":"5"}],["b",{"r":"6"}]],"l":17},{"n":"stubborn","v":[["fetch",{"r":"2"}],["wait","append"],["tries","5"]]}],"o":0,"e":"call"},{"l":9,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"2"}],["wait","append"],["tries","5"],["n","0"]]}],"o":0,"t":[9,1],"b":1},{"l":10,"o":0,"t":[9,1]},{"l":1,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"2"}],["wait","append"],["tries","5"],["n","0"]],"l":11},{"n":"flaky","v":[]}],"o":0,"e":"call"},{"l":2,"f":[0,0,{"n":"flaky","v":[["x","TimeoutError"]]}],"o":0,"h":{"1":{"t":"list","i":["TimeoutError","'ok'"]}}},{"l":3,"o":0,"b":0},{"l":5,"o":0,"e":"exc","err":"TimeoutError"},{"l":11,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"2"}],["wait","append"],["tries","5"],["n","0"]]}],"o":0,"t":[9,1],"e":"exc","err":"TimeoutError"},{"l":12,"o":0,"t":[9,1],"e":"catch","err":"TimeoutError"},{"l":13,"o":0,"t":[9,1],"b":0},{"l":15,"o":0,"t":[9,1],"h":{"5":{"t":"list","i":["1"]}}},{"l":9,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"2"}],["wait","append"],["tries","5"],["n","1"]]}],"o":0,"t":[9,2],"b":1},{"l":10,"o":0,"t":[9,2]},{"l":1,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"2"}],["wait","append"],["tries","5"],["n","1"]],"l":11},{"n":"flaky","v":[]}],"o":0,"e":"call"},{"l":2,"f":[0,0,{"n":"flaky","v":[["x","TimeoutError"]]}],"o":0,"h":{"1":{"t":"list","i":["'ok'"]}}},{"l":3,"o":0,"b":0},{"l":5,"o":0,"e":"exc","err":"TimeoutError"},{"l":11,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"2"}],["wait","append"],["tries","5"],["n","1"]]}],"o":0,"t":[9,2],"e":"exc","err":"TimeoutError"},{"l":12,"o":0,"t":[9,2],"e":"catch","err":"TimeoutError"},{"l":13,"o":0,"t":[9,2],"b":0},{"l":15,"o":0,"t":[9,2],"h":{"5":{"t":"list","i":["1","2"]}}},{"l":9,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"2"}],["wait","append"],["tries","5"],["n","2"]]}],"o":0,"t":[9,3],"b":1},{"l":10,"o":0,"t":[9,3]},{"l":1,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"2"}],["wait","append"],["tries","5"],["n","2"]],"l":11},{"n":"flaky","v":[]}],"o":0,"e":"call"},{"l":2,"f":[0,0,{"n":"flaky","v":[["x","'ok'"]]}],"o":0,"h":{"1":{"t":"list","i":[]}}},{"l":3,"o":0,"b":1},{"l":4,"o":0,"e":"return","rv":"'ok'"},{"l":11,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"2"}],["wait","append"],["tries","5"],["n","2"]]}],"o":0,"t":[9,3],"e":"return","rv":"'ok'"},{"l":17,"f":[{"n":"main","v":[["left",{"r":"1"}],["flaky",{"r":"2"}],["dead",{"r":"3"}],["stubborn",{"r":"4"}],["a",{"r":"5"}],["b",{"r":"6"}],["got","'ok'"]]}],"o":0},{"l":18,"o":0},{"l":8,"f":[{"n":"main","v":[["left",{"r":"1"}],["flaky",{"r":"2"}],["dead",{"r":"3"}],["stubborn",{"r":"4"}],["a",{"r":"5"}],["b",{"r":"6"}],["got","'ok'"]],"l":19},{"n":"stubborn","v":[["fetch",{"r":"3"}],["wait","append"],["tries","3"]]}],"o":0,"e":"call"},{"l":9,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"3"}],["wait","append"],["tries","3"],["n","0"]]}],"o":0,"t":[9,1],"b":1},{"l":10,"o":0,"t":[9,1]},{"l":6,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"3"}],["wait","append"],["tries","3"],["n","0"]],"l":11},{"n":"dead","v":[]}],"o":0,"e":"call"},{"l":7,"o":0,"e":"exc","err":"TimeoutError"},{"l":11,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"3"}],["wait","append"],["tries","3"],["n","0"]]}],"o":0,"t":[9,1],"e":"exc","err":"TimeoutError"},{"l":12,"o":0,"t":[9,1],"e":"catch","err":"TimeoutError"},{"l":13,"o":0,"t":[9,1],"b":0},{"l":15,"o":0,"t":[9,1],"h":{"6":{"t":"list","i":["1"]}}},{"l":9,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"3"}],["wait","append"],["tries","3"],["n","1"]]}],"o":0,"t":[9,2],"b":1},{"l":10,"o":0,"t":[9,2]},{"l":6,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"3"}],["wait","append"],["tries","3"],["n","1"]],"l":11},{"n":"dead","v":[]}],"o":0,"e":"call"},{"l":7,"o":0,"e":"exc","err":"TimeoutError"},{"l":11,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"3"}],["wait","append"],["tries","3"],["n","1"]]}],"o":0,"t":[9,2],"e":"exc","err":"TimeoutError"},{"l":12,"o":0,"t":[9,2],"e":"catch","err":"TimeoutError"},{"l":13,"o":0,"t":[9,2],"b":0},{"l":15,"o":0,"t":[9,2],"h":{"6":{"t":"list","i":["1","2"]}}},{"l":9,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"3"}],["wait","append"],["tries","3"],["n","2"]]}],"o":0,"t":[9,3],"b":1},{"l":10,"o":0,"t":[9,3]},{"l":6,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"3"}],["wait","append"],["tries","3"],["n","2"]],"l":11},{"n":"dead","v":[]}],"o":0,"e":"call"},{"l":7,"o":0,"e":"exc","err":"TimeoutError"},{"l":11,"f":[0,{"n":"stubborn","v":[["fetch",{"r":"3"}],["wait","append"],["tries","3"],["n","2"]]}],"o":0,"t":[9,3],"e":"exc","err":"TimeoutError"},{"l":12,"o":0,"t":[9,3],"e":"catch","err":"TimeoutError"},{"l":13,"o":0,"t":[9,3],"b":1},{"l":14,"o":0,"t":[9,3],"e":"exc","err":"TimeoutError"},{"l":19,"f":[{"n":"main","v":[["left",{"r":"1"}],["flaky",{"r":"2"}],["dead",{"r":"3"}],["stubborn",{"r":"4"}],["a",{"r":"5"}],["b",{"r":"6"}],["got","'ok'"]]}],"o":0,"e":"exc","err":"TimeoutError"},{"l":20,"o":0,"e":"catch","err":"TimeoutError"},{"l":21,"o":0,"h":{"6":{"t":"list","i":["1","2","'gave up'"]}}}],"out":""},"91k0gcf":{"steps":[{"l":0,"f":[{"n":"main","v":[["NOW",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'Rome'",{"r":"2"}],["'Oslo'",{"r":"3"}],["'Bonn'",{"r":"4"}]]},"2":{"t":"dict","k":[["'temp'","21"]]},"3":{"t":"dict","k":[["'temp'","4"]]},"4":{"t":"dict","k":[["'temp'","12"]]}}},{"l":3,"f":[{"n":"main","v":[["NOW",{"r":"1"}],["fetch",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"function","s":"fetch"}}},{"l":5,"f":[{"n":"main","v":[["NOW",{"r":"1"}],["fetch",{"r":"5"}],["report",{"r":"6"}]]}],"o":0,"h":{"6":{"t":"function","s":"report"}}}],"out":""},"hvecph92":{"steps":[{"l":0,"f":[{"n":"main","v":[["good",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'status'","200"],["'json'",{"r":"2"}]]},"2":{"t":"dict","k":[["'title'","'Fog'"]]}}},{"l":2,"f":[{"n":"main","v":[["good",{"r":"1"}],["bad",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"dict","k":[["'status'","404"],["'json'",{"r":"4"}]]},"4":{"t":"dict","k":[["'detail'","'no book'"]]}}},{"l":4,"f":[{"n":"main","v":[["good",{"r":"1"}],["bad",{"r":"3"}],["title",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"function","s":"title"}}},{"l":8,"o":0},{"l":4,"f":[{"n":"main","v":[["good",{"r":"1"}],["bad",{"r":"3"}],["title",{"r":"5"}]],"l":9},{"n":"title","v":[["answer",{"r":"3"}]]}],"o":0,"e":"call"},{"l":5,"o":0,"b":1},{"l":6,"o":0,"e":"exc","err":"ValueError: 404"},{"l":9,"f":[{"n":"main","v":[["good",{"r":"1"}],["bad",{"r":"3"}],["title",{"r":"5"}]]}],"o":0,"e":"exc","err":"ValueError: 404"},{"l":11,"f":[{"n":"main","v":[["good",{"r":"1"}],["bad",{"r":"3"}],["title",{"r":"5"}],["e",{"r":"6"}]]}],"o":0,"e":"catch","err":"ValueError: 404","h":{"6":{"t":"ValueError","s":"404"}}},{"l":12,"f":[{"n":"main","v":[["good",{"r":"1"}],["bad",{"r":"3"}],["title",{"r":"5"}],["end",{"r":"7"}]]}],"o":0,"h":{"7":{"t":"tuple","i":["404"]}}}],"out":""},"sjfm639r":{"steps":[{"l":0,"f":[{"n":"main","v":[["fetch",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"fetch"}}},{"l":7,"f":[{"n":"main","v":[["fetch",{"r":"1"}],["tries",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[]}}},{"l":8,"f":[{"n":"main","v":[["fetch",{"r":"1"}],["tries",{"r":"2"}],["dead",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"dead"}}},{"l":13,"o":0},{"l":0,"f":[{"n":"main","v":[["fetch",{"r":"1"}],["tries",{"r":"2"}],["dead",{"r":"3"}]],"l":14},{"n":"fetch","v":[["ask",{"r":"3"}]]}],"o":0,"e":"call"},{"l":1,"f":[0,{"n":"fetch","v":[["ask",{"r":"3"}],["n","0"]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":0,"t":[1,1]},{"l":8,"f":[0,{"n":"fetch","v":[["ask",{"r":"3"}],["n","0"]],"l":3},{"n":"dead","v":[]}],"o":0,"e":"call"},{"l":9,"o":0,"h":{"2":{"t":"list","i":["1"]}}},{"l":10,"o":0,"b":0},{"l":12,"o":0,"e":"exc","err":"TimeoutError"},{"l":3,"f":[0,{"n":"fetch","v":[["ask",{"r":"3"}],["n","0"]]}],"o":0,"t":[1,1],"e":"exc","err":"TimeoutError"},{"l":4,"o":0,"t":[1,1],"e":"catch","err":"TimeoutError"},{"l":5,"o":0,"t":[1,1],"b":0},{"l":1,"f":[0,{"n":"fetch","v":[["ask",{"r":"3"}],["n","1"]]}],"o":0,"t":[1,2],"b":1},{"l":2,"o":0,"t":[1,2]},{"l":8,"f":[0,{"n":"fetch","v":[["ask",{"r":"3"}],["n","1"]],"l":3},{"n":"dead","v":[]}],"o":0,"e":"call"},{"l":9,"o":0,"h":{"2":{"t":"list","i":["1","1"]}}},{"l":10,"o":0,"b":0},{"l":12,"o":0,"e":"exc","err":"TimeoutError"},{"l":3,"f":[0,{"n":"fetch","v":[["ask",{"r":"3"}],["n","1"]]}],"o":0,"t":[1,2],"e":"exc","err":"TimeoutError"},{"l":4,"o":0,"t":[1,2],"e":"catch","err":"TimeoutError"},{"l":5,"o":0,"t":[1,2],"b":0},{"l":1,"f":[0,{"n":"fetch","v":[["ask",{"r":"3"}],["n","2"]]}],"o":0,"t":[1,3],"b":1},{"l":2,"o":0,"t":[1,3]},{"l":8,"f":[0,{"n":"fetch","v":[["ask",{"r":"3"}],["n","2"]],"l":3},{"n":"dead","v":[]}],"o":0,"e":"call"},{"l":9,"o":0,"h":{"2":{"t":"list","i":["1","1","1"]}}},{"l":10,"o":0,"b":0},{"l":12,"o":0,"e":"exc","err":"TimeoutError"},{"l":3,"f":[0,{"n":"fetch","v":[["ask",{"r":"3"}],["n","2"]]}],"o":0,"t":[1,3],"e":"exc","err":"TimeoutError"},{"l":4,"o":0,"t":[1,3],"e":"catch","err":"TimeoutError"},{"l":5,"o":0,"t":[1,3],"b":1},{"l":6,"o":0,"t":[1,3],"e":"exc","err":"TimeoutError"},{"l":14,"f":[{"n":"main","v":[["fetch",{"r":"1"}],["tries",{"r":"2"}],["dead",{"r":"3"}]]}],"o":0,"e":"exc","err":"TimeoutError"},{"l":16,"o":0,"e":"catch","err":"TimeoutError"},{"l":17,"f":[{"n":"main","v":[["fetch",{"r":"1"}],["tries",{"r":"2"}],["dead",{"r":"3"}],["end","'TimeoutError'"]]}],"o":0}],"out":""},"txumlpcx":{"steps":[{"l":0,"f":[{"n":"main","v":[["asked",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[]}}},{"l":1,"f":[{"n":"main","v":[["asked",{"r":"1"}],["fetch",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"fetch"}}},{"l":4,"f":[{"n":"main","v":[["asked",{"r":"1"}],["fetch",{"r":"2"}],["Cache",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"class","s":"Cache"}}},{"l":5,"f":[{"n":"main","v":[["asked",{"r":"1"}],["fetch",{"r":"2"}],["Cache",{"r":"3"}]],"l":16},{"n":"Cache.__init__","v":[["self",{"r":"4"}],["fetch",{"r":"2"}]]}],"o":0,"e":"call","h":{"4":{"t":"Cache","k":[]}}},{"l":6,"o":0,"h":{"4":{"t":"Cache","k":[["fetch",{"r":"2"}]]}}},{"l":7,"o":0,"e":"return","h":{"4":{"t":"Cache","k":[["fetch",{"r":"2"}],["known",{"r":"5"}]]},"5":{"t":"dict","k":[]}}},{"l":16,"f":[{"n":"main","v":[["asked",{"r":"1"}],["fetch",{"r":"2"}],["Cache",{"r":"3"}],["c",{"r":"4"}]]}],"o":0},{"l":9,"f":[{"n":"main","v":[["asked",{"r":"1"}],["fetch",{"r":"2"}],["Cache",{"r":"3"}],["c",{"r":"4"}]],"l":17},{"n":"Cache.get","v":[["self",{"r":"4"}],["url","'a'"]]}],"o":0,"e":"call"},{"l":10,"o":0,"b":1},{"l":1,"f":[0,{"n":"Cache.get","v":[["self",{"r":"4"}],["url","'a'"]],"l":11},{"n":"fetch","v":[["url","'a'"]]}],"o":0,"e":"call"},{"l":2,"o":0,"h":{"1":{"t":"list","i":["'a'"]}}},{"l":3,"o":0,"e":"return","rv":"'A'"},{"l":11,"f":[0,{"n":"Cache.get","v":[["self",{"r":"4"}],["url","'a'"]]}],"o":0,"h":{"5":{"t":"dict","k":[["'a'","'A'"]]}}},{"l":12,"o":0,"e":"return","rv":"'A'"},{"l":9,"o":0,"e":"call"},{"l":10,"o":0,"b":0},{"l":12,"o":0,"e":"return","rv":"'A'"},{"l":9,"f":[0,{"n":"Cache.get","v":[["self",{"r":"4"}],["url","'b'"]]}],"o":0,"e":"call"},{"l":10,"o":0,"b":1},{"l":1,"f":[0,{"n":"Cache.get","v":[["self",{"r":"4"}],["url","'b'"]],"l":11},{"n":"fetch","v":[["url","'b'"]]}],"o":0,"e":"call"},{"l":2,"o":0,"h":{"1":{"t":"list","i":["'a'","'b'"]}}},{"l":3,"o":0,"e":"return","rv":"'B'"},{"l":11,"f":[0,{"n":"Cache.get","v":[["self",{"r":"4"}],["url","'b'"]]}],"o":0,"h":{"5":{"t":"dict","k":[["'a'","'A'"],["'b'","'B'"]]}}},{"l":12,"o":0,"e":"return","rv":"'B'"},{"l":17,"f":[{"n":"main","v":[["asked",{"r":"1"}],["fetch",{"r":"2"}],["Cache",{"r":"3"}],["c",{"r":"4"}],["got",{"r":"6"}]]}],"o":0,"h":{"6":{"t":"list","i":["'A'","'A'","'B'"]}}},{"l":14,"f":[{"n":"main","v":[["asked",{"r":"1"}],["fetch",{"r":"2"}],["Cache",{"r":"3"}],["c",{"r":"4"}],["got",{"r":"6"}]],"l":18},{"n":"Cache.forget","v":[["self",{"r":"4"}],["url","'a'"]]}],"o":0,"e":"call"},{"l":15,"o":0,"e":"return","h":{"5":{"t":"dict","k":[["'b'","'B'"]]}}},{"l":18,"f":[{"n":"main","v":[["asked",{"r":"1"}],["fetch",{"r":"2"}],["Cache",{"r":"3"}],["c",{"r":"4"}],["got",{"r":"6"}]]}],"o":0},{"l":14,"f":[{"n":"main","v":[["asked",{"r":"1"}],["fetch",{"r":"2"}],["Cache",{"r":"3"}],["c",{"r":"4"}],["got",{"r":"6"}]],"l":19},{"n":"Cache.forget","v":[["self",{"r":"4"}],["url","'zzz'"]]}],"o":0,"e":"call"},{"l":15,"o":0,"e":"return"},{"l":19,"f":[{"n":"main","v":[["asked",{"r":"1"}],["fetch",{"r":"2"}],["Cache",{"r":"3"}],["c",{"r":"4"}],["got",{"r":"6"}]]}],"o":0},{"l":9,"f":[{"n":"main","v":[["asked",{"r":"1"}],["fetch",{"r":"2"}],["Cache",{"r":"3"}],["c",{"r":"4"}],["got",{"r":"6"}]],"l":20},{"n":"Cache.get","v":[["self",{"r":"4"}],["url","'a'"]]}],"o":0,"e":"call"},{"l":10,"o":0,"b":1},{"l":1,"f":[0,{"n":"Cache.get","v":[["self",{"r":"4"}],["url","'a'"]],"l":11},{"n":"fetch","v":[["url","'a'"]]}],"o":0,"e":"call"},{"l":2,"o":0,"h":{"1":{"t":"list","i":["'a'","'b'","'a'"]}}},{"l":3,"o":0,"e":"return","rv":"'A'"},{"l":11,"f":[0,{"n":"Cache.get","v":[["self",{"r":"4"}],["url","'a'"]]}],"o":0,"h":{"5":{"t":"dict","k":[["'b'","'B'"],["'a'","'A'"]]}}},{"l":12,"o":0,"e":"return","rv":"'A'"},{"l":20,"f":[{"n":"main","v":[["asked",{"r":"1"}],["fetch",{"r":"2"}],["Cache",{"r":"3"}],["c",{"r":"4"}],["got",{"r":"6"}]]}],"o":0}],"out":""},"yej87d4b":{"steps":[{"l":0,"f":[{"n":"main","v":[["verdict",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"verdict"}}}],"out":""}}`);export{l as default,h as traces};
