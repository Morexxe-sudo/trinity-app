import{l as o,t as s,v as e,a as t,w as r,x as a,m as i,z as n}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const h=o("py9-u2-check","Unit 2 Test","sqlite3, placeholders, transactions, ORM.","P9.2 P9.1 P7.2",[s("py9.2-fetch","The query gives three rows. What does the program print?","2","`fetchone()` takes the first row. `fetchall()` gives the two that are left.","",{v:e(`import sqlite3
db = sqlite3.connect(":memory:")
q = "VALUES ('A'),('B'),('C')"
cur = db.execute(q)
cur.fetchone()
print(len(cur.fetchall()))`,{out:"2"}),sure:!0}),t("py9.2-transaction","The table is empty, and `q` adds a bird. The error is caught later in the program. How many birds are in the table after that?",["`0`",["`1`","x"],["`2`","x"],["`3`","x"]],"If there is an error in the block, `with db:` undoes everything from this block, also the good entries.","",{v:e(`with db:
    db.execute(q, ("Olga",))
    db.execute(q, ("Gus",))
    raise ValueError("wrong bird")
    db.execute(q, ("Bo",))`,{lang:"pyx"}),sure:!0,grid:!0}),r("py9.2-injection py9.2-placeholder","Somebody types a trick text into the search field and sees every bird. Which line makes that possible?",`from sqlite3 import connect
run = connect(":memory:").execute
run("CREATE TABLE b(who)")
run("INSERT INTO b VALUES('Bo')")
who = "x' OR '1'='1"
q = "SELECT * FROM b WHERE who = "
rows = run(q + f"'{who}'")
print(rows.fetchall())`,7,'rows = run(q + "?", (who,))',"You can’t control what people type. The mistake is the line that puts the text into the query.","",{wrong:"[('Bo',)]",out:"[]",sure:!0}),a("py9.2-executemany py9.2-commit","Add two rows to the table and save them. (`in_transaction` tells you whether something isn’t saved yet.)",`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE l(town)")
q = "INSERT INTO l VALUES(⟦?⟧)"
new = [("Rome",), ("Oslo",)]
db.⟦executemany⟧(q, new)
db.⟦commit⟧()
print(db.in_transaction)`,["execute","save"],"`executemany` runs once for each tuple. After `commit`, everything is saved.","",{out:"False",sure:!0}),i("py9.2-row py9.2-orm py9.2-n-plus-one py9.2-connect py9.2-close","What helps in each case?",{'I want to write `row["town"]`, not `row[1]`':"`sqlite3.Row`","A test needs an empty database":'`":memory:"`',"The program makes 101 queries for 100 letters":"`selectinload`","I want objects, not rows":"an ORM","I want to close the file":"`db.close()`"},"Column names, an empty database, one query, objects, and closing.","",{sure:!0}),t("py9.2-session py9.2-model","This program uses SQLAlchemy. What is in the table after this block?",["Nothing new",["One bird without a weight","x"],["One bird, weight 0","x"],["Nothing, `weight` is missing","x"]],"The missing weight is no problem, because the type is `int | None`. But nobody called `s.commit()`, so nothing is saved.","",{v:e(`class Bird(Base):
    …
    name: Mapped[str]
    weight: Mapped[int | None]

with Session(engine) as s:
    s.add(Bird(name="Olga"))`,{lang:"pyx"}),sure:!0}),t("py9.1-left-join py9.1-aggregate","From unit 1: count the letters of each bird. Gus has none and should be in the list with a 0. Which query is right?",["`LEFT JOIN` and `COUNT(l.id)`",["`LEFT JOIN` and `COUNT(*)`","x"],["`JOIN` and `COUNT(*)`","x"],["`JOIN` and `COUNT(l.id)`","x"]],"`LEFT JOIN` keeps Gus, but his other columns are `NULL`. The star would count this row as 1.","",{v:e(`SELECT b.name, …
FROM birds AS b
… letters AS l
  ON l.bird_id = b.id
GROUP BY b.id`,{lang:"text"}),sure:!0}),t("py7.2-json-types","An earlier topic: a tuple is turned into JSON and back. What does this print?",["`['Olga', 90] False`",["`('Olga', 90) True`","x"],["`['Olga', 90] True`","x"],["A `TypeError`","x"]],"JSON has no tuples, so you get a list. And a list is never equal to a tuple.","",{v:e(`import json
row = ("Olga", 90)
back = json.loads(json.dumps(row))
print(back, back == row)`,{out:"['Olga', 90] False"}),sure:!0}),n("py9.2-loop py2.3-dict-create","Write `stock(db)`. It returns a dict from the table `menu`: the name of each dish and the number of plates.",`
def stock(db):
    q = "SELECT name, n FROM menu"
    return dict(db.execute(q))`,"The query gives pairs, and `dict` can use pairs. A loop or a comprehension is also right.","",{given:`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE menu(name, n);
INSERT INTO menu VALUES
('leek', 4), ('tofu', 0);""")`,starter:`def stock(db):
    `,tests:{"stock(db)":"{'leek': 4, 'tofu': 0}"},keys:["q",'"SELECT','FROM menu"',"db.execute(q)","return","dict(","for","in"]}),n("py9.2-placeholder py9.2-transaction","Write `sell(db, name)`. It takes away one plate of this dish and saves the change. The name can be any text, also one with an apostrophe.",`
def sell(db, name):
    q = """UPDATE menu SET n = n-1
           WHERE name = ?"""
    with db:
        db.execute(q, (name,))`,"You need a placeholder for the name, a `WHERE` so that only one dish changes, and a commit.","",{given:`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE menu(name, n);
INSERT INTO menu VALUES
('leek', 4), ('O''Hara', 2);""")`,starter:`def sell(db, name):
    `,then:`sell(db, "O'Hara")
q = "SELECT n FROM menu"
rows = db.execute(q).fetchall()`,tests:{rows:"[(4,), (1,)]","db.in_transaction":"False"},keys:["q",'"""',"UPDATE menu","SET n = n-1","WHERE name = ?","with db:","db.execute(","(name,)"]})],"check"),m=JSON.parse(`{"10yv52e5l":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":3,"f":[{"n":"main","v":[["db",{"r":"1"}],["q","'INSERT INTO l VALUES(?)'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["db",{"r":"1"}],["q","'INSERT INTO l VALUES(?)'"],["new",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[{"r":"3"},{"r":"4"}]},"3":{"t":"tuple","i":["'Rome'"]},"4":{"t":"tuple","i":["'Oslo'"]}}},{"l":5,"o":0},{"l":6,"o":0},{"l":7,"o":6}],"out":"False\\n"},"1m4i3z53w":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"f":[{"n":"main","v":[["db",{"r":"1"}],["q","\\"VALUES ('A'),('B'),('C')\\""]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["db",{"r":"1"}],["q","\\"VALUES ('A'),('B'),('C')\\""],["cur",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Cursor","s":"sqlite3.Cursor object"}}},{"l":4,"o":0},{"l":5,"o":2}],"out":"2\\n"},"1megzaa6c":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["run","execute"]]}],"o":0},{"l":2,"o":0},{"l":3,"o":0},{"l":4,"f":[{"n":"main","v":[["run","execute"],["who","\\"x' OR '1'='1\\""]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["run","execute"],["who","\\"x' OR '1'='1\\""],["q","'SELECT * FROM b WHERE who = '"]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["run","execute"],["who","\\"x' OR '1'='1\\""],["q","'SELECT * FROM b WHERE who = '"],["rows",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Cursor","s":"sqlite3.Cursor object"}}},{"l":7,"o":10}],"out":"[('Bo',)]\\n"},"1rr90u19x":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":6,"f":[{"n":"main","v":[["db",{"r":"1"}],["sell",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"sell"}}},{"l":6,"f":[{"n":"main","v":[["db",{"r":"1"}],["sell",{"r":"2"}]],"l":11},{"n":"sell","v":[["db",{"r":"1"}],["name","\\"O'Hara\\""]]}],"o":0,"e":"call"},{"l":7,"f":[0,{"n":"sell","v":[["db",{"r":"1"}],["name","\\"O'Hara\\""],["q","'UPDATE menu SET n = n-1\\\\n          …'"]]}],"o":0},{"l":9,"o":0},{"l":10,"o":0},{"l":9,"o":0,"e":"return"},{"l":11,"f":[{"n":"main","v":[["db",{"r":"1"}],["sell",{"r":"2"}]]}],"o":0},{"l":12,"f":[{"n":"main","v":[["db",{"r":"1"}],["sell",{"r":"2"}],["q","'SELECT n FROM menu'"]]}],"o":0},{"l":13,"f":[{"n":"main","v":[["db",{"r":"1"}],["sell",{"r":"2"}],["q","'SELECT n FROM menu'"],["rows",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":[{"r":"4"},{"r":"5"}]},"4":{"t":"tuple","i":["4"]},"5":{"t":"tuple","i":["1"]}}}],"out":""},"gbtq0s6d":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["run","execute"]]}],"o":0},{"l":2,"o":0},{"l":3,"o":0},{"l":4,"f":[{"n":"main","v":[["run","execute"],["who","\\"x' OR '1'='1\\""]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["run","execute"],["who","\\"x' OR '1'='1\\""],["q","'SELECT * FROM b WHERE who = '"]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["run","execute"],["who","\\"x' OR '1'='1\\""],["q","'SELECT * FROM b WHERE who = '"],["rows",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Cursor","s":"sqlite3.Cursor object"}}},{"l":7,"o":3}],"out":"[]\\n"},"nu0p6k2i":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["row",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"tuple","i":["'Olga'","90"]}}},{"l":2,"f":[{"n":"main","v":[["row",{"r":"1"}],["back",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["'Olga'","90"]}}},{"l":3,"o":19}],"out":"['Olga', 90] False\\n"},"vmrh8o6f":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":6,"f":[{"n":"main","v":[["db",{"r":"1"}],["stock",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"stock"}}}],"out":""}}`);export{h as default,m as traces};
