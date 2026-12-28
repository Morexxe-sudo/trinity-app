import{J as n,K as e,M as t}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const r=n("py7-u2-code","Data Files","P7.2",[e("Read the Weather","weather",1,"`answer` is a JSON text from a weather server. Store the city in `city` and the **highest** temperature of all days in `top`.",`data = json.loads(answer)
city = data["city"]
top = max(d["temp"]
          for d in data["days"])`,"A server sends you a text, so you need `loads`, with an s. After that, you have normal dicts and lists.","Is it a text or an open file? Then look at the data from the outside to the inside.",{given:`import json
answer = """{"city": "Oslo",
 "days": [{"temp": 4},
          {"temp": 9}, {"temp": 7}]}"""`,tests:{city:"'Oslo'",top:"9"},need:[{re:"answer",say:"Read the values from `answer`."}],then:"print(city, top)",keys:["data","json.loads(","answer","city",'["city"]',"top","max(",'["temp"]',"for","in",'["days"]']}),e("High Score","gamepad",1,"Write `save(path, scores)` and `load(path)`. They store a dict as JSON. If the file doesn’t exist yet, `load` returns `{}`.",`def save(path, scores):
    with open(path, "w") as f:
        json.dump(scores, f)

def load(path):
    try:
        with open(path) as f:
            return json.load(f)
    except FileNotFoundError:
        return {}`,"At the first start of a game, there is no file yet, and that is normal. So you catch exactly this one error.","`dump` and `load` work with an open file. What happens at the very first start?",{given:"import json",then:`first = load("s.json")
save("s.json", {"Lou": 90})`,tests:{first:"{}",'load("s.json")':"{'Lou': 90}"},keys:["def","save(path, scores):","load(path):","with","open(",'"w"',"as f:","json.dump(","json.load(","try:","except","FileNotFoundError:","return","{}"]}),t("JSON or Only Text?",1,"`text` comes from a file. The program should print the name, but it stops: `string indices must be integers`.",'print(text["name"])',`data = json.loads(text)
print(data["name"])`,"JSON is text until you read it. `json.loads` turns it into a dict.","What type does `text` have? Which function makes a dict from it?",{given:`import json
text = '{"name": "Mia", "age": 31}'`,out:"Mia"}),e("Best Customer","csv",2,"The CSV has the columns `name` and `euro`. Write `best(lines)`: add up the euros for every name, and return the name with the highest sum.",`def best(lines):
    total = {}
    for row in csv.DictReader(lines):
        name = row["name"]
        old = total.get(name, 0)
        total[name] = old + int(row["euro"])
    return max(total, key=total.get)`,"Everything in a CSV is text, so you need `int`. `max` with `key=total.get` compares the sums and returns the name.","Use a `DictReader`. Every value is text. At the end, find the key with the biggest value.",{given:"import csv",tests:{'best(["name,euro", "Lou,9", "Mo,20", "Lou,12"])':"'Lou'",'best(["euro,name", "5,Ines"])':"'Ines'"},keys:["def","best(lines):","total","{}","for","in","csv.DictReader(",'row["name"]',"int(",'row["euro"]',".get(","return","max(","key="]}),e("From CSV to JSON","jsondoc",2,"Write `convert(lines)`. It turns a CSV with the columns `title`, `year`, `lent` into a JSON text: a list of dicts, where `year` is a number and `lent` is true or false. In the CSV, `lent` is `yes` or `no`.",`def convert(lines):
    out = []
    for row in csv.DictReader(lines):
        out.append({
            "title": row["title"],
            "year": int(row["year"]),
            "lent": row["lent"] == "yes"})
    return json.dumps(out)`,"CSV has only text, JSON has types. So this is the right place to turn each value into its real type.",'`row["lent"] == "yes"` is already True or False. `bool("no")` would be True.',{given:`import csv
import json`,tests:{'convert(["title,year,lent", "Fog,1998,no", "\\"Tea, hot\\",2004,yes"])':`'[{"title": "Fog", "year": 1998, "lent": false}, {"title": "Tea, hot", "year": 2004, "lent": true}]'`,'convert(["title,year,lent"])':"'[]'"},keys:["def","convert(lines):","for","in","csv.DictReader(",".append(",'"title":','"year":','"lent":',"int(",'== "yes"',"return","json.dumps("]}),e("Which Setting Wins","gear",2,"Write `setting(name, args, env, file)`. The last three are dicts. The first one that has the name wins: `args`, then `env`, then `file`. Values can be `0`. If nobody has it, raise a `KeyError`.",`def setting(name, args, env, file):
    for place in (args, env, file):
        if name in place:
            return place[name]
    raise KeyError(name)`,"`in` asks whether the key exists. With `args.get(name) or env.get(name)`, a real 0 would be skipped.","Go through the three dicts in order. How do you test for a key, so that a 0 also counts?",{tests:{'setting("days", {"days": 0}, {"days": 7}, {})':"0",'setting("log", {}, {"days": 7}, {"log": "a.txt"})':"'a.txt'",'setting("x", {}, {"x": 1}, {"x": 2})':"1"},then:`try:
    setting("y", {}, {}, {})
except KeyError:
    print("nobody has y")`,out:"nobody has y",keys:["def","setting(name, args, env, file):","for","in","if","return","[name]","raise","KeyError("]}),t("A Comma in the Name",2,"The program reads a CSV file. The second line has a comma inside the quotes, so the price is wrong. Use the right tool.",`rows = [line.split(",") for line in lines]
prices = [int(r[1]) for r in rows]`,`rows = csv.reader(lines)
prices = [int(r[1]) for r in rows]`,"In a CSV file, quotes protect a comma. `split` doesn’t know this rule, but the `csv` module does.","Python has a module that knows all the rules of this format.",{given:`import csv
lines = ["tea,2", '"cake, small",4']`,tests:{prices:"[2, 4]"}}),e("Objects in a File","books",3,"Write `pack(books)`: it turns a list of `Book` objects into a JSON text. Write `unpack(text)`: it gives the same list of objects again. A `year` stays a number, and a `date` must become a real date again.",`def pack(books):
    return json.dumps(
        [asdict(b) for b in books],
        default=str)

def unpack(text):
    out = []
    for d in json.loads(text):
        d["back"] = dt.date.fromisoformat(
            d["back"])
        out.append(Book(**d))
    return out`,"JSON doesn’t know dates, so a date goes out as a text. On the way back, you have to make a date from it yourself.","`asdict` makes a dict, and `default=str` helps with the date. On the way back, `**d` makes the object.",{given:`import json
import datetime as dt
from dataclasses import dataclass
from dataclasses import asdict
@dataclass
class Book:
    title: str
    year: int
    back: dt.date`,then:`day = dt.date(2026, 5, 9)
shelf = [Book("Fog", 1998, day)]`,tests:{"pack(shelf)":`'[{"title": "Fog", "year": 1998, "back": "2026-05-09"}]'`,"unpack(pack(shelf)) == shelf":"True",'unpack("[]")':"[]"},keys:["def","pack(books):","unpack(text):","json.dumps(","json.loads(","asdict(","default=str","for","in",'d["back"]',"dt.date.fromisoformat(","Book(**d)",".append(","return"]}),e("Good Rows, Bad Rows","clipboard",3,'Write `read(lines)` for a CSV with `day` and `temp`. It returns two lists: the good rows as pairs like `("Mon", 4.5)`, and the **line numbers** of the bad rows. The first line of the file is line 1. A row is bad if `temp` isn’t a number, or if the day is empty.',`def read(lines):
    good, bad = [], []
    rows = csv.DictReader(lines)
    for n, row in enumerate(rows, 2):
        try:
            t = float(row["temp"])
            if not row["day"]:
                raise ValueError("no day")
            good.append((row["day"], t))
        except ValueError:
            bad.append(n)
    return good, bad`,"The line numbers help the person who has to repair the file. The first row is in line 2, because line 1 has the names of the columns.","With `enumerate(rows, 2)` you have the line number. Put everything that can go wrong into one `try`.",{given:"import csv",tests:{'read(["day,temp", "Mon,4.5", "Tue,wet", ",3", "Thu,-1"])':"([('Mon', 4.5), ('Thu', -1.0)], [3, 4])",'read(["day,temp"])':"([], [])"},keys:["def","read(lines):","good","bad","[]","for","in","enumerate(","csv.DictReader(","try:","float(",'row["temp"]','row["day"]',"if","not","raise","ValueError","except",".append(","return"]})]),i=JSON.parse(`{"17mnkrr2z":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["lines",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'tea,2'","'\\"cake, small\\",4'"]}}},{"l":2,"f":[{"n":"main","v":[["lines",{"r":"1"}],["rows",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"reader","s":"_csv.reader object"}}},{"l":3,"f":[{"n":"main","v":[["lines",{"r":"1"}],["rows",{"r":"2"}],["prices",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":["2","4"]}}}],"out":""},"186gs5775":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"f":[{"n":"main","v":[["convert",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"convert"}}}],"out":""},"1e06tdu7u":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["save",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"save"}}},{"l":5,"f":[{"n":"main","v":[["save",{"r":"1"}],["load",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"load"}}},{"l":5,"f":[{"n":"main","v":[["save",{"r":"1"}],["load",{"r":"2"}]],"l":11},{"n":"load","v":[["path","'s.json'"]]}],"o":0,"e":"call"},{"l":6,"o":0},{"l":7,"o":0,"e":"exc","err":"FileNotFoundError: [Errno 2] No such file or directory: 's.json'"},{"l":9,"o":0,"e":"catch","err":"FileNotFoundError: [Errno 2] No such file or directory: 's.json'"},{"l":10,"o":0,"e":"return","rv":{"r":"3"},"h":{"3":{"t":"dict","k":[]}}},{"l":11,"f":[{"n":"main","v":[["save",{"r":"1"}],["load",{"r":"2"}],["first",{"r":"3"}]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["save",{"r":"1"}],["load",{"r":"2"}],["first",{"r":"3"}]],"l":12},{"n":"save","v":[["path","'s.json'"],["scores",{"r":"4"}]]}],"o":0,"e":"call","h":{"4":{"t":"dict","k":[["'Lou'","90"]]}}},{"l":2,"f":[0,{"n":"save","v":[["path","'s.json'"],["scores",{"r":"4"}],["f",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='s.json'…"}}},{"l":3,"o":0},{"l":2,"o":0,"e":"return"},{"l":12,"f":[{"n":"main","v":[["save",{"r":"1"}],["load",{"r":"2"}],["first",{"r":"3"}]]}],"o":0}],"out":""},"1hywgga6e":{"steps":[{"l":0,"f":[{"n":"main","v":[["setting",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"setting"}}},{"l":5,"o":0},{"l":0,"f":[{"n":"main","v":[["setting",{"r":"1"}]],"l":6},{"n":"setting","v":[["name","'y'"],["args",{"r":"2"}],["env",{"r":"3"}],["file",{"r":"4"}]]}],"o":0,"e":"call","h":{"2":{"t":"dict","k":[]},"3":{"t":"dict","k":[]},"4":{"t":"dict","k":[]}}},{"l":1,"f":[0,{"n":"setting","v":[["name","'y'"],["args",{"r":"2"}],["env",{"r":"3"}],["file",{"r":"4"}],["place",{"r":"2"}]]}],"o":0,"t":[1,1],"b":1},{"l":2,"o":0,"t":[1,1],"b":0},{"l":1,"f":[0,{"n":"setting","v":[["name","'y'"],["args",{"r":"2"}],["env",{"r":"3"}],["file",{"r":"4"}],["place",{"r":"3"}]]}],"o":0,"t":[1,2],"b":1},{"l":2,"o":0,"t":[1,2],"b":0},{"l":1,"f":[0,{"n":"setting","v":[["name","'y'"],["args",{"r":"2"}],["env",{"r":"3"}],["file",{"r":"4"}],["place",{"r":"4"}]]}],"o":0,"t":[1,3],"b":1},{"l":2,"o":0,"t":[1,3],"b":0},{"l":1,"o":0,"b":0},{"l":4,"o":0,"e":"exc","err":"KeyError: 'y'"},{"l":6,"f":[{"n":"main","v":[["setting",{"r":"1"}]]}],"o":0,"e":"exc","err":"KeyError: 'y'"},{"l":7,"o":0,"e":"catch","err":"KeyError: 'y'"},{"l":8,"o":13}],"out":"nobody has y\\n"},"1xy2jlg63":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["answer","'{\\"city\\": \\"Oslo\\",\\\\n \\"days\\": [{\\"temp\\"…'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["answer","'{\\"city\\": \\"Oslo\\",\\\\n \\"days\\": [{\\"temp\\"…'"],["data",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'city'","'Oslo'"],["'days'",{"r":"2"}]]},"2":{"t":"list","i":[{"r":"3"},{"r":"4"},{"r":"5"}]},"3":{"t":"dict","k":[["'temp'","4"]]},"4":{"t":"dict","k":[["'temp'","9"]]},"5":{"t":"dict","k":[["'temp'","7"]]}}},{"l":5,"f":[{"n":"main","v":[["answer","'{\\"city\\": \\"Oslo\\",\\\\n \\"days\\": [{\\"temp\\"…'"],["data",{"r":"1"}],["city","'Oslo'"]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["answer","'{\\"city\\": \\"Oslo\\",\\\\n \\"days\\": [{\\"temp\\"…'"],["data",{"r":"1"}],["city","'Oslo'"],["top","9"]]}],"o":0},{"l":8,"o":7}],"out":"Oslo 9\\n"},"5oy8wadu":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"o":0},{"l":3,"o":0},{"l":5,"f":[{"n":"main","v":[["Book",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Book"}}},{"l":9,"f":[{"n":"main","v":[["Book",{"r":"1"}],["pack",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"pack"}}},{"l":14,"f":[{"n":"main","v":[["Book",{"r":"1"}],["pack",{"r":"2"}],["unpack",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"unpack"}}},{"l":21,"f":[{"n":"main","v":[["Book",{"r":"1"}],["pack",{"r":"2"}],["unpack",{"r":"3"}],["day",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"date","s":"datetime.date(2026, 5, 9)"}}},{"l":22,"f":[{"n":"main","v":[["Book",{"r":"1"}],["pack",{"r":"2"}],["unpack",{"r":"3"}],["day",{"r":"4"}],["shelf",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"list","i":[{"r":"6"}]},"6":{"t":"Book","k":[["title","'Fog'"],["year","1998"],["back",{"r":"4"}]]}}}],"out":""},"buw12866":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["best",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"best"}}}],"out":""},"ia23ha9y":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}}],"out":""},"yzh6fk2j":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["text","'{\\"name\\": \\"Mia\\", \\"age\\": 31}'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["text","'{\\"name\\": \\"Mia\\", \\"age\\": 31}'"],["data",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'name'","'Mia'"],["'age'","31"]]}}},{"l":3,"o":4}],"out":"Mia\\n"}}`);export{r as default,i as traces};
