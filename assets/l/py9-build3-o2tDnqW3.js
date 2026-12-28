import{F as s,G as e}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const o=`from fastapi import Depends, FastAPI, HTTPException
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field
from sqlalchemy import create_engine, select
from sqlalchemy.orm import (DeclarativeBase, Mapped,
    Session, mapped_column)

app = FastAPI()
engine = create_engine("sqlite:///books.db")

class Base(DeclarativeBase):
    pass`,t="client = TestClient(app)",l=s("py9-build3","The Book Service","server","P9.4",o,[e("The Table","You build a complete web service with real FastAPI and real SQLAlchemy. Start with the table. Write the class `Book(Base)` for the table `books`: `id` (a whole number, the primary key), `title` (a text) and `pages` (a whole number). Then create the table with `Base.metadata.create_all(engine)`.",`class Book(Base):
    __tablename__ = "books"
    id: Mapped[int] = mapped_column(
        primary_key=True)
    title: Mapped[str]
    pages: Mapped[int]

Base.metadata.create_all(engine)`,"If the table is already there, `create_all` does nothing. So the program can start again and again with the same file.",'`__tablename__ = "books"`, and one line with `Mapped[…]` for each column.',{then:`with Session(engine) as s:
    s.add(Book(title="Fog", pages=90))
    s.commit()
    n = s.scalars(select(Book.title)).all()`,tests:{n:"['Fog']","[c.name for c in Book.__table__.columns]":"['id', 'title', 'pages']"},keys:["class","Book(Base):","__tablename__",'= "books"',"id:","title:","pages:","Mapped[int]","Mapped[str]","= mapped_column(","primary_key=True",")","Base.metadata.create_all(engine)"]}),e("What May Come In","Write two pydantic models. `New` is what a client sends: `title` with at least 1 letter, and `pages` of at least 1. `Out` is what you answer: `id`, `title` and `pages`.",`class New(BaseModel):
    title: str = Field(min_length=1)
    pages: int = Field(ge=1)

class Out(BaseModel):
    id: int
    title: str
    pages: int`,"Two models, because the client can’t choose the `id`. The table is a third class: how you store something and what you show are different things.","For the text, use `Field(min_length=1)`, and for the number `Field(ge=1)`.",{then:`def ok(**data):
    try: New(**data)
    except ValueError: return False
    return True`,tests:{'ok(title="Fog", pages=90), ok(title="", pages=90), ok(title="Fog", pages=0)':"(True, False, False)",'Out(id=1, title="Fog", pages=90).model_dump()':"{'id': 1, 'title': 'Fog', 'pages': 90}"},keys:["class","New(BaseModel):","Out(BaseModel):","title: str","pages: int","id: int","=","Field(min_length=1)","Field(ge=1)"]}),e("Store a Book","Write the dependency `db()`: it opens a `Session(engine)` and gives it with `yield`. Then write `POST /books` with status 201 and `response_model=Out`. It stores the new book and returns it.",`def db():
    with Session(engine) as s:
        yield s

@app.post("/books", status_code=201,
          response_model=Out)
def add(new: New, s: Session = Depends(db)):
    book = Book(title=new.title, pages=new.pages)
    s.add(book)
    s.commit()
    s.refresh(book)
    return book`,"Each request gets its own session, and `with` closes it after the answer. `refresh` reads the row again, so the book now has its `id`.","The route needs two parameters: `new: New` and `s: Session = Depends(db)`.",{then:t+`
a = client.post("/books", json={"title": "Fog",
                                "pages": 90})
b = client.post("/books", json={"title": ""})`,tests:{"a.status_code, a.json()":"(201, {'id': 1, 'title': 'Fog', 'pages': 90})","b.status_code":"422"},keys:["def","db():","with","Session(engine)","as s:","yield s","@app.post(",'"/books",',"status_code=201,","response_model=Out)","add(new: New, s: Session = Depends(db)):","book","Book(title=new.title, pages=new.pages)","s.add(book)","s.commit()","s.refresh(book)","return book"]}),e("Show the Books","Write `GET /books`. It returns all books, sorted by title. With `/books?q=fo`, it returns only the books with `fo` in the title (big and small letters are the same). Let the database search: `Book.title.icontains(q)`.",`@app.get("/books", response_model=list[Out])
def everything(q: str = "",
               s: Session = Depends(db)):
    return s.scalars(
        select(Book).where(Book.title.icontains(q))
        .order_by(Book.title)).all()`,"An empty text is in every title. So without `q`, you get all the books, and you don’t need an `if`.",'`select(Book).where(…).order_by(Book.title)`, and the default value of `q` is `""`.',{then:t+`
for t in ("Soup", "Fog", "Foxes"):
    client.post("/books",
                json={"title": t, "pages": 9})
def titles(url):
    return [b["title"]
            for b in client.get(url).json()]`,tests:{'titles("/books")':"['Fog', 'Foxes', 'Soup']",'titles("/books?q=FO")':"['Fog', 'Foxes']",'titles("/books?q=zz")':"[]"},keys:["@app.get(",'"/books",',"response_model=list[Out])","def",'everything(q: str = "", s: Session = Depends(db)):',"return","s.scalars(","select(Book)",".where(","Book.title.icontains(q)",")",".order_by(Book.title)",".all()"]}),e("One Book, or 404","Write the dependency `find(n: int, s: Session = Depends(db))`. It returns the book with this `id`, or raises a 404 with `no such book`. Then write `GET /books/{n}`, which uses it: `book=Depends(find)`.",`def find(n: int, s: Session = Depends(db)):
    book = s.get(Book, n)
    if book is None:
        raise HTTPException(404, "no such book")
    return book

@app.get("/books/{n}", response_model=Out)
def one(book=Depends(find)):
    return book`,"A dependency can use other dependencies. The route itself is only one line, and the check for 404 stands in one place.","`s.get(Book, n)` gives the book or `None`.",{then:t+`
client.post("/books",
            json={"title": "Fog", "pages": 9})`,tests:{'client.get("/books/1").json()["title"]':"'Fog'",'client.get("/books/7").status_code':"404",'client.get("/books/7").json()':"{'detail': 'no such book'}",'client.get("/books/x").status_code':"422"},keys:["def","find(n: int, s: Session = Depends(db)):","book","s.get(Book, n)","if","is None:","raise",'HTTPException(404, "no such book")',"return book","@app.get(",'"/books/{n}",',"response_model=Out)","one(book=Depends(find)):"]}),e("Delete a Book","Write `DELETE /books/{n}` with status 204. It deletes the book. If there is no such book, the answer is 404. Use `find` again.",`@app.delete("/books/{n}", status_code=204)
def remove(book=Depends(find),
           s: Session = Depends(db)):
    s.delete(book)
    s.commit()`,"In one request, FastAPI calls `db` only once. So `find` and `remove` work with the same session. Your service can now store, show, search and delete. Real services have more routes, but the same parts.","The route needs `book=Depends(find)` and `s: Session = Depends(db)`. Then `s.delete(…)` and save.",{play:`client = TestClient(app)
for title in ("Fog", "Soup", "Owls at Night"):
    client.post("/books", json={"title": title, "pages": 90})
print(client.get("/books?q=o").json())
print(client.delete("/books/1"))
print(client.get("/books/1").json())`,then:t+`
for t in ("Fog", "Soup"):
    client.post("/books",
                json={"title": t, "pages": 9})
a = client.delete("/books/1").status_code
b = client.delete("/books/1").status_code`,tests:{"a, b":"(204, 404)",'[x["title"] for x in client.get("/books").json()]':"['Soup']"},keys:["@app.delete(",'"/books/{n}",',"status_code=204)","def","remove(book=Depends(find), s: Session = Depends(db)):","s.delete(book)","s.commit()"]})]),d=JSON.parse("{}");export{l as default,d as traces};
