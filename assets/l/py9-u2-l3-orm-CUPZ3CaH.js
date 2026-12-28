import{l as n,a as o,c as t,o as i,O as r,m as l,t as d,k as h,s as c,z as a,d as y,v as b}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const e=s=>b(s,{lang:"pyx"}),m=`mkdir library; cd library; uv init -q --bare; uv add -q sqlalchemy
cat > models.py <<'END'
from sqlalchemy import create_engine, event
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column
class Base(DeclarativeBase): pass
class Book(Base):
    __tablename__ = "books"
    id: Mapped[int] = mapped_column(primary_key=True)
    title: Mapped[str]
engine = create_engine("sqlite:///library.db")
def desk(): return Session(engine)
def listen():
    @event.listens_for(engine, "before_cursor_execute")
    def say(con, cur, sql, *rest): print(" ".join(sql.split()))
END
uv run python -c 'from models import *
Base.metadata.create_all(engine)
with desk() as s:
    s.add(Book(title="Fog")); s.commit()'
echo 'listen()' >> models.py
cat > rename.py <<'END'
from models import Book, desk

with desk() as s:
    fog = s.get(Book, 1)
    fog.title = "Fog, Second Edition"
END
cat > look.py <<'END'
import sqlite3
db = sqlite3.connect("library.db")
title = db.execute("SELECT title FROM books").fetchone()[0]
print(title)
raise SystemExit(title == "Fog")
END`,g=n("py9-u2-l3-orm","Tables as Classes: ORM","Models, Session, select, and the N+1 problem.","P9.2",[o("","There is no SQL here, only a class and an object. Which SQL does the database get?",["`UPDATE books SET title=? WHERE books.id = ?`",["`INSERT INTO books (title) VALUES (?)`","That would add a second book. But this object came from row 1."],["None, because it is only an attribute","For a normal class, that would be right. But SQLAlchemy watches this class."]],"You change an attribute, and the library writes the SQL, with placeholders. This is called an ==ORM==: rows become objects, and changes to the objects become SQL. The best-known one for Python is **SQLAlchemy**.","The book already exists, and something about it has changed.",{v:e(`book = s.get(Book, 1)
book.title = "Fog, Second Edition"
s.commit()`)}),t("py9.2-orm","Databases and Python have different names for similar things. Guess the partner of each one.",{type:"flip",rows:[["a table","a class"],["a column","an attribute with a type hint"],["a row","an object"],["a foreign key","an attribute that contains another object"]]},"ORM means object-relational mapper.",{gate:!0}),o("py9.2-model py8.1-optional","This class describes a whole table. Which column can be empty?",["`year`",["`title`","`Mapped[str]` always means a text, so the column is `NOT NULL`."],["All of them, because hints aren’t checked","Python doesn’t check them. But SQLAlchemy reads them to create the table."]],"For `int | None`, the column can be `NULL`. For `str`, it is `NOT NULL`. So you write the rules as normal type hints.","Which hint also allows `None`?",{v:e(`class Book(Base):
    __tablename__ = "books"

    id: Mapped[int] = mapped_column(
        primary_key=True)
    title: Mapped[str]
    year: Mapped[int | None]`)}),i("py9.2-session",'A ==Session== collects your changes until you commit. The object `fog = Book(title="Fog")` already exists. Save it, then print its id.',["`with Session(engine) as s:`","`s.add(fog)`","`s.commit()`","`print(fog.id)`"],"This prints `1`. Before the commit, `fog.id` was `None`, because the database chooses the number. (`engine` knows where the database is.)","First open the session, then add the book, then save. When does it get its number?"),t("py9.2-session py9.2-commit","You change an attribute. When does the database get this change? Here SQLAlchemy shows every SQL command that it sends.",r(m,[["cat rename.py","It opens a `Session`, gets *Fog* and changes the title."],["uv run rename.py","These are the SQL commands that the database got."],["uv run look.py","Now the new title is in the table.","This is still the old title, because nobody called `commit`."],"?ls"],[["Read the program.",{ran:"cat rename.py"}],["Run it. Which SQL commands does it send?",{ran:"uv run rename.py"}],["Look into the table. Has the title changed?",{tried:"uv run look.py"}],["Add the missing line, run the program again, and look again.",{ran:"uv run look.py"}]],{who:"ilse",at:"~/library",world:["files"],fold:[".venv","models.py","pyproject.toml","uv.lock","library.db"],edits:[["Add s.commit()","cd library; grep -q commit rename.py && exit 1; echo '    s.commit()' >> rename.py"]]}),"The database gets your changes at the commit.",{gate:!0}),o("py9.2-orm-select py9.2-placeholder","This compares a column with a number, but the result isn’t True or False. What does it print?",["`books.year > :year_1`",["`False`","There is no year that could be compared. `Book` is the class, not one book."],["`TypeError`","For a normal class, that would be right. But these attributes have their own `>`."]],"The comparison makes a **piece of SQL**, with a placeholder. The value is passed separately, so it is safe.","This is used for a `WHERE`. What does a `WHERE` need?",{v:e("print(Book.year > 1990)")}),l("py9.2-orm-select","So you can write a query in Python. Which SQL does each part become?",{"`select(Book)`":"`SELECT` every column `FROM books`","`select(Book.title)`":"`SELECT books.title FROM books`","`.where(Book.year > 1990)`":"`WHERE books.year > ?`","`.order_by(Book.title)`":"`ORDER BY books.title`"},"`s.scalars(…)` sends the query and gives you `Book` objects: `for book in s.scalars(select(Book)):`.","Read both sides. Which words are similar?"),d("py9.2-n-plus-one","There are 100 loans, each with a different book. The book is loaded only when you use `loan.book`. How many queries does this loop send?","101","One query gets the loans, and then there is one more for **each** book. This is called the ==N+1 problem==. With a database on another computer, it makes your program very slow.","One query gets the list. What happens in every turn of the loop?",{v:e(`loans = s.scalars(select(Loan))
for loan in loans:
    print(loan.book.title)`)}),t("py9.2-n-plus-one","The solution is to say in advance that you need the books. These are the numbers for the same 100 loans:",h({type:"bars",items:[{label:"without a change",value:101,display:"101 queries"},{label:"selectinload",value:2,display:"2 queries"},{label:"joinedload",value:1,display:"1, with a `JOIN`"}]},e(`q = select(Loan).options(
    selectinload(Loan.book))`)),"Get everything with one or two queries."),o("py9.2-n-plus-one py9.1-join","The same problem exists without an ORM. This code uses `sqlite3`. What is better?",["One query with a `JOIN`",["`fetchall()` for the loans first","There is still one query for each loan."],["An index on `books.id`","Then every query is a bit faster. But there is still one for each loan."]],"A query inside a loop is always a warning sign. The database can match all the pairs itself, with one query.","What can the database do that this loop does by hand?",{v:e(`q = """SELECT title FROM books
       WHERE id = ?"""
for book_id, who in loans:
    c = db.execute(q, (book_id,))
    print(who, c.fetchone()[0])`)}),c("py9.2-sql-or-orm","Would you use an ORM or write the SQL yourself?",{ORM:["load a member, change the address, save it","an app with 30 tables and many forms"],"SQL by hand":["a report: late days for each month and town","set 200,000 rows to 0","a small script with one table"]},'For single objects that you load and change, use the ORM. For totals and big changes, use SQL. SQLAlchemy can do both: `s.execute(text("…"))` runs your own SQL.',"Is it about one object or about very many rows?"),a("py9.2-orm py5.5-dataclass","Now write the most important part of an ORM yourself: `load(db)` returns a list with one `Book` object for each row.",`
def load(db):
    q = "SELECT * FROM books"
    cur = db.execute(q)
    return [Book(*r) for r in cur]`,"Rows go in, and objects come out. A real ORM also notices your changes and saves them.","How do you pass a tuple as two separate arguments?",{given:`import sqlite3
from dataclasses import dataclass
@dataclass
class Book:
    title: str
    year: int | None`,starter:`def load(db):
    q = "SELECT * FROM books"
    `,then:`db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE books(title, year);
INSERT INTO books VALUES
('Fog', 1961), ('Soup', NULL);""")`,tests:{"load(db)":"[Book(title='Fog', year=1961), Book(title='Soup', year=None)]","load(db)[0].title":"'Fog'"},keys:["cur","db.execute(q)","return","Book(","*","for","in"]}),a("py9.2-orm","Now with **real** SQLAlchemy. (The app loads it the first time, about 2 MB.) Store a new `Book` with the title `Fog` and 400 days in the session `s`, and save it.",`s.add(Book(title="Fog", days=400))
s.commit()`,"You wrote no SQL, but SQLAlchemy sent an `INSERT` to the database. It also filled in the `id` for you.","First `s.add(…)` with a new object. Which method saves?",{given:`from sqlalchemy import create_engine, select
from sqlalchemy.orm import (Session, Mapped,
    mapped_column, DeclarativeBase)
class Base(DeclarativeBase): pass
class Book(Base):
    __tablename__ = "books"
    id: Mapped[int] = mapped_column(
        primary_key=True)
    title: Mapped[str]
    days: Mapped[int]
engine = create_engine("sqlite://")
Base.metadata.create_all(engine)
s = Session(engine)`,then:`other = Session(engine)
b = other.scalars(select(Book)).first()
print(b.id, b.title, b.days)`,tests:{"b.title, b.days":"('Fog', 400)"},keys:["s.add(","Book(",'title="Fog"',"days=400",")","s.commit()"]}),y(["ORM: a class is a table, an object is a row","`s.add(x)` and then `s.commit()`. Only then it is saved","`.where(Book.year > 1990)` becomes a `WHERE`","N+1 problem: a query inside a loop. `selectinload` solves it","For reports and big changes, write the SQL yourself"],"The ORM writes the SQL. You should still understand it.")]),f=JSON.parse('{"1ubtbqx9x":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["Book",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Book"}}},{"l":6,"f":[{"n":"main","v":[["Book",{"r":"1"}],["load",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"load"}}},{"l":10,"f":[{"n":"main","v":[["Book",{"r":"1"}],["load",{"r":"2"}],["db",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":11,"o":0}],"out":""},"s5up9qvzt":{"worlds":[{"cwd":"~/library","files":[["library",1,"",""],["library/.venv",1,"",""],["library/library.db",0,"","57c9"],["library/look.py",0,"","7e41"],["library/models.py",0,"","6512"],["library/pyproject.toml",0,"","15d0"],["library/rename.py",0,"","eaa6"],["library/uv.lock",0,"","e508"]],"py":"/usr/bin/python","shelf":["sqlalchemy 2.1.10","typing-extensions 4.16.0"]},{"cwd":"~/library","files":[["library",1,"",""],["library/.venv",1,"",""],["library/library.db",0,"","57c9"],["library/look.py",0,"","7e41"],["library/models.py",0,"","6512"],["library/pyproject.toml",0,"","15d0"],["library/rename.py",0,"","949a"],["library/uv.lock",0,"","e508"]],"py":"/usr/bin/python","shelf":["sqlalchemy 2.1.10","typing-extensions 4.16.0"]},{"cwd":"~/library","files":[["library",1,"",""],["library/.venv",1,"",""],["library/library.db",0,"","c4cf"],["library/look.py",0,"","7e41"],["library/models.py",0,"","6512"],["library/pyproject.toml",0,"","15d0"],["library/rename.py",0,"","949a"],["library/uv.lock",0,"","e508"]],"py":"/usr/bin/python","shelf":["sqlalchemy 2.1.10","typing-extensions 4.16.0"]}],"outs":["from models import Book, desk\\n\\nwith desk() as s:\\n    fog = s.get(Book, 1)\\n    fog.title = \\"Fog, Second Edition\\"","SELECT books.id, books.title FROM books WHERE books.id = ?","Fog","library.db  models.py\\t    rename.py\\nlook.py     pyproject.toml  uv.lock","","from models import Book, desk\\n\\nwith desk() as s:\\n    fog = s.get(Book, 1)\\n    fog.title = \\"Fog, Second Edition\\"\\n    s.commit()","SELECT books.id, books.title FROM books WHERE books.id = ?\\nUPDATE books SET title=? WHERE books.id = ?","Fog, Second Edition"],"go":[[[0,0,0],[0,1,0],[0,2,1],[0,3,0],[1,4,0]],[[1,5,0],[2,6,0],[1,2,1],[1,3,0],[-1,0,1]],[[2,5,0],[2,1,0],[2,7,0],[2,3,0],[-1,0,1]]]}}');export{g as default,f as traces};
