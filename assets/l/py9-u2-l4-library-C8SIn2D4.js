import{l as o,c as n,k as a,v as s,a as e,x as i,y as r,w as l,z as t,B as h,d}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const m=o("py9-u2-l4-library","Lending Library","A project: books, members, loans, and a class for them.","P9.2",[n("py9.2-wrap-db","You will build a small library program with about 40 lines. It stores everything in a database, and it can refuse a loan.",a({type:"icon",name:"books",size:"s"},s(`> lend Fog Bo
ok
> lend Fog Ida
Fog is with Bo
> back Fog
ok
> lend Fog Ida
ok`,{lang:"text"})),"The user doesn’t see any SQL."),e("py9.1-foreign-key py9.1-null","There are three tables: books, members and loans. How does the program know that *Fog* is on loan **now**?",["Its loan has no `back` date yet",["`books` has a column `out`","Then the same information is in two tables, and one day they may not match."],["It deletes the loan when the book comes back","Then you can never find out who had the book before."]],"The table is `loans(book_id, member_id, back)`, and `back` is `NULL` until the book comes back. So every fact is stored once, and you keep the history.","One thing about this loan isn’t known yet. How does a table store that?"),i("py9.2-schema py9.1-constraints","Create the first table. The program should work with a new file, and also with a file that already has the table.",`from sqlite3 import connect
db = connect(":memory:")
make = """
CREATE TABLE ⟦IF NOT EXISTS⟧ books(
  id INTEGER PRIMARY KEY,
  title TEXT ⟦NOT NULL⟧ UNIQUE)"""
db.execute(make)
db.execute(make)
print("made twice, no crash")`,["OR REPLACE","IS NULL"],"Without `IF NOT EXISTS`, the second run would stop with “table books already exists”. And every book must have a title.","The last lines create the table twice, to test this.",{out:"made twice, no crash"}),r("py9.2-wrap-db py5.1-init","Now the class. It opens the file, creates the table if it is missing, and stores the connection.",`def __init__(self, path):
    db = connect(path)
    db.execute(MAKE)
    self.db = db`,"The rest of the program only calls methods like `lib.lend(…)`. If the tables change later, you only have to change this class.","You need a connection before you can create a table.",{given:`from sqlite3 import connect
MAKE = """CREATE TABLE
IF NOT EXISTS books(title)"""
class Library:`,then:`lib = Library(":memory:")
print(type(lib.db).__name__)`,extra:["    db = self.db"],accept:[`def __init__(self, path):
    db = connect(path)
    self.db = db
    db.execute(MAKE)`],out:"Connection"}),e("py9.2-fk-pragma","By mistake, somebody adds a loan for book 99, which doesn’t exist. The column has the rule `REFERENCES books(id)`. What does **SQLite** do?",["It stores the loan",["It refuses","It knows the rule. But it checks it only if you switch this on."],["It creates a book 99","It would need a title for that. No, it doesn’t create anything."]],'By default, SQLite doesn’t check this rule. Write `db.execute("PRAGMA foreign_keys = ON")` in `__init__`, after `connect`. Then you get: `FOREIGN KEY constraint failed`.',"SQLite isn’t very strict by default.",{sure:!0,role:"miscon"}),l("py9.1-null py9.1-insert","Book 1 is on loan, because its loan has no `back` date. But the program says that it is free. Which line is wrong?",`from sqlite3 import connect
run = connect(":memory:").execute
run("CREATE TABLE l(id, back)")
run("INSERT INTO l(id) VALUES(1)")
q = """SELECT * FROM l
WHERE id = 1 AND back = NULL"""
loan = run(q).fetchone()
print("out" if loan else "free")`,6,'WHERE id = 1 AND back IS NULL"""',"`= NULL` is never true, so the query finds nothing, and every book looks free. There is no error message.","In which line is a condition that can never be true?",{wrong:"free",out:"out"}),t("py9.2-placeholder py9.2-transaction","A book comes back. Finish `give_back`: store the day, but only in the **open** loan of this book. Also save the change.",`
def give_back(db, book, day):
    q = """UPDATE loans SET back=?
           WHERE book = ?
           AND back IS NULL"""
    with db:
        db.execute(q, (day, book))`,"Without the last condition, Ida’s old loan would also get the new date.","There are two `?`, so the values must be in the same order. And how do you find the open loan?",{given:`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE loans(book,who,back);
INSERT INTO loans VALUES
(1, 'Ida', '05-02'),
(1, 'Bo', NULL),
(2, 'Pia', NULL);""")`,starter:`def give_back(db, book, day):
    q = """UPDATE loans SET back=?
           
    with db:
        `,then:`give_back(db, 1, "05-20")
q = "SELECT who, back FROM loans"
rows = db.execute(q).fetchall()`,tests:{rows:"[('Ida', '05-02'), ('Bo', '05-20'), ('Pia', None)]","db.in_transaction":"False"},keys:["WHERE","book = ?","AND","back IS NULL",'"""',"db.execute(","q","(day, book)"]}),e("py9.2-memory-test py4.4-fixture",'Every test starts with a new `Library(":memory:")`. Why don’t all tests use the same one?',["No test should depend on what another test left behind",["You can use a database in memory only once","You can use it as often as you like. That is the problem."],["A new one is faster","It is fast enough. But that isn’t the reason."]],"Every test gets an empty database, and it never changes the real file. In pytest, this is a fixture with two lines.","What if the first test lends *Fog*, and the second test needs it on the shelf?"),e("py9.2-memory-test py4.4-edge-cases","There are already four tests: lend, give back, lend twice, and a book that doesn’t exist. Which test would you add?",["Lend, give back, then **lend again**",["Lend another title","That tests the same thing again."],["Test that SQLite sorts correctly","The makers of SQLite have already tested that."]],"This test finds a program that looks at **any** old loan, not only at the open one. Good tests combine several steps.","Which one tests something that no other test does?"),h("py9.1-update-delete py9.2-commit","Do you need a commit after this?",["Yes","No"],[["“INSERT INTO loans …”",0],["“SELECT * FROM books”",1,"It only reads."],["“UPDATE … SET back = ?”",0],["“DELETE FROM members …”",0],["“SELECT COUNT(*) …”",1],["“an INSERT inside with db:”",1,"The block does the commit itself."],["“executemany with 500 books”",0]],"Everything that changes data needs a commit. Reading doesn’t. `with db:` does it for you."),t("py9.1-group-by py9.1-order-limit","Add a function: `top(db)` returns the **name** of the member with the most loans.",`
def top(db):
    q = """SELECT who FROM loans
           GROUP BY who
           ORDER BY COUNT(*) DESC
           LIMIT 1"""
    row = db.execute(q).fetchone()
    return row[0]`,"One group for each name, the biggest first, and only one row. You could also do this with a loop in Python, but then all loans would have to be loaded.","Group by name, sort by the count, take one row. What does `fetchone` give you?",{given:`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE loans(who, title);
INSERT INTO loans VALUES
('Ida', 'Soup'), ('Bo', 'Soup'),
('Bo', 'Fog'), ('Pia', 'Fog');""")`,starter:`def top(db):
    q = """SELECT who FROM loans
           
    `,tests:{"top(db)":"'Bo'"},keys:["GROUP BY","who","ORDER BY","COUNT(*)","DESC","LIMIT 1",'"""',"db.execute(q)",".fetchone()","[0]","return"]}),d(["Three tables and one small class: the data is safe, even after a power cut","An open loan has `back IS NULL`. So you keep the history","Only one class contains SQL. The rest of the program calls its methods","Every test gets its own database in `:memory:`","Write `PRAGMA foreign_keys = ON` directly after `connect`"],"In unit 4, you will put it online.",{play:"library"})],"mix"),y=JSON.parse(`{"10xc0obci":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":8,"f":[{"n":"main","v":[["db",{"r":"1"}],["give_back",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"give_back"}}},{"l":8,"f":[{"n":"main","v":[["db",{"r":"1"}],["give_back",{"r":"2"}]],"l":14},{"n":"give_back","v":[["db",{"r":"1"}],["book","1"],["day","'05-20'"]]}],"o":0,"e":"call"},{"l":9,"f":[0,{"n":"give_back","v":[["db",{"r":"1"}],["book","1"],["day","'05-20'"],["q","'UPDATE loans SET back=?\\\\n          …'"]]}],"o":0},{"l":12,"o":0},{"l":13,"o":0},{"l":12,"o":0,"e":"return"},{"l":14,"f":[{"n":"main","v":[["db",{"r":"1"}],["give_back",{"r":"2"}]]}],"o":0},{"l":15,"f":[{"n":"main","v":[["db",{"r":"1"}],["give_back",{"r":"2"}],["q","'SELECT who, back FROM loans'"]]}],"o":0},{"l":16,"f":[{"n":"main","v":[["db",{"r":"1"}],["give_back",{"r":"2"}],["q","'SELECT who, back FROM loans'"],["rows",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":[{"r":"4"},{"r":"5"},{"r":"6"}]},"4":{"t":"tuple","i":["'Ida'","'05-02'"]},"5":{"t":"tuple","i":["'Bo'","'05-20'"]},"6":{"t":"tuple","i":["'Pia'","None"]}}}],"out":""},"1368ppm6q":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["run","execute"]]}],"o":0},{"l":2,"o":0},{"l":3,"o":0},{"l":4,"f":[{"n":"main","v":[["run","execute"],["q","'SELECT * FROM l\\\\nWHERE id = 1 AND b…'"]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["run","execute"],["q","'SELECT * FROM l\\\\nWHERE id = 1 AND b…'"],["loan",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"tuple","i":["1","None"]}}},{"l":7,"o":4}],"out":"out\\n"},"1jbubu56p":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["run","execute"]]}],"o":0},{"l":2,"o":0},{"l":3,"o":0},{"l":4,"f":[{"n":"main","v":[["run","execute"],["q","'SELECT * FROM l\\\\nWHERE id = 1 AND b…'"]]}],"o":0},{"l":6,"f":[{"n":"main","v":[["run","execute"],["q","'SELECT * FROM l\\\\nWHERE id = 1 AND b…'"],["loan","None"]]}],"o":0},{"l":7,"o":5}],"out":"free\\n"},"1kjtxa764":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"f":[{"n":"main","v":[["db",{"r":"1"}],["make","'\\\\nCREATE TABLE IF NOT EXISTS books(…'"]]}],"o":0},{"l":6,"o":0},{"l":7,"o":0},{"l":8,"o":21}],"out":"made twice, no crash\\n"},"1kkkyb1ac":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":7,"f":[{"n":"main","v":[["db",{"r":"1"}],["top",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"top"}}}],"out":""},"1tlrd7771":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["MAKE","'CREATE TABLE\\\\nIF NOT EXISTS books(t…'"]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["MAKE","'CREATE TABLE\\\\nIF NOT EXISTS books(t…'"],["Library",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Library"}}},{"l":4,"f":[{"n":"main","v":[["MAKE","'CREATE TABLE\\\\nIF NOT EXISTS books(t…'"],["Library",{"r":"1"}]],"l":8},{"n":"Library.__init__","v":[["self",{"r":"2"}],["path","':memory:'"]]}],"o":0,"e":"call","h":{"2":{"t":"Library","k":[]}}},{"l":5,"f":[0,{"n":"Library.__init__","v":[["self",{"r":"2"}],["path","':memory:'"],["db",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":6,"o":0},{"l":7,"o":0,"e":"return","h":{"2":{"t":"Library","k":[["db",{"r":"3"}]]}}},{"l":8,"f":[{"n":"main","v":[["MAKE","'CREATE TABLE\\\\nIF NOT EXISTS books(t…'"],["Library",{"r":"1"}],["lib",{"r":"2"}]]}],"o":0},{"l":9,"o":11}],"out":"Connection\\n"}}`);export{m as default,y as traces};
