import{l as r,c as a,m as l,y as h,a as e,k as d,t as u,B as c,z as b,d as p,v as i}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const t=(o,n={})=>i(o,{lang:"text",...n}),s=(o,n={})=>i(o,{lang:"pyx",...n}),w=r("py9-u4-l4-loans-api","Library API","Lend, look up, give back, delete, and test it all.","P9.4",[a("py9.4-crud","Now Ilse’s library goes online. These are four requests to the finished API. The status is on the right.",t(`POST   /loans                 201
  Fog for Ida
POST   /loans                 409
  Fog for Bo: already lent
PATCH  /loans/1               200
  Fog is back
POST   /loans                 201
  Fog for Bo`,{caption:"These four requests were sent to the real program."}),"The SQL is still in `Library` from unit 2.",{role:"hook"}),l("py9.4-crud py9.3-methods","Create, read, update, delete: together these are called ==CRUD==. Which route fits each situation?",{"Ida borrows a book":"`POST /loans`","Who has loan 1?":"`GET /loans/1`","The book comes back":"`PATCH /loans/1`","Ilse made a mistake, and the whole loan is wrong":"`DELETE /loans/1`"},"When a book comes back, the loan is **changed**: it gets a date and stays in the history. You delete it only if it was a mistake.","Does the loan disappear when the book comes back?"),h("py9.4-status-choice py2.3-dict-in","This is the most important part, without the web and without a database: return `201` if the book is free, and `409` if it is on loan. Put the lines in order.",`
def lend(title, who):
    if title in out:
        return 409
    out[title] = who
    return 201`,"First check, then store. In the other order, every book would already be on loan when you check it.","What must you check before you store the book?",{given:'out = {"Fog": "Bo"}',then:`print(lend("Soup", "Ida"))
print(lend("Soup", "Bo"))
print(out["Soup"])`,out:`201
409
Ida`}),e("py9.4-yield-dep","In the first version, there is one connection for everybody, opened at the top of the file. The first visitor gets this error. What is the solution?",["Open one connection for each request, in `get_lib`",["Start the server again","The next visitor will get the same error."],["Catch the error in every route","Then the routes would still have no database."]],"FastAPI answers visitors in several ==threads==, which work at the same time in one program. SQLite doesn’t allow a second thread to use the same connection. So every request needs its own. FastAPI may open and use it in two different threads, so you also write `connect(path, check_same_thread=False)`.","How many visitors should use the same connection?",{v:t(`sqlite3.ProgrammingError: SQLite
objects created in a thread can
only be used in that same thread.
…`)}),e("py9.4-status-choice py9.4-httpexception","This is the real route. Three things can go wrong here. Which status do you get if `book_id` is missing in the body?",["`422`, from the model",["`404`, from the first `if`","That is for a number that was sent, but no book has it."],["`409`, from the second `if`","For that, the book must exist and be on loan."]],"There are three checks. The model: is all the data there? The first `if`: does the book exist? The second `if`: is it free? Only then is the loan stored.","Who checks the body first?",{v:s(`def lend(new: NewLoan, lib: Lib):
    n = new.book_id
    if lib.book(n) is None:
        raise HTTPException(
            404, "no such book")
    if lib.is_out(n):
        raise HTTPException(
            409, "already lent")
    return lib.lend(n, new.who)`)}),a("py9.4-testclient","Does it work? A ==TestClient== sends real requests to your app, without a server and without a browser.",d(s(`def test_lend_twice(client):
    lend(client)
    r = lend(client)
    assert r.status_code == 409`),t(`$ uv run pytest -q
....                     [100%]
4 passed in 0.21s`,{caption:"`client` is the TestClient, and `lend` is a small function that sends a loan. You need `uv add --dev httpx2`."})),"Four tests, and no server is running."),e("py9.4-testclient py9.2-memory-test","This creates `client`. `use` tells FastAPI: if a route asks for `get_lib`, give it this library. Why is that useful?",["The tests never change Ilse’s real file",["The tests run without a database","There is a database with real SQL. But it is in memory and is gone after the test."],["The routes are faster","Maybe a little. But that isn’t the reason."]],"Every route asks `Depends` for its library, so one line replaces it for all of them. This works because no route opens the file itself.","What does `get_lib` open normally?",{v:s(`@pytest.fixture
def client():
    lib = Library(":memory:")
    use = app.dependency_overrides
    use[get_lib] = lambda: lib
    return TestClient(app)`)}),e("py9.4-testclient py4.4-read-failure","Somebody changed the route, and now a test fails. Which line is missing in the route?",["The check `if lib.is_out(n)`",["The check `if lib.book(n) is None`","Then unknown books would be accepted. But this book is known, and it was lent twice."],["`status_code=201` above the route","Then you would see `200 == 409`."]],"The second loan of the same book gave `201`, but it should give `409`. So the program no longer checks whether the book is on loan. The name of the test also tells you that.","What happened twice, and what was the answer?",{v:t(`    def test_lend_twice(client):
        lend(client)
>       assert lend(client)
            .status_code == 409
E       assert 201 == 409
…
1 failed, 3 passed in 0.29s`),sure:!0}),u("py9.4-status-choice py9.4-crud","Fog is in the library. Ida borrows it and brings it back (`PATCH`). Then Bo wants it. Which status does Bo get?","201","The old loan has a date, so it is no longer open. `is_out` looks only for loans with `back IS NULL`. This is the same useful test as in unit 2.","Is there an open loan for Fog at that moment?"),c("py9.4-crud py9.3-retry-post","The same request is sent twice by accident. Is that a problem?",["No problem","A problem"],[["“GET /loans/1”",0],["“POST /books, Soup”",1,"Now there are two Soups in the list."],["“DELETE /loans/1”",0,"It is deleted. The second time, you get a 404."],["“PATCH back = 05-20”",0,"The same date is written twice."],["“POST /messages”",1],["“GET /books?late=30”",0],["“POST /members, Pia”",1]],"`POST` creates something new each time. With the others, the result is the same after one request or two."),b("py9.4-crud py2.5-listcomp-if py9.1-null","Add a route: `GET /overdue`. Write its function: `overdue(loans, today)` returns **who** still has a book (`back` is `None`) with a `due` date before `today`.",`
def overdue(loans, today):
    return [l["who"]
            for l in loans
            if l["back"] is None
            and l["due"] < today]`,'`"05-01" < "05-20"` works because the month comes first. (Real dates need the year in front, or January comes before December.) Now you only need a route above it.',"There are two conditions: the book isn’t back, and the date is before today.",{given:`
LOANS = [
  {"who": "Bo", "back": None,
   "due": "05-01"},
  {"who": "Ida", "back": "05-09",
   "due": "05-02"},
  {"who": "Pia", "back": None,
   "due": "06-30"}]`,starter:"def overdue(loans, today):",tests:{'overdue(LOANS, "05-20")':"['Bo']",'overdue(LOANS, "07-01")':"['Bo', 'Pia']",'overdue([], "05-20")':"[]"},keys:["return","for","in loans","if","is None","and",'["who"]','["back"]','["due"]',"< today"]}),p(["You now have an API: lend, look up, give back, delete","`422`: the data is wrong. `404`: not found. `409`: already on loan","One connection for each request, with `Depends`","`TestClient` and `dependency_overrides`: tests with a database in memory","The SQL is still in one class"],"Your library now works over the internet.")],"mix"),k=JSON.parse(`{"3pui0g8i":{"steps":[{"l":0,"f":[{"n":"main","v":[["LOANS",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[{"r":"2"},{"r":"3"},{"r":"4"}]},"2":{"t":"dict","k":[["'who'","'Bo'"],["'back'","None"],["'due'","'05-01'"]]},"3":{"t":"dict","k":[["'who'","'Ida'"],["'back'","'05-09'"],["'due'","'05-02'"]]},"4":{"t":"dict","k":[["'who'","'Pia'"],["'back'","None"],["'due'","'06-30'"]]}}},{"l":7,"f":[{"n":"main","v":[["LOANS",{"r":"1"}],["overdue",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"function","s":"overdue"}}}],"out":""},"u5avml59":{"steps":[{"l":0,"f":[{"n":"main","v":[["out",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'Fog'","'Bo'"]]}}},{"l":1,"f":[{"n":"main","v":[["out",{"r":"1"}],["lend",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"lend"}}},{"l":1,"f":[{"n":"main","v":[["out",{"r":"1"}],["lend",{"r":"2"}]],"l":6},{"n":"lend","v":[["title","'Soup'"],["who","'Ida'"]]}],"o":0,"e":"call"},{"l":2,"o":0,"b":0},{"l":4,"o":0,"h":{"1":{"t":"dict","k":[["'Fog'","'Bo'"],["'Soup'","'Ida'"]]}}},{"l":5,"o":0,"e":"return","rv":"201"},{"l":6,"f":[{"n":"main","v":[["out",{"r":"1"}],["lend",{"r":"2"}]]}],"o":4},{"l":1,"f":[{"n":"main","v":[["out",{"r":"1"}],["lend",{"r":"2"}]],"l":7},{"n":"lend","v":[["title","'Soup'"],["who","'Bo'"]]}],"o":4,"e":"call"},{"l":2,"o":4,"b":1},{"l":3,"o":4,"e":"return","rv":"409"},{"l":7,"f":[{"n":"main","v":[["out",{"r":"1"}],["lend",{"r":"2"}]]}],"o":8},{"l":8,"o":12}],"out":"201\\n409\\nIda\\n"}}`);export{w as default,k as traces};
