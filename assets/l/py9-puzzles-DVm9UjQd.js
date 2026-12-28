import{H as e,I as n}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const o=e("py9-puzzles","P9.0",[n("Who Reads the Most?","books",2,`import sqlite3
def db(rows):
    con = sqlite3.connect(":memory:")
    con.execute("""CREATE TABLE loans(
        who, book, day, back)""")
    con.executemany("INSERT INTO loans"
        " VALUES(?, ?, ?, ?)", rows)
    return con
SMALL = db([("Bo", "Fog", 1, 10),
    ("Ida", "Fog", 12, None),
    ("Bo", "Owls", 5, 8),
    ("Bo", "Soup", 90, None)])
BIG = db([("Cem", "Soup", 30, 48),
    ("Bo", "Moon", 52, 65),
    ("Bo", "Owls", 19, 36),
    ("Ida", "Maps", 6, 25),
    ("Cem", "Moon", 83, None),
    ("Ana", "Ladders", 20, 29),
    ("Ana", "Fog", 78, None),
    ("Bo", "Moon", 27, 44),
    ("Ana", "Fog", 1, 21),
    ("Ana", "Moon", 67, 81),
    ("Ida", "Moon", 7, 19),
    ("Pia", "Maps", 60, 67),
    ("Cem", "Fog", 50, 59),
    ("Bo", "Owls", 2, 7),
    ("Ana", "Fog", 65, 75),
    ("Bo", "Ladders", 3, 14),
    ("Ana", "Ladders", 69, 85),
    ("Bo", "Fog", 34, 48),
    ("Pia", "Maps", 29, 35),
    ("Cem", "Owls", 62, 71),
    ("Pia", "Owls", 73, 87),
    ("Ida", "Moon", 1, 4),
    ("Bo", "Maps", 82, None),
    ("Ida", "Ladders", 38, 57),
    ("Cem", "Owls", 45, 54),
    ("Pia", "Soup", 61, 76),
    ("Ida", "Maps", 69, 72),
    ("Cem", "Soup", 4, 22),
    ("Ida", "Maps", 42, 49),
    ("Bo", "Soup", 89, None)])`,["The table `loans` has the columns `who`, `book`, `day` (borrowed) and `back` (returned). The days are numbers from 1 to 100. `back` is `NULL` if the book is still out. Write `part1(con)`: a list of tuples `(who, number of loans)`, the most first. With the same number, sort by name. For `SMALL`, it is `[('Bo', 3), ('Ida', 1)]`.",`def part1(con):
    return con.execute("""
        SELECT who, COUNT(*) AS n FROM loans
        GROUP BY who ORDER BY n DESC, who""").fetchall()`,"One group per person, count the rows, sort by two things. SQL does all of it in one sentence.","`GROUP BY` makes the groups. `ORDER BY` can take two columns.",{"part1(SMALL)":"[('Bo', 3), ('Ida', 1)]","part1(BIG)":"[('Bo', 8), ('Ana', 6), ('Cem', 6), ('Ida', 6), ('Pia', 4)]"}],["Today is day 100. Write `part2(con)`: which book was out for the **most days** in total, and for how many? A loan from day 1 to day 10 is 9 days, and a book that is still out counts until today. Return a tuple. For `SMALL`, it is `('Fog', 97)`: 9 + 88.",`def part2(con):
    return con.execute("""
        SELECT book,
               SUM(COALESCE(back, 100) - day) AS days
        FROM loans GROUP BY book
        ORDER BY days DESC LIMIT 1""").fetchone()`,"`COALESCE(back, 100)` takes the first value that isn’t `NULL`. Without it, `NULL - 12` is `NULL`, and `SUM` silently leaves the row out. This is a very common mistake in reports.","What does SQL calculate for `NULL - 12`? Give `NULL` a value first.",{"part2(SMALL)":"('Fog', 97)","part2(BIG)":"('Moon', 76)"}]),n("The Moody Server","server",3,`class Server:
    """gives the names page by page"""
    def __init__(self, names, bad=()):
        self.names, self.bad = names, set(bad)
        self.calls = 0
    def get(self, page):
        self.calls += 1
        if self.calls in self.bad:
            raise TimeoutError("too slow")
        i = (page - 1) * 5
        more = i + 5 < len(self.names)
        return {"items": self.names[i:i + 5],
                "next": page + 1 if more else None}
ABC = list("abcdefghijkl")`,["A server gives you a long list in pages. `server.get(1)` returns a dict: `items` is a list with at most five names, and `next` is the number of the next page, or `None` on the last one. Write `part1(server)`: all names in one list. For a server with 12 letters, it is a list with all 12.",`def part1(server):
    names, page = [], 1
    while page is not None:
        answer = server.get(page)
        names += answer["items"]
        page = answer["next"]
    return names`,"The server decides when it is finished, so you need a `while` and not a `for`. Many APIs with long lists work like this.","A loop that goes on as long as `next` isn’t `None`.",{"part1(Server(ABC))":"['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l']","part1(Server(ABC[:3]))":"['a', 'b', 'c']","part1(Server(ABC[:10]))":"['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j']"}],["Now the server is sometimes too slow and raises a `TimeoutError`. Write `part2(server)`: try the **same** page again. For each page, make at most 3 attempts. If it fails three times in a row for one page, let the error through. No name may be missing or appear twice.",`def fetch(server, page):
    for turn in range(3):
        try:
            return server.get(page)
        except TimeoutError:
            if turn == 2:
                raise

def part2(server):
    names, page = [], 1
    while page is not None:
        answer = fetch(server, page)
        names += answer["items"]
        page = answer["next"]
    return names`,"One small function does the trying, the other one the turning of pages. If you mix the two loops, you easily lose a page or read one twice.","Write a second function that gets **one** page and tries up to three times. `raise` without anything lets the error through.",{"tell(ABC, [2, 3])":"(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l'], 5)","tell(ABC, [1, 3, 5])":"(['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l'], 6)","tell(ABC, [2, 3, 4])":"('gave up', 4)","tell(ABC[:4], [])":"(['a', 'b', 'c', 'd'], 1)"},`def tell(names, bad):
    s = Server(names, bad)
    try:
        r = part2(s)
    except TimeoutError:
        r = "gave up"
    return r, s.calls`]),n("Four Weather Stations","weather",2,`EX = """day,place,t
1,Hill,5
1,Bay,14
2,Hill,11
2,Bay,15
3,Hill,2
3,Bay,18"""
TEXT = """day,place,t
1,Hill,8
1,Bay,15
1,Dune,23
1,Port,13
2,Hill,12
2,Bay,18
2,Dune,22
2,Port,21
3,Hill,3
3,Bay,18
3,Dune,16
3,Port,11
4,Hill,4
4,Bay,10
4,Dune,26
4,Port,17
5,Hill,6
5,Bay,21
5,Dune,16
5,Port,11
6,Hill,5
6,Bay,19
6,Dune,14
6,Port,19
7,Hill,11
7,Bay,21
7,Dune,26
7,Port,20
8,Hill,9
8,Bay,20
8,Dune,18
8,Port,13
9,Hill,9
9,Bay,20
9,Dune,17
9,Port,17
10,Hill,12
10,Bay,18
10,Dune,26
10,Port,13
11,Hill,13
11,Bay,21
11,Dune,20
11,Port,20
12,Hill,12
12,Bay,15
12,Dune,26
12,Port,14
13,Hill,9
13,Bay,13
13,Dune,13
13,Port,10
14,Hill,14
14,Bay,15
14,Dune,25
14,Port,20"""`,["Each line has a day, a place and a temperature. Write `part1(text)`: at which place is the difference between the warmest and the coldest day the largest, and how big is it? Return a tuple. For `EX`, it is `('Hill', 9)`. (Use `csv`, SQL or pandas, as you like.)",`import csv

def read(text):
    return [(int(r["day"]), r["place"], int(r["t"]))
            for r in csv.DictReader(text.splitlines())]

def part1(text):
    places = {}
    for day, place, t in read(text):
        places.setdefault(place, []).append(t)
    diff = {p: max(ts) - min(ts)
            for p, ts in places.items()}
    best = max(diff, key=diff.get)
    return best, diff[best]`,'With pandas, it is one line for the groups: `df.groupby("place")["t"].agg(lambda s: s.max() - s.min())`. For such small data, both ways are good.',"Collect the temperatures for each place first.",{"part1(EX)":"('Hill', 9)","part1(TEXT)":"('Dune', 13)"}],["Write `part2(text)`: on which days was it warmer than **on the day before**, at **every** place? Return a sorted list of the days. For `EX`, it is `[2]`: on day 3, Hill was colder.",`def part2(text):
    temp = {(d, p): t for d, p, t in read(text)}
    places = {p for d, p in temp}
    days = sorted({d for d, p in temp})
    return [d for d in days[1:]
            if all(temp[d, p] > temp[d - 1, p]
                   for p in places)]`,"A tuple as the key makes the question easy: `temp[d, p]` against `temp[d - 1, p]`. And `all` stops at the first place where it isn’t true.","You need to find a temperature by day **and** place. What could be the key of a dict?",{"part2(EX)":"[2]","part2(TEXT)":"[7, 14]"}])]),l=JSON.parse(`{"15164nqig":{"steps":[{"l":0,"f":[{"n":"main","v":[["Server",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Server"}}},{"l":13,"f":[{"n":"main","v":[["Server",{"r":"1"}],["ABC",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["'a'","'b'","'c'","'d'","'e'","'f'","'g'","'h'","'i'","'j'","'k'","'l'"]}}},{"l":14,"f":[{"n":"main","v":[["Server",{"r":"1"}],["ABC",{"r":"2"}],["part1",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part1"}}}],"out":""},"152ex6010d":{"steps":[{"l":0,"f":[{"n":"main","v":[["EX","'day,place,t\\\\n1,Hill,5\\\\n1,Bay,14\\\\n2,…'"]]}],"o":0},{"l":7,"f":[{"n":"main","v":[["EX","'day,place,t\\\\n1,Hill,5\\\\n1,Bay,14\\\\n2,…'"],["TEXT","'day,place,t\\\\n1,Hill,8\\\\n1,Bay,15\\\\n1,…'"]]}],"o":0},{"l":64,"o":0},{"l":66,"f":[{"n":"main","v":[["EX","'day,place,t\\\\n1,Hill,5\\\\n1,Bay,14\\\\n2,…'"],["TEXT","'day,place,t\\\\n1,Hill,8\\\\n1,Bay,15\\\\n1,…'"],["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":70,"f":[{"n":"main","v":[["EX","'day,place,t\\\\n1,Hill,5\\\\n1,Bay,14\\\\n2,…'"],["TEXT","'day,place,t\\\\n1,Hill,8\\\\n1,Bay,15\\\\n1,…'"],["read",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":79,"f":[{"n":"main","v":[["EX","'day,place,t\\\\n1,Hill,5\\\\n1,Bay,14\\\\n2,…'"],["TEXT","'day,place,t\\\\n1,Hill,8\\\\n1,Bay,15\\\\n1,…'"],["read",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"1obc024t8":{"steps":[{"l":0,"f":[{"n":"main","v":[["EX","'day,place,t\\\\n1,Hill,5\\\\n1,Bay,14\\\\n2,…'"]]}],"o":0},{"l":7,"f":[{"n":"main","v":[["EX","'day,place,t\\\\n1,Hill,5\\\\n1,Bay,14\\\\n2,…'"],["TEXT","'day,place,t\\\\n1,Hill,8\\\\n1,Bay,15\\\\n1,…'"]]}],"o":0},{"l":64,"o":0},{"l":66,"f":[{"n":"main","v":[["EX","'day,place,t\\\\n1,Hill,5\\\\n1,Bay,14\\\\n2,…'"],["TEXT","'day,place,t\\\\n1,Hill,8\\\\n1,Bay,15\\\\n1,…'"],["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":70,"f":[{"n":"main","v":[["EX","'day,place,t\\\\n1,Hill,5\\\\n1,Bay,14\\\\n2,…'"],["TEXT","'day,place,t\\\\n1,Hill,8\\\\n1,Bay,15\\\\n1,…'"],["read",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""},"1uy13kb124":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"db"}}},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]],"l":8},{"n":"db","v":[["rows",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"list","i":[{"r":"3"},{"r":"4"},{"r":"5"},{"r":"6"}]},"3":{"t":"tuple","i":["'Bo'","'Fog'","1","10"]},"4":{"t":"tuple","i":["'Ida'","'Fog'","12","None"]},"5":{"t":"tuple","i":["'Bo'","'Owls'","5","8"]},"6":{"t":"tuple","i":["'Bo'","'Soup'","90","None"]}}},{"l":2,"f":[0,{"n":"db","v":[["rows",{"r":"2"}],["con",{"r":"7"}]]}],"o":0,"h":{"7":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":3,"o":0},{"l":5,"o":0},{"l":7,"o":0,"e":"return","rv":{"r":"7"}},{"l":8,"f":[{"n":"main","v":[["db",{"r":"1"}],["SMALL",{"r":"7"}]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}],["SMALL",{"r":"7"}]],"l":12},{"n":"db","v":[["rows",{"r":"8"}]]}],"o":0,"e":"call","h":{"8":{"t":"list","i":[{"r":"9"},{"r":"10"},{"r":"11"},{"r":"12"},{"r":"13"},{"r":"14"},{"r":"15"},{"r":"16"},{"r":"17"},{"r":"18"},{"r":"19"},{"r":"20"},"…"]},"9":{"t":"tuple","i":["'Cem'","'Soup'","30","48"]},"10":{"t":"tuple","i":["'Bo'","'Moon'","52","65"]},"11":{"t":"tuple","i":["'Bo'","'Owls'","19","36"]},"12":{"t":"tuple","i":["'Ida'","'Maps'","6","25"]},"13":{"t":"tuple","i":["'Cem'","'Moon'","83","None"]},"14":{"t":"tuple","i":["'Ana'","'Ladders'","20","29"]},"15":{"t":"tuple","i":["'Ana'","'Fog'","78","None"]},"16":{"t":"tuple","i":["'Bo'","'Moon'","27","44"]},"17":{"t":"tuple","i":["'Ana'","'Fog'","1","21"]},"18":{"t":"tuple","i":["'Ana'","'Moon'","67","81"]},"19":{"t":"tuple","i":["'Ida'","'Moon'","7","19"]},"20":{"t":"tuple","i":["'Pia'","'Maps'","60","67"]}}},{"l":2,"f":[0,{"n":"db","v":[["rows",{"r":"8"}],["con",{"r":"21"}]]}],"o":0,"h":{"21":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":3,"o":0},{"l":5,"o":0},{"l":7,"o":0,"e":"return","rv":{"r":"21"}},{"l":12,"f":[{"n":"main","v":[["db",{"r":"1"}],["SMALL",{"r":"7"}],["BIG",{"r":"21"}]]}],"o":0},{"l":42,"f":[{"n":"main","v":[["db",{"r":"1"}],["SMALL",{"r":"7"}],["BIG",{"r":"21"}],["part1",{"r":"22"}]]}],"o":0,"h":{"22":{"t":"function","s":"part1"}}}],"out":""},"m4sf1v17q":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"db"}}},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]],"l":8},{"n":"db","v":[["rows",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"list","i":[{"r":"3"},{"r":"4"},{"r":"5"},{"r":"6"}]},"3":{"t":"tuple","i":["'Bo'","'Fog'","1","10"]},"4":{"t":"tuple","i":["'Ida'","'Fog'","12","None"]},"5":{"t":"tuple","i":["'Bo'","'Owls'","5","8"]},"6":{"t":"tuple","i":["'Bo'","'Soup'","90","None"]}}},{"l":2,"f":[0,{"n":"db","v":[["rows",{"r":"2"}],["con",{"r":"7"}]]}],"o":0,"h":{"7":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":3,"o":0},{"l":5,"o":0},{"l":7,"o":0,"e":"return","rv":{"r":"7"}},{"l":8,"f":[{"n":"main","v":[["db",{"r":"1"}],["SMALL",{"r":"7"}]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}],["SMALL",{"r":"7"}]],"l":12},{"n":"db","v":[["rows",{"r":"8"}]]}],"o":0,"e":"call","h":{"8":{"t":"list","i":[{"r":"9"},{"r":"10"},{"r":"11"},{"r":"12"},{"r":"13"},{"r":"14"},{"r":"15"},{"r":"16"},{"r":"17"},{"r":"18"},{"r":"19"},{"r":"20"},"…"]},"9":{"t":"tuple","i":["'Cem'","'Soup'","30","48"]},"10":{"t":"tuple","i":["'Bo'","'Moon'","52","65"]},"11":{"t":"tuple","i":["'Bo'","'Owls'","19","36"]},"12":{"t":"tuple","i":["'Ida'","'Maps'","6","25"]},"13":{"t":"tuple","i":["'Cem'","'Moon'","83","None"]},"14":{"t":"tuple","i":["'Ana'","'Ladders'","20","29"]},"15":{"t":"tuple","i":["'Ana'","'Fog'","78","None"]},"16":{"t":"tuple","i":["'Bo'","'Moon'","27","44"]},"17":{"t":"tuple","i":["'Ana'","'Fog'","1","21"]},"18":{"t":"tuple","i":["'Ana'","'Moon'","67","81"]},"19":{"t":"tuple","i":["'Ida'","'Moon'","7","19"]},"20":{"t":"tuple","i":["'Pia'","'Maps'","60","67"]}}},{"l":2,"f":[0,{"n":"db","v":[["rows",{"r":"8"}],["con",{"r":"21"}]]}],"o":0,"h":{"21":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":3,"o":0},{"l":5,"o":0},{"l":7,"o":0,"e":"return","rv":{"r":"21"}},{"l":12,"f":[{"n":"main","v":[["db",{"r":"1"}],["SMALL",{"r":"7"}],["BIG",{"r":"21"}]]}],"o":0},{"l":42,"f":[{"n":"main","v":[["db",{"r":"1"}],["SMALL",{"r":"7"}],["BIG",{"r":"21"}],["part1",{"r":"22"}]]}],"o":0,"h":{"22":{"t":"function","s":"part1"}}},{"l":47,"f":[{"n":"main","v":[["db",{"r":"1"}],["SMALL",{"r":"7"}],["BIG",{"r":"21"}],["part1",{"r":"22"}],["part2",{"r":"23"}]]}],"o":0,"h":{"23":{"t":"function","s":"part2"}}}],"out":""},"yx37zgwr":{"steps":[{"l":0,"f":[{"n":"main","v":[["Server",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Server"}}},{"l":13,"f":[{"n":"main","v":[["Server",{"r":"1"}],["ABC",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["'a'","'b'","'c'","'d'","'e'","'f'","'g'","'h'","'i'","'j'","'k'","'l'"]}}},{"l":14,"f":[{"n":"main","v":[["Server",{"r":"1"}],["ABC",{"r":"2"}],["part1",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part1"}}},{"l":22,"f":[{"n":"main","v":[["Server",{"r":"1"}],["ABC",{"r":"2"}],["part1",{"r":"3"}],["fetch",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"function","s":"fetch"}}},{"l":30,"f":[{"n":"main","v":[["Server",{"r":"1"}],["ABC",{"r":"2"}],["part1",{"r":"3"}],["fetch",{"r":"4"}],["part2",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"function","s":"part2"}}},{"l":37,"f":[{"n":"main","v":[["Server",{"r":"1"}],["ABC",{"r":"2"}],["part1",{"r":"3"}],["fetch",{"r":"4"}],["part2",{"r":"5"}],["tell",{"r":"6"}]]}],"o":0,"h":{"6":{"t":"function","s":"tell"}}}],"out":""}}`);export{o as default,l as traces};
