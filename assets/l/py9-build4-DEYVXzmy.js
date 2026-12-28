import{F as t,G as e}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const o=`import sqlite3
from trinity import small_ai

db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE books(title, shelf, lent_to);
INSERT INTO books VALUES
    ('Fog', 4, NULL),
    ('Soup', 2, 'Bo'),
    ('Owls', 7, NULL);""")`,l=t("py9-build4","The Assistant","assistant","P9.6",o,[e("The First Tool","You build an assistant that understands sentences and looks into a real database. Start with a tool: `find_book(title)`. It returns a text: `shelf 4` if the book is there, `lent to Bo` if somebody has it, and `not here` if there is no such book. Give it a docstring.",`def find_book(title):
    """Says where a book is."""
    row = db.execute(
        "SELECT shelf, lent_to FROM books"
        " WHERE title = ?", (title,)).fetchone()
    if row is None:
        return "not here"
    shelf, who = row
    return f"lent to {who}" if who else f"shelf {shelf}"`,"The tool answers with short, clear texts, because the model has to read them.","Read `shelf` and `lent_to` with one query. `fetchone()` gives `None` if there is no such book.",{tests:{'[find_book(t) for t in ("Fog", "Soup", "Sun")]':"['shelf 4', 'lent to Bo', 'not here']","bool(find_book.__doc__)":"True"},keys:["def","find_book(title):",'"""Says where a book is."""',"row","db.execute(",'"SELECT shelf, lent_to FROM books WHERE title = ?"',", (title,))",".fetchone()","if","is None:","return",'"not here"',"shelf, who","who",'f"lent to {who}"',"else",'f"shelf {shelf}"']}),e("A Tool That Changes Something","Write `lend_book(title)`, with a docstring. If the book is there and nobody has it, write `you` into `lent_to` and return `done`. Otherwise, return `not possible`.",`def lend_book(title):
    """Lends a book to the reader."""
    n = db.execute(
        "UPDATE books SET lent_to = 'you' WHERE"
        " title = ? AND lent_to IS NULL",
        (title,)).rowcount
    db.commit()
    return "done" if n else "not possible"`,"`rowcount` tells you how many rows were changed. Checking and changing happen in one command, so two readers can’t get the same book.","An `UPDATE` with two conditions: the right title, and `lent_to IS NULL`.",{then:`a = [lend_book(t)
     for t in ("Owls", "Owls", "Soup", "Sun")]`,tests:{a:"['done', 'not possible', 'not possible', 'not possible']",'find_book("Owls"), find_book("Soup")':"('lent to you', 'lent to Bo')","bool(lend_book.__doc__)":"True"},keys:["def","lend_book(title):",'"""Lends a book to the reader."""',"n","db.execute(",`"UPDATE books SET lent_to = 'you'"`,'" WHERE title = ? AND lent_to IS NULL"',", (title,))",".rowcount","db.commit()","return",'"done"',"if","else",'"not possible"']}),e("Tell the Model",'Make the dict `TOOLS` with both functions: name → function. Then write `about()`. It returns the list of descriptions: for each tool a dict with `name`, `about` (the docstring) and `args` (always `{"title": "text"}`).',`TOOLS = {f.__name__: f
         for f in (find_book, lend_book)}

def about():
    return [{"name": name, "about": f.__doc__,
             "args": {"title": "text"}}
            for name, f in TOOLS.items()]`,"A new tool needs only one more name in this list. Everything else happens by itself.","`f.__name__` is the name of a function, and `f.__doc__` its docstring.",{tests:{"list(TOOLS)":"['find_book', 'lend_book']",'[t["name"] for t in about()]':"['find_book', 'lend_book']",'about()[0]["about"] == find_book.__doc__, about()[1]["args"]':"(True, {'title': 'text'})",'TOOLS["find_book"]("Fog")':"'shelf 4'"},keys:["TOOLS","=","{f.__name__: f","for f in","(find_book, lend_book)}","def","about():","return",'[{"name": name,','"about": f.__doc__,','"args": {"title": "text"}}',"for name, f in","TOOLS.items()]",'"find_book": find_book','"lend_book": lend_book',"{","}",","]}),e("Ask First","Write `run_tool(call, ok)`. For a tool in `RISKY`, first ask `ok(call)`. If the answer is `False`, return `refused`. If the tool doesn’t exist, return `no such tool`. Otherwise, call the function with the arguments and return the result.",`RISKY = {"lend_book"}

def run_tool(call, ok):
    name = call["name"]
    if name not in TOOLS:
        return "no such tool"
    if name in RISKY and not ok(call):
        return "refused"
    return TOOLS[name](**call["args"])`,"Only reading is free. Everything that changes the database needs a “yes” from a person.",'`RISKY` is a set with the name of the tool that changes something. `**call["args"]` gives the arguments to the function.',{then:`yes, no = lambda c: True, lambda c: False
def call(name):
    return {"name": name,
            "args": {"title": "Fog"}}`,tests:{'run_tool(call("find_book"), no)':"'shelf 4'",'run_tool(call("lend_book"), no), find_book("Fog")':"('refused', 'shelf 4')",'run_tool(call("lend_book"), yes), find_book("Fog")':"('done', 'lent to you')",'run_tool(call("rm"), yes)':"'no such tool'"},keys:["RISKY","=",'{"lend_book"}',"def","run_tool(call, ok):","name",'call["name"]',"if","not in TOOLS:","in RISKY","and","not","ok(call):","return",'"no such tool"','"refused"',"TOOLS[name]",'(**call["args"])']}),e("The Loop",'Write the class `Assistant(ai, ok)`. The list `self.talk` starts with a `system` message. `say(text)` appends the question and sends the talk with `about()`. If the model wants a tool, append the result as a `tool` message and send again, at most 5 times. Append the final answer and return it (or `Sorry.` after 5 times). Collect all `a["tokens"]` in the list `self.used`.',`class Assistant:
    def __init__(self, ai, ok):
        self.ai, self.ok, self.used = ai, ok, []
        self.talk = [{"role": "system",
                      "text": "Help the readers."}]

    def add(self, role, text):
        self.talk.append({"role": role, "text": text})

    def say(self, text):
        self.add("user", text)
        for _ in range(5):
            a = self.ai.send(self.talk, about())
            self.used.append(a["tokens"])
            if not a["tool"]:
                self.add("assistant", a["text"])
                return a["text"]
            self.add("tool", run_tool(a["tool"], self.ok))
        return "Sorry."`,"This is a complete agent: a model, tools, a loop with a limit, and a memory. The small method `add` saves you a lot of typing.",'Start with `__init__`. In `say`: append, then a `for` loop with 5 rounds: send, collect the tokens, and look at `a["tool"]`.',{then:`bot = Assistant(small_ai(), lambda c: True)
r = [bot.say("My name is Ida."),
     bot.say("Can you find “Fog”?"),
     bot.say("Please lend me “Fog”."),
     bot.say("What is my name?")]`,tests:{"r[0], r[3]":"('Nice to meet you, Ida.', 'Your name is Ida.')","r[1]":"'I looked it up: shelf 4'",'r[2], find_book("Fog")':"('I looked it up: done', 'lent to you')","len(bot.used)":"6",'[m["role"] for m in bot.talk[:6]]':"['system', 'user', 'assistant', 'user', 'tool', 'assistant']"},keys:["class","Assistant:","def","__init__(self, ai, ok):","self.ai","self.ok","self.used","self.talk",'= [{"role": "system", "text": "Help the readers."}]',"add(self, role, text):","self.talk.append(",'{"role": role, "text": text}',"say(self, text):",'self.add("user", text)',"for _ in range(5):","a","self.ai.send(self.talk, about())",'.append(a["tokens"])',"if","not",'a["tool"]:','self.add("assistant", a["text"])',"return",'a["text"]','self.add("tool", run_tool(a["tool"], self.ok))','"Sorry."']}),e("What Does It Cost?","Write the method `bill()` in the class. One **million** tokens cost 3 coins for `in` and 12 coins for `out`. Return the costs of all requests so far, rounded to 6 digits.",`
    def bill(self):
        total = sum(t["in"] * 3 + t["out"] * 12
                    for t in self.used)
        return round(total / 1_000_000, 6)`,"One question costs almost nothing. But the talk grows, and a thousand readers ask all day. So it is good to know the number.",'Each entry in `self.used` is a dict like `{"in": 12, "out": 6}`.',{into:!0,then:`bot = Assistant(small_ai(), lambda c: True)
empty = bot.bill()
bot.used = [{"in": 2000, "out": 500},
            {"in": 1000, "out": 0}]`,tests:{empty:"0.0","bot.bill()":"0.015"},keys:["def","bill(self):","total","sum(",'t["in"]',"* 3","+",'t["out"]',"* 12","for t in self.used",")","return","round(","/ 1_000_000",", 6)"]}),e("Talk to It",'Write `main()`. It makes an assistant with `small_ai()`. Its `ok` asks with `input("Really? ")`, and only `yes` counts. Then it reads questions with `input("> ")` and prints the answers, until the line is empty. At the end, it prints `Cost: … coins`.',`def main():
    bot = Assistant(
        small_ai(),
        lambda c: input("Really? ") == "yes")
    while text := input("> "):
        print(bot.say(text))
    print(f"Cost: {bot.bill()} coins")`,"Your assistant is ready. With a real model, only `small_ai()` would change: you write a class with a `send` method that calls a real service. Everything else stays the same, because the tools, the loop and the safety are yours.",'`while text := input("> "):` reads a line and stops when it is empty.',{play:`print("Try: Can you find “Soup”?  Please lend me “Owls”.")
main()`,typed:["Can you find “Soup”?","Please lend me “Owls”.","no","Please lend me “Owls”.","yes","find “Owls”",""],then:`Assistant.bill = lambda self: 0.5
main()
print(find_book("Owls"))`,out:`> Can you find “Soup”?
I looked it up: lent to Bo
> Please lend me “Owls”.
Really? no
I looked it up: refused
> Please lend me “Owls”.
Really? yes
I looked it up: done
> find “Owls”
I looked it up: lent to you
> 
Cost: 0.5 coins
lent to you`,keys:["def","main():","bot","= Assistant(","small_ai()",",","lambda c:",'input("Really? ")','== "yes"',")","while text :=",'input("> "):',"print(","bot.say(text)",'f"Cost: {bot.bill()} coins"']})]),i=JSON.parse("{}");export{l as default,i as traces};
