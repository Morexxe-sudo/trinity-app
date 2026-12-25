import{l as i,a as e,v as t,c as o,n as r,x as n,y as s,z as a,d as l}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const d=i("py9-u2-l1-sqlite","SQLite from Python","connect, execute, fetchall, Row, commit, close.","P9.2",[e("","SQLite stores a whole database in one file, and Python can use it without an installation. The program adds *Fog*, closes the database and opens it again. What does it print?",["`[]`",["`[('Fog',)]`","*Fog* was in the table. But it wasn’t saved before the database was closed."],["An error, because there is no such table","The table still exists. But the row is gone."]],"The table exists, but *Fog* is missing, and there is no error message. One line is missing in the program.","Did the program save the change?",{v:t(`import sqlite3
db = sqlite3.connect("library.db")
db.execute("CREATE TABLE b(name)")
q = "INSERT INTO b VALUES('Fog')"
db.execute(q)
db.close()
db = sqlite3.connect("library.db")
q = "SELECT * FROM b"
print(db.execute(q).fetchall())`,{out:"[]"})}),o("py9.2-connect py9.2-commit","A change isn’t saved immediately. `db.commit()` saves it. If you close the database without a commit, your changes are lost.",r(3,1,{p:["code",0,0,"your program"],w:["parcel",1,0,"waiting"],f:["database",2,0,"`library.db`"]},["p-w","w-f"],[["p w",'`db.execute("INSERT …")`: only your program can see it'],["w f","`db.commit()`: now it is in the file, for everybody","green"]]),"Without commit, nothing is saved."),n("py9.2-commit","A second connection, `other`, opens the same file. What must you do so that it can see *Fog*?",`from sqlite3 import connect
db = connect("lib.db")
db.execute("CREATE TABLE b(name)")
q = "INSERT INTO b VALUES('Fog')"
db.execute(q)
db.⟦commit⟧()
other = connect("lib.db")
q = "SELECT * FROM b"
print(*other.execute(q))`,["close","save"],"`close` would lose the change, and `save` doesn’t exist. You need a commit only for changes, not for reading.","Which method saves the change?",{out:"('Fog',)"}),e("py9.2-fetch py6.1-used-up","The query gives two rows. (`VALUES` makes rows without a table.) What does this print?",["`[(2,)]`",["`[(1,), (2,)]`","`fetchone()` has already taken the first row."],["`[2]`","Every row is a tuple, even if it has only one value."]],"`execute` gives you a ==cursor==. It goes through the rows only once, like a generator. So `fetchall()` gives you only the rows that are **left**.","Which row was taken in line 4?",{v:t(`import sqlite3
db = sqlite3.connect(":memory:")
cur = db.execute("VALUES (1),(2)")
cur.fetchone()
print(cur.fetchall())`,{out:"[(2,)]"})}),o("py9.2-fetch","There are three ways to get the rows. Guess what each one gives you.",{type:"flip",rows:[["`cur.fetchone()`","the next row, as a tuple"],["`cur.fetchone()` when no row is left","`None`"],["`cur.fetchall()`","a list with all the rows that are left"],["`for row in cur:`","one row at a time, also for millions of rows"]]},"Need only one row? Use fetchone.",{gate:!0}),e("py9.2-fetch","The table is empty, but the program asks for the title. What happens?",["A `TypeError` in line 6",["It prints `None`","`row` is `None`. But then the program reads `row[0]`."],["A `sqlite3` error in line 4","It is no error if a query finds nothing."]],"`fetchone()` gives `None`, and `None[0]` is an error. So test first: `if row is None:`.","What is in `row` if there is nothing to get?",{v:t(`import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE b(name)")
c = db.execute("SELECT * FROM b")
row = c.fetchone()
print(row[0])`,{err:"TypeError: 'NoneType' object is not subscriptable"})}),s("py9.2-loop py2.2-unpack","Print the title of every book that is more than 5 days late.",`import sqlite3
db = sqlite3.connect(":memory:")
q = "VALUES ('Fog',3),('Soup',12)"
for title, late in db.execute(q):
    if late > 5:
        print(title)`,"You can loop over the result and unpack every row. (It is even better to use a `WHERE` for this test. Then the database sends you fewer rows.)","What does the loop need before it can start?",{indent:!0,accept:[`q = "VALUES ('Fog',3),('Soup',12)"
import sqlite3
db = sqlite3.connect(":memory:")
for title, late in db.execute(q):
    if late > 5:
        print(title)`,`import sqlite3
q = "VALUES ('Fog',3),('Soup',12)"
db = sqlite3.connect(":memory:")
for title, late in db.execute(q):
    if late > 5:
        print(title)`],out:"Soup"}),n("py9.2-row","`row[1]` is hard to understand later. Read the column by its name.",`import sqlite3
db = sqlite3.connect(":memory:")
db.row_factory = ⟦sqlite3.Row⟧
q = "SELECT 7 AS id, 3 AS late"
row = db.execute(q).fetchone()
print(row⟦["late"]⟧)`,["dict",".late"],"With `row_factory`, you decide what each row looks like. A `Row` knows the column names, and you can still unpack it like a tuple.","You read a `Row` like a dict.",{out:"3"}),e("py9.2-close py6.3-with","With a file, `with` closes it at the end. Is this connection closed after the block?",["No, you can still use it",["Yes, `with` closes it","A file does that. A connection works differently."],["Yes, and line 5 crashes","Line 5 runs without an error."]],"For a connection, `with` means: commit at the end, or undo everything after an error. To close it, call `db.close()`.","For a file, `__exit__` closes it. Does a connection have to do the same?",{v:t(`from sqlite3 import connect

with connect(":memory:") as db:
    db.execute("VALUES (1)")
db.execute("VALUES (2)")
print("still open")`,{out:"still open"}),sure:!0,role:"miscon"}),e("py9.2-connect","`:memory:` isn’t a file. This database exists only in memory, and it is gone when you close it. What does the second connection find?",["An error, because there is no such table",["`(7,)`","That would be right for a real file, after a commit. But these two share nothing."],["Nothing, the table is empty","There is no table at all. `b` doesn’t know the table `t`."]],"Every connection to `:memory:` gets its own empty database. That is perfect for tests.","Do the two connections share a file?",{v:t(`from sqlite3 import connect
a = connect(":memory:")
b = connect(":memory:")
a.execute("CREATE TABLE t(n)")
q = "INSERT INTO t VALUES(7)"
a.execute(q)
a.commit()
q = "SELECT * FROM t"
print(*b.execute(q))`,{err:"sqlite3.OperationalError: no such table: t"})}),a("py9.2-loop py9.1-order-limit","Write `titles(db)`. It returns a sorted list with all the titles from the table `books`, as texts, not as tuples.",`
def titles(db):
    q = """SELECT title FROM books
           ORDER BY title"""
    cur = db.execute(q)
    return [r[0] for r in cur]`,"The database sorts, and the comprehension takes the text out of each tuple.","Every row is a tuple with one item.",{given:`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE books(title);
INSERT INTO books VALUES
('Soup'), ('Fog'), ('Knots');""")`,starter:`def titles(db):
    `,tests:{"titles(db)":"['Fog', 'Knots', 'Soup']"},keys:["q",'"SELECT title FROM books"',"return","for","in","db.execute(q)","sorted(","[0]"]}),l(['`connect("library.db")` opens the file, or creates it',"`db.execute(q)` gives a cursor. Use a loop, `fetchone` or `fetchall`","Without `db.commit()`, your changes are lost","`with db:` does a commit, but it doesn’t close the database",'With `sqlite3.Row`, you can write `row["late"]`, not only `row[1]`'],"execute, then commit.")]),u=JSON.parse(`{"10cneza4e":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":3,"f":[{"n":"main","v":[["db",{"r":"1"}],["q","'SELECT 7 AS id, 3 AS late'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["db",{"r":"1"}],["q","'SELECT 7 AS id, 3 AS late'"],["row",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Row","s":"sqlite3.Row object"}}},{"l":5,"o":2}],"out":"3\\n"},"1bopnb23b":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"f":[{"n":"main","v":[["db",{"r":"1"}],["cur",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Cursor","s":"sqlite3.Cursor object"}}},{"l":3,"o":0},{"l":4,"o":7}],"out":"[(2,)]\\n"},"1grh67445":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":3,"f":[{"n":"main","v":[["db",{"r":"1"}],["c",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Cursor","s":"sqlite3.Cursor object"}}},{"l":4,"f":[{"n":"main","v":[["db",{"r":"1"}],["c",{"r":"2"}],["row","None"]]}],"o":0},{"l":5,"o":0,"e":"exc","err":"TypeError: 'NoneType' object is not subscriptable"}],"out":"","err":"TypeError: 'NoneType' object is not subscriptable"},"5xn2xd5n":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["a",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"f":[{"n":"main","v":[["a",{"r":"1"}],["b",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":3,"o":0},{"l":4,"f":[{"n":"main","v":[["a",{"r":"1"}],["b",{"r":"2"}],["q","'INSERT INTO t VALUES(7)'"]]}],"o":0},{"l":5,"o":0},{"l":6,"o":0},{"l":7,"f":[{"n":"main","v":[["a",{"r":"1"}],["b",{"r":"2"}],["q","'SELECT * FROM t'"]]}],"o":0},{"l":8,"o":0,"e":"exc","err":"sqlite3.OperationalError: no such table: t"}],"out":"","err":"sqlite3.OperationalError: no such table: t"},"7snq3b62":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":3,"f":[{"n":"main","v":[["db",{"r":"1"}],["q","\\"INSERT INTO b VALUES('Fog')\\""]]}],"o":0},{"l":4,"o":0},{"l":5,"o":0},{"l":6,"f":[{"n":"main","v":[["db",{"r":"1"}],["q","\\"INSERT INTO b VALUES('Fog')\\""],["other",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":7,"f":[{"n":"main","v":[["db",{"r":"1"}],["q","'SELECT * FROM b'"],["other",{"r":"2"}]]}],"o":0},{"l":8,"o":9}],"out":"('Fog',)\\n"},"edplyc3q":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":3,"o":0},{"l":2,"o":0},{"l":4,"o":0},{"l":5,"o":11}],"out":"still open\\n"},"pczj5d81":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":6,"f":[{"n":"main","v":[["db",{"r":"1"}],["titles",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"titles"}}}],"out":""},"pp0g2o6g":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":3,"f":[{"n":"main","v":[["db",{"r":"1"}],["q","\\"INSERT INTO b VALUES('Fog')\\""]]}],"o":0},{"l":4,"o":0},{"l":5,"o":0},{"l":6,"f":[{"n":"main","v":[["db",{"r":"2"}],["q","\\"INSERT INTO b VALUES('Fog')\\""]]}],"o":0,"h":{"2":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":7,"f":[{"n":"main","v":[["db",{"r":"2"}],["q","'SELECT * FROM b'"]]}],"o":0},{"l":8,"o":3}],"out":"[]\\n"},"ytaelh4a":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"f":[{"n":"main","v":[["db",{"r":"1"}],["q","\\"VALUES ('Fog',3),('Soup',12)\\""]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["db",{"r":"1"}],["q","\\"VALUES ('Fog',3),('Soup',12)\\""],["title","'Fog'"],["late","3"]]}],"o":0,"t":[3,1],"b":1},{"l":4,"o":0,"t":[3,1],"b":0},{"l":3,"f":[{"n":"main","v":[["db",{"r":"1"}],["q","\\"VALUES ('Fog',3),('Soup',12)\\""],["title","'Soup'"],["late","12"]]}],"o":0,"t":[3,2],"b":1},{"l":4,"o":0,"t":[3,2],"b":1},{"l":5,"o":5,"t":[3,2]},{"l":3,"o":5,"b":0}],"out":"Soup\\n"}}`);export{d as default,u as traces};
