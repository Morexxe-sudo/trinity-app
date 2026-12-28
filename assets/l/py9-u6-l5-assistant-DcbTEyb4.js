import{l as o,c as s,k as n,v as a,x as i,m as l,z as e,t as r,w as h,a as t,i as d,d as u}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const k=o("py9-u6-l5-assistant","The Library Assistant","Project: a program that uses a model and a database.","P9.6",[s("py9.6-tool-loop","Now you build a complete assistant for the library: a model that understands questions, and a database that knows the answers. This is how it works at the end:",n({type:"icon",name:"assistant",size:"s"},a(`> Please find the book “Fog”.
  [find_book: Fog]
I looked it up: shelf 4
> Please find the book “Owls”.
  [find_book: Owls]
I looked it up: not here`,{lang:"text"})),"The model understands. The database knows.",{role:"hook"}),i("py9.6-tool py9.2-placeholder","The first tool asks the database. The title comes from the model, and maybe from a stranger. So how does it get into the query?",`def find_book(title):
    q = """SELECT shelf FROM books
           WHERE title = ⟦?⟧"""
    row = db.execute(q, ⟦(title,)⟧)
    r = row.fetchone()
    return f"shelf {r[0]}" if r \\
        else ⟦"not here"⟧
print(find_book("Fog"))
print(find_book("Sun"))`,["{title}","title","None"],"What a model writes is a value from outside, like every other input. So the rules against SQL injection are the same. And the result is a clear text, because the model has to read it.","You learned it in the lesson about SQL injection: never put a value into the text of the query.",{given:`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE books(title, shelf);
INSERT INTO books VALUES('Fog', 4);""")`,out:`shelf 4
not here`}),l("py9.6-tool-description","Now describe the tool for the model. Which text belongs to which part?",{"`name`":"`find_book`","`about`":"“Gives the shelf of a book. Use it when somebody asks where a book is.”","`args`":'`{"title": "text"}`'},"The model chooses the tool because of `about`. It fills in `args` with values from the question.","Which part explains **when** the tool is useful?",{art:"nametag"}),e("py9.6-tool-loop",'This is the heart of the assistant. Write `assist(ai, question)`. Send the talk with `TOOLS`. If the answer contains a `tool`, append the text from `run(tool)` with the role `tool`, and send again. If not, return the text. After **five** requests without a final answer, return `"Sorry."`',`def assist(ai, question):
    talk = [{"role": "user", "text": question}]
    for _ in range(5):
        a = ai.send(talk, TOOLS)
        if not a["tool"]:
            return a["text"]
        talk.append({"role": "tool", "text": run(a["tool"])})
    return "Sorry."`,"Programs like this one are called ==agents==: a model, some tools and a loop. The limit is important, because a model can ask for tools again and again.",'A `for` loop with five rounds. In each round: send, then look at `a["tool"]`.',{given:`from trinity import small_ai
TOOLS = [{"name": "find_book",
  "about": "Gives the shelf.",
  "args": {"title": "text"}}]
shelves = {"Fog": "shelf 4"}
def run(call):
    t = call["args"]["title"]
    return shelves.get(t, "not here")`,then:`class Endless:
    n = 0
    def send(self, talk, tools):
        self.n += 1
        t = {"name": "find_book",
             "args": {"title": "x"}}
        return {"text": "", "tool": t}
loop = Endless()`,tests:{'assist(small_ai(), "Please find “Fog”.")':"'I looked it up: shelf 4'",'assist(small_ai(), "My name is Bo.")':"'Nice to meet you, Bo.'",'assist(loop, "find"), loop.n':"('Sorry.', 5)"},keys:["def","assist(ai, question):","talk",'{"role": "user", "text": question}',"for _ in range(5):","a","ai.send(talk, TOOLS)","if","not",'a["tool"]:',"return",'a["text"]',"talk.append(",'{"role": "tool", "text": run(a["tool"])}','"Sorry."']}),r("py9.6-tool-loop py9.6-no-memory","The assistant answered one question and used one tool. How many messages did the **second** request contain?","2","The question of the reader and the result of the tool. (Many real services also want the message in which the model asked for the tool. Then there are three. The documentation tells you.)","The program appended one message after the first request.",{art:"chat"}),h("py9.6-roles","The assistant should also know its rules. But the service answers with an error. Which line is wrong?",`from trinity import small_ai
RULES = "Answer in one sentence."
talk = [
  {"role": "rules", "text": RULES},
  {"role": "user",
   "text": "My name is Bo."}]
print(small_ai().send(talk)["text"])`,4,'  {"role": "system", "text": RULES},',"There are only a few roles, and the one for your rules is called `system`. (Some services use another name or a separate field for it.)","Which roles do you know?",{err:"ValueError: not a message: {'role': 'rules', 'text': 'Answer in one sentence.'}",out:"Nice to meet you, Bo."}),t("py4.4-fake py9.6-not-same","You want to test `assist`. Which model do you use in the test?",["A small fake one with fixed answers",["The real one, because then the test is real","Every test would cost money, need the network, and the answer would be different each time."],["None, you can’t test programs with AI","You can test everything around the model: the loop, the tools and the limit."]],"`assist` gets the model as an argument, so you can pass anything that has a `send` method. This is dependency injection. In this unit, you have done it all the time: `small_ai` is such a fake.","What do you do in tests with a network or a clock?",{art:"mould"}),d("py9.6-tokens py4.3-levels","What should the assistant write into its log?",["The number of tokens for each request","Which tools were called, and with which arguments"],["The key for the API","Nothing, a log is only for errors"],"With the tokens, you see the costs before the bill comes. With the tool calls, you can find out later why an answer was wrong. Keys and private data never belong into a log.","What do you want to know if an answer was strange, or if the bill is high?",{art:"scroll"}),e("py9.6-tokens py2.3-items",'Write `cost(log)`. `log` is a list of dicts like `{"in": 2000, "out": 500}`. One **million** tokens cost 3 coins for `in` and 12 coins for `out`. Return the sum, rounded to 4 digits.',`def cost(log):
    total = 0
    for t in log:
        total += t["in"] * 3 + t["out"] * 12
    return round(total / 1_000_000, 4)`,"With this function, your program can stop by itself when a day gets too expensive. Many people have learned that only from a bill.","First add everything up, then divide by a million once.",{tests:{'cost([{"in": 2000, "out": 500}])':"0.012",'cost([{"in": 1000000, "out": 0}, {"in": 0, "out": 1000000}])':"15.0","cost([])":"0.0"},keys:["def","cost(log):","total","for t in log:",'t["in"]',"* 3",'t["out"]',"* 12","+=","return","round(","/ 1_000_000",", 4)"]}),t("py9.6-ai-request","Before you build something with a model, ask one question first. Which one?",["Could a few lines of normal code do this, too?",["Which model is the newest?","You can change the model later. First you must know whether you need one."],["How long can the answer be?","That is a detail for later."]],"Normal code is free, fast, always the same, and you can test it. “Is this book late?” is a subtraction, not a question for a model. Use a model for things that are hard to write as rules: understanding, summarising, sorting texts.","What is cheaper and always gives the same result?",{art:"signpost"}),u(["An agent is a model, some tools and a loop with a limit","What the model writes is input from outside: check it, use `?`, never `eval`","Pass the model as an argument, then you can test with a fake one","Write the tokens and the tool calls into a log","First ask whether normal code can do the job"],"A model, some tools, and a loop with a limit.","What you have built",{play:"assistant"})],"mix"),p=JSON.parse(`{"1ot15w5aw":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":5,"f":[{"n":"main","v":[["db",{"r":"1"}],["find_book",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"find_book"}}},{"l":5,"f":[{"n":"main","v":[["db",{"r":"1"}],["find_book",{"r":"2"}]],"l":12},{"n":"find_book","v":[["title","'Fog'"]]}],"o":0,"e":"call"},{"l":6,"f":[0,{"n":"find_book","v":[["title","'Fog'"],["q","'SELECT shelf FROM books\\\\n          …'"]]}],"o":0},{"l":8,"f":[0,{"n":"find_book","v":[["title","'Fog'"],["q","'SELECT shelf FROM books\\\\n          …'"],["row",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"Cursor","s":"sqlite3.Cursor object"}}},{"l":9,"f":[0,{"n":"find_book","v":[["title","'Fog'"],["q","'SELECT shelf FROM books\\\\n          …'"],["row",{"r":"3"}],["r",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"tuple","i":["4"]}}},{"l":10,"o":0,"e":"return","rv":"'shelf 4'"},{"l":12,"f":[{"n":"main","v":[["db",{"r":"1"}],["find_book",{"r":"2"}]]}],"o":8},{"l":5,"f":[{"n":"main","v":[["db",{"r":"1"}],["find_book",{"r":"2"}]],"l":13},{"n":"find_book","v":[["title","'Sun'"]]}],"o":8,"e":"call"},{"l":6,"f":[0,{"n":"find_book","v":[["title","'Sun'"],["q","'SELECT shelf FROM books\\\\n          …'"]]}],"o":8},{"l":8,"f":[0,{"n":"find_book","v":[["title","'Sun'"],["q","'SELECT shelf FROM books\\\\n          …'"],["row",{"r":"5"}]]}],"o":8,"h":{"5":{"t":"Cursor","s":"sqlite3.Cursor object"}}},{"l":9,"f":[0,{"n":"find_book","v":[["title","'Sun'"],["q","'SELECT shelf FROM books\\\\n          …'"],["row",{"r":"5"}],["r","None"]]}],"o":8},{"l":10,"o":8,"e":"return","rv":"'not here'"},{"l":13,"f":[{"n":"main","v":[["db",{"r":"1"}],["find_book",{"r":"2"}]]}],"o":17}],"out":"shelf 4\\nnot here\\n"},"yhv11g3m":{"steps":[{"l":0,"f":[{"n":"main","v":[["cost",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"cost"}}}],"out":""}}`);export{k as default,p as traces};
