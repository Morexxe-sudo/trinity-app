import{J as l,K as e,M as s,e as r}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const t=`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE books(
  id INTEGER PRIMARY KEY,
  title TEXT, who TEXT);
INSERT INTO books(title, who) VALUES
('Fog','Bo'),('Soup',NULL),
('Tea','Bo');""")`,o=r(["books: id","title","who"],["1","Fog","Bo"],["2","Soup","NULL"],["3","Tea","Bo"]),n=[{re:"\\?",say:"Pass the value with a `?`. Never put it into the text of the query."}],i=`from sqlalchemy import create_engine, select
from sqlalchemy.orm import (Session, Mapped,
    mapped_column, DeclarativeBase)
class Base(DeclarativeBase): pass`,a=`engine = create_engine("sqlite://")
Base.metadata.create_all(engine)`,b=l("py9-u2-code","Databases from Python","P9.2",[e("Whose Books","books",1,"Write `books_of(db, name)`. It returns a list with the titles of all books that this person has, as texts, from A to Z. The name comes from outside.",`def books_of(db, name):
    q = """SELECT title FROM books
           WHERE who = ?
           ORDER BY title"""
    rows = db.execute(q, (name,))
    return [r[0] for r in rows]`,"With `?`, the name is always only a value, also if it has quotes in it. Every row is a tuple with one item.","Use a `?` and a tuple with one item. Then take the text out of every row.",{v:o,given:t,tests:{'books_of(db, "Bo")':"['Fog', 'Tea']","books_of(db, \"x' OR '1'='1\")":"[]"},need:n,keys:["def","books_of(db, name):","q",'"""',"SELECT","FROM","WHERE","?","ORDER BY","db.execute(","(name,)","return","for","in"]}),e("A New Book","box-open",1,"Write `add(db, title)`. It adds a book and saves the change. It returns the new `id`: `cur.lastrowid` of the cursor has it.",`def add(db, title):
    q = "INSERT INTO books(title) VALUES(?)"
    with db:
        cur = db.execute(q, (title,))
    return cur.lastrowid`,"`with db:` saves the change at the end of the block. The database chooses the number.","Two things are easy to forget: the `?`, and saving the change.",{v:o,given:t,tests:{'add(db, "O\'Hara")':"4","db.in_transaction":"False",'db.execute("SELECT title FROM books WHERE id = 4").fetchone()':`("O'Hara",)`},need:n,keys:["def","add(db, title):","INSERT INTO","books(title)","VALUES(?)","with db:","db.commit()","db.execute(","(title,)","return","cur.lastrowid"]}),e("One Book as a Dict","idcard",2,'Write `book(db, n)`. It returns the book with this `id` as a dict, like `{"id": 1, "title": "Fog", "who": "Bo"}`, or `None` if there is none.',`def book(db, n):
    db.row_factory = sqlite3.Row
    q = "SELECT * FROM books WHERE id = ?"
    row = db.execute(q, (n,)).fetchone()
    if row is None:
        return None
    return dict(row)`,"A `sqlite3.Row` knows the names of its columns, so `dict(row)` works. For a missing book, `fetchone` gives `None`.","`sqlite3.Row` knows the column names. What does `fetchone` give if nothing is found?",{v:o,given:t,tests:{"book(db, 1)":"{'id': 1, 'title': 'Fog', 'who': 'Bo'}","book(db, 9)":"None"},need:n,keys:["def","book(db, n):","db.row_factory","sqlite3.Row","SELECT * FROM","WHERE id = ?","db.execute(","(n,)",".fetchone()","if","is None","return","dict("]}),e("Lend Only Once","counter-desk",2,"Write `lend(db, title, name)`. It sets `who`, but only if nobody has the book. It saves the change, and returns `True` if it worked and `False` if not. `cur.rowcount` says how many rows were changed.",`def lend(db, title, name):
    q = """UPDATE books SET who = ?
           WHERE title = ?
           AND who IS NULL"""
    with db:
        cur = db.execute(q, (name, title))
    return cur.rowcount == 1`,"The test stands in the `WHERE`, so the database checks and changes in one step. Nobody can come in between.","Put the test into the `WHERE`. If the book isn’t free, how many rows are changed?",{v:o,given:t,tests:{'lend(db, "Soup", "Ida")':"True",'lend(db, "Soup", "Mo")':"False",'lend(db, "Nope", "Mo")':"False","db.in_transaction":"False"},need:n,keys:["def","lend(db, title, name):","UPDATE","books","SET who = ?","WHERE title = ?","AND","who IS NULL","with db:","db.execute(","(name, title)","return","cur.rowcount","== 1"]}),e("Import a List","csv",2,"Write `load(db, lines)`. It reads a CSV with the columns `title` and `who`, and adds all rows with **one** call of `executemany`. An empty `who` becomes `None`. If anything goes wrong, nothing is added.",`def load(db, lines):
    rows = [(r["title"], r["who"] or None)
            for r in csv.DictReader(lines)]
    q = """INSERT INTO books(title, who)
           VALUES(?, ?)"""
    with db:
        db.executemany(q, rows)`,'`r["who"] or None` turns the empty text into `None`, and that becomes `NULL`. `with db:` saves all rows or none.',"First make a list of tuples. What does an empty cell in a CSV give you?",{given:`import csv
`+t,then:`load(db, ["title,who", "Owl,Ida",
          '"Tea, hot",'])
q = "SELECT title, who FROM books"
rows = db.execute(q).fetchall()`,tests:{"rows[3:]":"[('Owl', 'Ida'), ('Tea, hot', None)]","db.in_transaction":"False"},need:[{re:"executemany",say:"Add all rows with one `executemany`."}],keys:["def","load(db, lines):","csv.DictReader(","for","in",'r["title"]','r["who"]',"or None","INSERT INTO","VALUES(?, ?)","with db:","db.executemany("]}),e("Sort by Any Column","sheet",2,'Write `listing(db, by)`. It returns all rows `(title, who)`, sorted by the column `by`. Only `"title"` and `"id"` are allowed. For everything else, raise a `ValueError`.',`def listing(db, by):
    if by not in ("title", "id"):
        raise ValueError(by)
    q = f"""SELECT title, who FROM books
            ORDER BY {by}"""
    return db.execute(q).fetchall()`,"A `?` works only for values, not for the name of a column. Because you compared it with a fixed list first, it is safe in the text.","You can’t use a `?` for a column name. So check it first, with a list of allowed names.",{v:o,given:t,then:`try:
    listing(db, "id; DROP TABLE books")
    bad = "accepted"
except ValueError:
    bad = "refused"`,tests:{'listing(db, "title")[1]':"('Soup', None)",'listing(db, "id")[2]':"('Tea', 'Bo')",bad:"'refused'"},keys:["def","listing(db, by):","if","not in",'("title", "id")',"raise","ValueError(",'f"""',"SELECT title, who","FROM books","ORDER BY","{by}","return","db.execute(",".fetchall()"]}),e("A Table as a Class","mould",2,"This is **real** SQLAlchemy. Write the class `Book(Base)` for the table `books`: `id` is a whole number and the primary key, and `title` is a text. Use `Mapped`.",`class Book(Base):
    __tablename__ = "books"
    id: Mapped[int] = mapped_column(
        primary_key=True)
    title: Mapped[str]`,"From this class, SQLAlchemy knows the table, its columns and their types. It writes the SQL for you.","`__tablename__`, then one line for each column: `title: Mapped[str]`.",{given:i,then:a+`
with Session(engine) as s:
    s.add(Book(title="Fog"))
    s.commit()
    b = s.get(Book, 1)
    print(b.id, b.title)`,tests:{"Book.__tablename__":"'books'","[c.name for c in Book.__table__.columns]":"['id', 'title']"},keys:["class","Book(Base):","__tablename__",'= "books"',"id:","title:","Mapped[int]","Mapped[str]","mapped_column(","primary_key=True",")"]}),s("A Hole in the Door",2,"`find` works, but it is dangerous: with the right text, a stranger can read everything. Close the hole.",`def find(name):
    q = f"SELECT * FROM t WHERE who='{name}'"
    return db.execute(q).fetchall()`,`def find(name):
    q = "SELECT * FROM t WHERE who = ?"
    return db.execute(q, (name,)).fetchall()`,"With `?`, the database gets the query and the value separately. So a value can never become a command.","Write `?` into the query, and pass the value as a tuple.",{given:`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE t(who, pin);
INSERT INTO t VALUES
('Bo',12),('Al',34);""")
trick = "x' OR '1'='1"`,tests:{"find(trick)":"[]",'find("Bo")':"[('Bo', 12)]"}}),s("Saved, but Gone",2,"`add` seems to work. But if you open the file again, the new row isn’t there.",`def add(name):
    db = sqlite3.connect("a.db")
    db.execute("INSERT INTO t VALUES(?)", (name,))
    db.close()`,`def add(name):
    db = sqlite3.connect("a.db")
    with db:
        db.execute("INSERT INTO t VALUES(?)", (name,))
    db.close()`,"Python opens a transaction for you. Without `commit()`, closing the connection throws the change away. `with db:` does the commit at the end.","Who saves the change? There is a method and a `with` for that.",{given:`import sqlite3
sqlite3.connect("a.db").execute(
    "CREATE TABLE t(who)")`,then:`add("Bo")
add("Al")
q = "SELECT who FROM t"
rows = sqlite3.connect("a.db").execute(q)
seen = rows.fetchall()`,tests:{seen:"[('Bo',), ('Al',)]"}}),e("Notes That Stay","clipboard",3,"Write the class `Notes(path)`. It opens the database and creates the table if it is missing. `add(text)` saves a note. `find(word)` returns all notes with this word in them, the newest first. `drop(text)` deletes a note and returns how many were deleted.",`class Notes:
    def __init__(self, path):
        self.db = sqlite3.connect(path)
        self.db.execute(
            "CREATE TABLE IF NOT EXISTS n(t)")
    def add(self, text):
        with self.db:
            self.db.execute(
                "INSERT INTO n VALUES(?)", (text,))
    def find(self, word):
        q = """SELECT t FROM n WHERE t LIKE ?
               ORDER BY rowid DESC"""
        cur = self.db.execute(q, (f"%{word}%",))
        return [r[0] for r in cur]
    def drop(self, text):
        q = "DELETE FROM n WHERE t = ?"
        with self.db:
            return self.db.execute(q, (text,)).rowcount`,"The percent signs belong to the value, not to the query. The rest of a program never sees any SQL.",'For `find`, use `LIKE ?` and pass `f"%{word}%"`. SQLite gives every row a number: `rowid`.',{given:"import sqlite3",then:`n = Notes("notes.db")
n.add("buy tea")
n.add("call Mo")
n.add("tea with Mo")
again = Notes("notes.db")`,tests:{'again.find("tea")':"['tea with Mo', 'buy tea']",'again.find("x")':"[]",'n.drop("call Mo")':"1",'again.find("")':"['tea with Mo', 'buy tea']"},need:n,keys:["class","Notes:","def","__init__(self, path):","self.db","sqlite3.connect(","CREATE TABLE IF NOT EXISTS","add(self, text):","find(self, word):","drop(self, text):","with self.db:",".execute(","INSERT INTO","LIKE ?","ORDER BY rowid DESC","DELETE FROM",".rowcount","return"]}),e("Ask with the ORM","magnifier",3,"Write `long_books(s, limit)` for a session `s`. It returns the titles of all books with more than `limit` pages, sorted by title. Use `select`, `where` and `order_by`. Don’t load all the books.",`def long_books(s, limit):
    q = select(Book.title).where(
        Book.pages > limit).order_by(Book.title)
    return list(s.scalars(q))`,"The query reads like SQL, but it is made of Python objects. The database does the choosing and the sorting.","`select(Book.title).where(…).order_by(…)`, and then `s.scalars(q)`.",{given:i+`
class Book(Base):
    __tablename__ = "books"
    id: Mapped[int] = mapped_column(
        primary_key=True)
    title: Mapped[str]
    pages: Mapped[int]`,then:a+`
s = Session(engine)
s.add_all([Book(title="Soup", pages=300),
           Book(title="Fog", pages=90),
           Book(title="Owl", pages=400)])
s.commit()`,tests:{"long_books(s, 100)":"['Owl', 'Soup']","long_books(s, 999)":"[]"},need:[{re:"\\.where\\(",say:"Let the database choose the rows, with `.where(…)`."}],keys:["def","long_books(s, limit):","q","select(Book.title)",".where(","Book.pages > limit",")",".order_by(Book.title)","return","list(","s.scalars(q)"]})]),f=JSON.parse(`{"1bgpfada3":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":9,"f":[{"n":"main","v":[["db",{"r":"1"}],["add",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"add"}}}],"out":""},"1d3ikrqbv":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":9,"f":[{"n":"main","v":[["db",{"r":"1"}],["lend",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"lend"}}}],"out":""},"1gtzi69ed":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":9,"f":[{"n":"main","v":[["db",{"r":"1"}],["listing",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"listing"}}},{"l":15,"o":0},{"l":9,"f":[{"n":"main","v":[["db",{"r":"1"}],["listing",{"r":"2"}]],"l":16},{"n":"listing","v":[["db",{"r":"1"}],["by","'id; DROP TABLE books'"]]}],"o":0,"e":"call"},{"l":10,"o":0,"b":1},{"l":11,"o":0,"e":"exc","err":"ValueError: id; DROP TABLE books"},{"l":16,"f":[{"n":"main","v":[["db",{"r":"1"}],["listing",{"r":"2"}]]}],"o":0,"e":"exc","err":"ValueError: id; DROP TABLE books"},{"l":18,"o":0,"e":"catch","err":"ValueError: id; DROP TABLE books"},{"l":19,"f":[{"n":"main","v":[["db",{"r":"1"}],["listing",{"r":"2"}],["bad","'refused'"]]}],"o":0}],"out":""},"1nc56al7c":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":6,"f":[{"n":"main","v":[["db",{"r":"1"}],["trick","\\"x' OR '1'='1\\""]]}],"o":0},{"l":7,"f":[{"n":"main","v":[["db",{"r":"1"}],["trick","\\"x' OR '1'='1\\""],["find",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"find"}}}],"out":""},"1qigh85ki":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Notes",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Notes"}}},{"l":2,"f":[{"n":"main","v":[["Notes",{"r":"1"}]],"l":19},{"n":"Notes.__init__","v":[["self",{"r":"2"}],["path","'notes.db'"]]}],"o":0,"e":"call","h":{"2":{"t":"Notes","k":[]}}},{"l":3,"o":0,"h":{"2":{"t":"Notes","k":[["db",{"r":"3"}]]},"3":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":4,"o":0,"e":"return"},{"l":19,"f":[{"n":"main","v":[["Notes",{"r":"1"}],["n",{"r":"2"}]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["Notes",{"r":"1"}],["n",{"r":"2"}]],"l":20},{"n":"Notes.add","v":[["self",{"r":"2"}],["text","'buy tea'"]]}],"o":0,"e":"call"},{"l":7,"o":0},{"l":8,"o":0},{"l":7,"o":0,"e":"return"},{"l":20,"f":[{"n":"main","v":[["Notes",{"r":"1"}],["n",{"r":"2"}]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["Notes",{"r":"1"}],["n",{"r":"2"}]],"l":21},{"n":"Notes.add","v":[["self",{"r":"2"}],["text","'call Mo'"]]}],"o":0,"e":"call"},{"l":7,"o":0},{"l":8,"o":0},{"l":7,"o":0,"e":"return"},{"l":21,"f":[{"n":"main","v":[["Notes",{"r":"1"}],["n",{"r":"2"}]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["Notes",{"r":"1"}],["n",{"r":"2"}]],"l":22},{"n":"Notes.add","v":[["self",{"r":"2"}],["text","'tea with Mo'"]]}],"o":0,"e":"call"},{"l":7,"o":0},{"l":8,"o":0},{"l":7,"o":0,"e":"return"},{"l":22,"f":[{"n":"main","v":[["Notes",{"r":"1"}],["n",{"r":"2"}]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Notes",{"r":"1"}],["n",{"r":"2"}]],"l":23},{"n":"Notes.__init__","v":[["self",{"r":"4"}],["path","'notes.db'"]]}],"o":0,"e":"call","h":{"4":{"t":"Notes","k":[]}}},{"l":3,"o":0,"h":{"4":{"t":"Notes","k":[["db",{"r":"5"}]]},"5":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":4,"o":0,"e":"return"},{"l":23,"f":[{"n":"main","v":[["Notes",{"r":"1"}],["n",{"r":"2"}],["again",{"r":"4"}]]}],"o":0}],"out":""},"7dumri8q":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["add",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"add"}}},{"l":3,"f":[{"n":"main","v":[["add",{"r":"1"}]],"l":8},{"n":"add","v":[["name","'Bo'"]]}],"o":0,"e":"call"},{"l":4,"f":[0,{"n":"add","v":[["name","'Bo'"],["db",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":5,"o":0},{"l":6,"o":0},{"l":5,"o":0},{"l":7,"o":0,"e":"return"},{"l":8,"f":[{"n":"main","v":[["add",{"r":"1"}]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["add",{"r":"1"}]],"l":9},{"n":"add","v":[["name","'Al'"]]}],"o":0,"e":"call"},{"l":4,"f":[0,{"n":"add","v":[["name","'Al'"],["db",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":5,"o":0},{"l":6,"o":0},{"l":5,"o":0},{"l":7,"o":0,"e":"return"},{"l":9,"f":[{"n":"main","v":[["add",{"r":"1"}]]}],"o":0},{"l":10,"f":[{"n":"main","v":[["add",{"r":"1"}],["q","'SELECT who FROM t'"]]}],"o":0},{"l":11,"f":[{"n":"main","v":[["add",{"r":"1"}],["q","'SELECT who FROM t'"],["rows",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"Cursor","s":"sqlite3.Cursor object"}}},{"l":12,"f":[{"n":"main","v":[["add",{"r":"1"}],["q","'SELECT who FROM t'"],["rows",{"r":"4"}],["seen",{"r":"5"}]]}],"o":0,"h":{"5":{"t":"list","i":[{"r":"6"},{"r":"7"}]},"6":{"t":"tuple","i":["'Bo'"]},"7":{"t":"tuple","i":["'Al'"]}}}],"out":""},"j699rfb5":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":9,"f":[{"n":"main","v":[["db",{"r":"1"}],["books_of",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"books_of"}}}],"out":""},"jtwmqag5":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":3,"o":0},{"l":10,"f":[{"n":"main","v":[["db",{"r":"1"}],["load",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"load"}}},{"l":10,"f":[{"n":"main","v":[["db",{"r":"1"}],["load",{"r":"2"}]],"l":17},{"n":"load","v":[["db",{"r":"1"}],["lines",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"list","i":["'title,who'","'Owl,Ida'","'\\"Tea, hot\\",'"]}}},{"l":11,"f":[0,{"n":"load","v":[["db",{"r":"1"}],["lines",{"r":"3"}],["r",{"r":"4"}]]}],"o":0,"e":"exc","err":"StopIteration","h":{"4":{"t":"dict","k":[["'title'","'Tea, hot'"],["'who'","''"]]}}},{"l":13,"f":[0,{"n":"load","v":[["db",{"r":"1"}],["lines",{"r":"3"}],["rows",{"r":"5"}],["q","'INSERT INTO books(title, who)\\\\n    …'"]]}],"o":0,"h":{"5":{"t":"list","i":[{"r":"6"},{"r":"7"}]},"6":{"t":"tuple","i":["'Owl'","'Ida'"]},"7":{"t":"tuple","i":["'Tea, hot'","None"]}}},{"l":15,"o":0},{"l":16,"o":0},{"l":15,"o":0,"e":"return"},{"l":17,"f":[{"n":"main","v":[["db",{"r":"1"}],["load",{"r":"2"}]]}],"o":0},{"l":19,"f":[{"n":"main","v":[["db",{"r":"1"}],["load",{"r":"2"}],["q","'SELECT title, who FROM books'"]]}],"o":0},{"l":20,"f":[{"n":"main","v":[["db",{"r":"1"}],["load",{"r":"2"}],["q","'SELECT title, who FROM books'"],["rows",{"r":"8"}]]}],"o":0,"h":{"8":{"t":"list","i":[{"r":"9"},{"r":"10"},{"r":"11"},{"r":"12"},{"r":"13"}]},"9":{"t":"tuple","i":["'Fog'","'Bo'"]},"10":{"t":"tuple","i":["'Soup'","None"]},"11":{"t":"tuple","i":["'Tea'","'Bo'"]},"12":{"t":"tuple","i":["'Owl'","'Ida'"]},"13":{"t":"tuple","i":["'Tea, hot'","None"]}}}],"out":""},"lqui3gbl":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":9,"f":[{"n":"main","v":[["db",{"r":"1"}],["book",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"book"}}}],"out":""}}`);export{b as default,f as traces};
