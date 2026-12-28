const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/Steps-l0k3vJPn.js","assets/index-BL-_oYNG.js","assets/index-XVieFC94.css","assets/guess-Dh9lYdCI.js","assets/guess-CJZd4gEf.css","assets/grade-C3v_RtAo.js","assets/highlight-sOJd_xiq.js","assets/meta-CJUqUsVx.js","assets/Rich-CmI3h8Ll.js","assets/Gloss-DGeE-9Kt.js","assets/glossary-Ci0_UTdK.js","assets/meta-CWHR0iIL.css","assets/Steps-Cv38ugS3.css"])))=>i.map(i=>d[i]);
import{r as d,j as e,p as h,B as _,I as rn,C as q,b as V,d as on,g as I,k as sn,_ as an}from"./index-BL-_oYNG.js";import{u as ln,w as dn,C as G,E as H,P as J,a as fn,l as pn}from"./meta-CJUqUsVx.js";import"./highlight-sOJd_xiq.js";import"./Rich-CmI3h8Ll.js";import"./Gloss-DGeE-9Kt.js";import"./glossary-Ci0_UTdK.js";const cn=`# Yours: new rooms, things, doors.
# Go to the line THE FLAT.
from dataclasses import dataclass, field
from enum import Enum


class Dir(Enum):
    N, S = 1, -1
    E, W = 2, -2


@dataclass
class Room:
    name: str
    items: list = field(
        default_factory=list)
    exits: dict = field(
        default_factory=dict)
    wants: str = ""


def join(a, way, b):
    a.exits[way] = b
    back = Dir(-way.value)
    b.exits[back] = a


class Bot:
    def __init__(self, room):
        self.room = room
        self.bag = []
        self.power = 9

    def look(self):
        room = self.room
        items = ", ".join(room.items)
        items = items or "dust"
        ways = " ".join(
            way.name for way in room.exits)
        return (f"{room.name}: {items}\\n"
                f"Doors: {ways}  "
                f"Battery: {self.power}")

    def go(self, way):
        exits = self.room.exits
        if way not in exits:
            return "Bump. A wall."
        room = exits[way]
        cat = room.wants
        if cat and cat not in self.bag:
            return f"A cat wants {cat}."
        self.room = room
        self.power -= 1
        return self.look()

    def take(self, item):
        items = self.room.items
        if item not in items:
            return "No such thing here."
        items.remove(item)
        self.bag.append(item)
        return "Taken."


def obey(bot, line):
    match line.split():
        case ["go", to]:
            return bot.go(Dir[to.upper()])
        case ["take", *words]:
            item = " ".join(words)
            return bot.take(item)
        case ["look"]:
            return bot.look()
        case ["bag"]:
            return ", ".join(bot.bag)
    return "Try: go N, take sock, bag, look"


# THE FLAT
hall = Room("hall", ["sock"])
kitchen = Room("kitchen", ["cheese"])
balcony = Room("balcony", ["wet towel"])
sofa = Room("under the sofa", ["duck"],
            wants="cheese")
bed = Room("bedroom", ["one cold foot"])
join(hall, Dir.N, kitchen)
join(kitchen, Dir.E, balcony)
join(hall, Dir.E, sofa)
join(hall, Dir.S, bed)

print("""\\
Midnight. Lou can’t sleep without the
duck. You are Dustin, the robot vacuum.
Find it and bring it to the bedroom.
Try: go N, take sock, bag, look
""")
bot = Bot(hall)
print(bot.look())
while bot.power:
    try:
        line = input("> ").lower()
        print(obey(bot, line))
    except KeyError:
        print("Go where? N, E, S or W.")
    home = bot.room is bed
    if home and "duck" in bot.bag:
        print("Lou hugs it. Good night.")
        break
else:
    print("Battery empty. Good night.")
`,un=`# Yours: a new book in BOOKS, or a new
# tool: a function with a docstring that
# you add to TOOLS.
from trinity import small_ai

BOOKS = {
    "Fog": {"shelf": 4, "who": None},
    "Soup": {"shelf": 2, "who": "Bo"},
    "Owls at Night": {"shelf": 7,
                      "who": None},
}
RULES = "Help the readers of the library."


def find_book(title):
    """Says where a book is."""
    b = BOOKS.get(title)
    if b is None:
        return f"we don’t have {title}"
    who, n = b["who"], b["shelf"]
    if who:
        return f"{title} is with {who}"
    return f"{title} is on shelf {n}"


def lend_book(title):
    """Lends a book to the reader."""
    b = BOOKS.get(title)
    if b is None or b["who"]:
        return f"{title} is not free"
    b["who"] = "you"
    return f"{title} is yours for 30 days"


def back_book(title):
    """Takes a book back."""
    b = BOOKS.get(title)
    if b is None or b["who"] != "you":
        return f"you don’t have {title}"
    b["who"] = None
    return f"{title} is back on its shelf"


TOOLS = {f.__name__: f for f in
         (find_book, lend_book, back_book)}
RISKY = {"lend_book", "back_book"}


def about():
    return [{"name": name,
             "about": f.__doc__,
             "args": {"title": "text"}}
            for name, f in TOOLS.items()]


def run_tool(call):
    name, args = call["name"], call["args"]
    print(f"  [{name}: {args['title']}]")
    if name not in TOOLS:
        return "no such tool"
    if name in RISKY:
        ok = input("  Really? (yes) ")
        if ok != "yes":
            return "the reader said no"
    return TOOLS[name](**args)


class Assistant:
    def __init__(self, ai):
        self.ai, self.coins = ai, 0
        self.talk = [{"role": "system",
                      "text": RULES}]

    def add(self, role, text):
        self.talk.append(
            {"role": role, "text": text})

    def say(self, text):
        self.add("user", text)
        for _ in range(5):
            a = self.ai.send(self.talk,
                             about())
            t = a["tokens"]
            self.coins += (t["in"] * 3
                + t["out"] * 12) / 1_000_000
            if not a["tool"]:
                answer = a["text"]
                self.add("assistant",
                         answer)
                return answer
            self.add("tool",
                     run_tool(a["tool"]))
        return "Sorry, I can’t do that."


bot = Assistant(small_ai())
print("A small pretend model. Try these:")
print("  Can you find “Owls at Night”?")
print("  Please lend me “Fog”.")
print("  I bring back “Fog”.")
print("  My name is Ida.  What is my name?")
print("An empty line ends the talk.")
while text := input("> "):
    print(bot.say(text))
print(f"{len(bot.talk)} messages,",
      f"{bot.coins:.6f} coins. Bye!")
`,mn=`# Yours: a new ending in KIND, or
# a new argument in main().
import argparse
import sys
from pathlib import Path

KIND = {".jpg": "photos",
        ".pdf": "papers",
        ".mp3": "music"}
LOG = Path("butler.log")


def target(p):
    end = p.suffix.lower()
    return KIND.get(end, "other")


def plan(top):
    return [(p, top / target(p) / p.name)
            for p in sorted(top.iterdir())
            if p.is_file()]


def free(new):
    # never on top of another file
    n, first = 1, new
    end = first.suffix
    while new.exists():
        n += 1
        new = first.with_name(
            f"{first.stem}_{n}{end}")
    return new


def move(old, new, dry):
    print(old, "->", new)
    if dry:
        return
    new.parent.mkdir(exist_ok=True)
    old.rename(new)


def note(log, moves):
    with open(log, "a",
              encoding="utf-8") as f:
        for old, new in moves:
            print(old, "->", new, file=f)


def main(words=None):
    p = argparse.ArgumentParser(
        prog="butler.py")
    p.add_argument("folder", type=Path,
                   help="what to tidy")
    p.add_argument("--dry-run",
                   action="store_true",
                   help="only say it")
    a = p.parse_args(words)
    if not a.folder.is_dir():
        print("No such folder:", a.folder,
              file=sys.stderr)
        return 1
    moves = []
    for old, new in plan(a.folder):
        new = free(new)
        move(old, new, a.dry_run)
        moves.append((old, new))
    if not a.dry_run:
        note(LOG, moves)
    return 0


# The Butler ends here. Below: Greta,
# her desktop, and a small terminal.
sys.stderr = sys.stdout  # one screen
DESK = ["CAT.JPG", "bill.pdf", "notes.txt",
        "tango.mp3", "final_final.pdf"]
MESS = Path("mess")


def greta():
    MESS.mkdir(exist_ok=True)
    for name in DESK:
        (MESS / name).write_text(name)
    print("Greta has saved", len(DESK),
          "files on her desktop, mess.")


def look():
    for p in sorted(MESS.rglob("*")):
        if p.is_file():
            print(" ", p)


greta()
print("Try: mess --dry-run, mess, --help,\\n"
      "look, log. Enter = go home.")
while line := input("\\nbutler.py "):
    if line == "look":
        look()
    elif line == "log":
        print(LOG.read_text("utf-8")
              if LOG.exists() else "Empty.")
    else:
        try:
            code = main(line.split())
        except SystemExit as e:
            code = e.code
        print("exit code", code)
        if not plan(MESS):
            greta()
n = sum(p.is_file()
        for p in MESS.rglob("*"))
print(n, "files, and not one got lost.")
`,hn=`# Yours: Dustin stops at 17.
# Make him braver.
from random import shuffle

STOP = 17


class EmptyDeck(Exception):
    pass


class Card:
    def __init__(self, val, suit):
        self.val = val
        self.text = val + suit

    def __repr__(self):
        return self.text

    def points(self):
        if self.val == "A":
            return 11
        if self.val in "TJQK":
            return 10
        return int(self.val)


class Deck:
    def __init__(self):
        ranks = "A23456789TJQK"
        self.cards = [Card(r, s)
                      for s in "♠♥♦♣"
                      for r in ranks]
        shuffle(self.cards)

    def deal(self):
        if not self.cards:
            raise EmptyDeck
        return self.cards.pop()


class Hand:
    def __init__(self, cards):
        self.cards = list(cards)

    def __str__(self):
        cards = " ".join(
            c.text for c in self.cards)
        return f"{cards} = {self.worth()}"

    def worth(self):
        points = [c.points()
                  for c in self.cards]
        total = sum(points)
        aces = points.count(11)
        while total > 21 and aces:
            total -= 10
            aces -= 1
        return total


def play(deck):
    you = Hand([deck.deal(), deck.deal()])
    print("\\nYou:   ", you)
    while you.worth() < 21:
        if input("One more? (y/n) ") != "y":
            break
        you.cards.append(deck.deal())
        print("You:   ", you)
    if you.worth() > 21:
        return "Too much. Dustin wins."
    bot = Hand([deck.deal(), deck.deal()])
    while bot.worth() < STOP:
        bot.cards.append(deck.deal())
    print("Dustin:", bot)
    if bot.worth() > 21:
        return "Too much for him. You win!"
    if bot.worth() == you.worth():
        return "The same. Nobody wins."
    if bot.worth() > you.worth():
        return "Dustin wins."
    return "You win!"


deck = Deck()
try:
    print(play(deck))
    while input("Again? (y/n) ") == "y":
        print(play(deck))
except EmptyDeck:
    print("No cards left. What a night.")
`,gn=`# Yours: more WRONG dots make it harder.
# You can also draw your own digits:
# 5 dots wide, 7 high.
from random import Random

WRONG = 9
ROUNDS = 5

TOP = """
.###. ..#.. .###. ##### ...#.
#...# .##.. #...# ...#. ..##.
#..## ..#.. ....# ..#.. .#.#.
#.#.# ..#.. ...#. ...#. #..#.
##..# ..#.. ..#.. ....# #####
#...# ..#.. .#... #...# ...#.
.###. .###. ##### .###. ...#.
"""
LOW = """
##### ..##. ##### .###. .###.
#.... .#... ....# #...# #...#
####. #.... ...#. #...# #...#
....# ####. ..#.. .###. .####
....# #...# .#... #...# ....#
#...# #...# .#... #...# ...#.
.###. .###. .#... .###. .##..
"""


def cut(block, i):
    """The picture at place i."""
    rows = block.split()
    return "".join(rows[i::5])


DIGITS = ([cut(TOP, i) for i in range(5)] +
          [cut(LOW, i) for i in range(5)])


def show(picture):
    """The same picture for people."""
    big = picture.replace("#", "██")
    big = big.replace(".", "··")
    ks = range(0, 70, 10)
    rows = [big[k:k+10] for k in ks]
    return "\\n".join(rows)


def messy(picture, n, rng):
    """The picture with n wrong dots."""
    dots = list(picture)
    for i in rng.sample(range(35), n):
        black = dots[i] == "#"
        dots[i] = "." if black else "#"
    return "".join(dots)


def off(a, b):
    """How many dots are different?"""
    return sum(x != y for x, y in zip(a, b))


def read(picture):
    """The digit that looks most like it."""
    gaps = [off(picture, d) for d in DIGITS]
    return gaps.index(min(gaps))


rng = Random()
you = program = 0
print("Who reads better, you or me?")
print(WRONG, "of 35 dots are wrong.")
for n in range(1, ROUNDS + 1):
    digit = rng.randrange(10)
    clean = DIGITS[digit]
    picture = messy(clean, WRONG, rng)
    print(f"\\nPicture {n} of {ROUNDS}")
    print(show(picture))
    answer = input("Which digit? ").strip()
    guess = read(picture)
    you += answer == str(digit)
    program += guess == digit
    print(f"I say {guess}. It was {digit}.")

print(f"\\nYou {you}, program {program}")
`,wn=`# Yours: your own shopping, in
# TABLE or when it asks.
import csv
from datetime import date

FILE = "greta.csv"
TABLE = """\\
date,what,kind,eur
2026-05-02,Cake,food,4.35
2026-05-09,Bread,food,3.25
2026-05-11,Cat food,cats,12
2026-06-01,Apples,food,3.05
2026-06-03,Milk,food,two euro
"""


def cents(eur):
    return round(float(eur) * 100)


def show(c):
    euro, cent = divmod(c, 100)
    return f"{euro}.{cent:02}"


def add(totals, month, kind, c):
    key = (month, kind)
    old = totals.get(key, 0)
    totals[key] = old + c


def report(totals):
    lines = []
    for key in sorted(totals):
        m, kind = key
        euro = show(totals[key])
        lines.append(
            f"{m} {kind:8}{euro:>8}")
    return lines


def read(file):
    totals, bad = {}, []
    with open(file, encoding="utf8") as f:
        for row in csv.DictReader(f):
            try:
                c = cents(row["eur"])
            except ValueError:
                bad.append(row)
                continue
            m = row["date"][:7]
            add(totals, m, row["kind"], c)
    return totals, bad


with open(FILE, "w", encoding="utf8") as f:
    f.write(TABLE)
    book = csv.writer(f)
    print("Bought something? Enter = no.")
    while what := input("What? "):
        kind = input("  Kind? ")
        eur = input("  Euro? ")
        day = date.today().isoformat()
        row = [day, what, kind, eur]
        book.writerow(row)

totals, bad = read(FILE)
print()
print("\\n".join(report(totals)))
euro = show(sum(totals.values()))
print(f"{'all':16}{euro:>8}")
if bad:
    print("\\nFor a human:")
for row in bad:
    print(" ", row["what"], row["eur"])
`,yn=`# Yours: change the colours and the numbers.
# The garden looks different every time.
import turtle
from random import choice, randint

COLORS = ["tomato", "gold", "violet",
          "sky blue", "white", "orange"]

screen = turtle.Screen()
screen.bgcolor("midnight blue")
t = turtle.Turtle()
t.speed(0)


def jump(x, y):
    """Go there without a line."""
    t.penup()
    t.goto(x, y)
    t.setheading(0)
    t.pendown()


def star(x, y, size):
    jump(x, y)
    t.pensize(1)
    t.color("light yellow", "light yellow")
    t.begin_fill()
    for point in range(5):
        t.forward(size)
        t.right(144)
    t.end_fill()


def grass():
    jump(-210, -150)
    t.color("dark green", "sea green")
    t.begin_fill()
    for side in 420, 60, 420, 60:
        t.forward(side)
        t.right(90)
    t.end_fill()


def flower(x, height):
    jump(x, -170)
    t.pensize(4)
    t.color("light green")
    t.left(90)
    t.forward(height)
    t.pensize(2)
    t.color(choice(COLORS))
    size = randint(16, 26)
    for petal in range(randint(6, 10)):
        for side in range(4):
            t.forward(size)
            t.left(90)
        t.left(40)
    t.dot(12, "gold")


for n in range(14):
    x = randint(-200, 190)
    y = randint(60, 190)
    star(x, y, randint(5, 14))
grass()
for x in range(-180, 190, 45):
    flower(x, randint(50, 150))
t.hideturtle()
print("A new garden. Run it again!")
turtle.done()  # a window stays open
`,bn=`# Yours: more days in LAST, or
# kinder words than Higher.
import random

LAST = 30

random.seed(input("Name? "))
day = random.randint(1, LAST)
guess = 0
turns = 0
print("When was the duck lost?")
print(f"On a day from 1 to {LAST}.")
while guess != day:
    typed = input("Day? ")
    if not typed.isdigit():
        print("A number, please.")
        continue
    guess = int(typed)
    turns += 1
    if guess < day:
        print("Higher")
    elif guess > day:
        print("Lower")
print(f"Found it! It took you {turns}.")

print("\\nMy turn. Think of a day,")
input("then press Enter. ")
low, high = 1, LAST
mine = 0
answer = ""
while answer != "y" and low <= high:
    guess = (low + high) // 2
    mine += 1
    print(f"Is it {guess}? Or (h)igher,")
    answer = input("(l)ower? y/h/l: ")
    if answer == "h":
        low = guess + 1
    elif answer == "l":
        high = guess - 1

if low > high:
    print("Then there’s no day left. Hm.")
elif mine < turns:
    print(f"It took me {mine}. I win.")
elif mine == turns:
    print(f"It took me {mine}, too.")
else:
    print(f"It took me {mine}. You win!")
`,kn=`# Yours: your own habits in PAST.
# FILE = "habits.db" keeps them
# on a computer.
import sqlite3
from datetime import date, timedelta

DAY = timedelta(days=1)
FILE = ":memory:"
PAST = {"read": 11, "run": 3, "piano": 0}
HELP = "Try: done read, show, best run"


def streak(days, today):
    if today not in days:
        today -= DAY
    n = 0
    while today in days:
        n += 1
        today -= DAY
    return n


def best(days):
    top = 0
    for d in days:
        top = max(top, streak(days, d))
    return top


class SqliteStore:
    def __init__(self, file):
        self.db = sqlite3.connect(file)
        self.db.execute("""
            CREATE TABLE IF NOT EXISTS
            done(h, d,
                 PRIMARY KEY (h, d))""")

    def mark(self, habit, day):
        with self.db:
            self.db.execute("""
                INSERT OR IGNORE INTO done
                VALUES (?, ?)""",
                (habit, day.isoformat()))

    def days(self, habit):
        rows = self.db.execute("""
            SELECT d FROM done
            WHERE h = ?""", (habit,))
        return {date.fromisoformat(row[0])
                for row in rows}


def line(name, days, today):
    # the streak, then the last 14 days
    week = ""
    for ago in range(13, -1, -1):
        day = today - ago * DAY
        week += "#" if day in days else "·"
    n = streak(days, today)
    return f"{name:8}{n:3}  {week}"


def run(args, store, names, today):
    match args:
        case ["done", habit]:
            store.mark(habit, today)
            if habit not in names:
                names.append(habit)
            n = streak(store.days(habit),
                       today)
            return f"{habit}: {n}"
        case ["best", habit]:
            n = best(store.days(habit))
            return f"{habit}: {n} at best"
        case ["show"]:
            return "\\n".join(
                line(n, store.days(n),
                     today)
                for n in names)
    return HELP


store = SqliteStore(FILE)
today = date.today()
for habit, n in PAST.items():
    for ago in range(1, n + 1):
        day = today - ago * DAY
        store.mark(habit, day)

names = list(PAST)
args = ["show"]
print(HELP)
while args:
    print(run(args, store, names, today))
    args = input("$ habits ").split()
`,xn=`# Yours: your own shelf in BOOKS and
# friends in MEMBERS. On a computer,
# FILE = "library.db" lasts.
import sqlite3
from datetime import date, timedelta

MAKE = """
CREATE TABLE IF NOT EXISTS books(
  id INTEGER PRIMARY KEY,
  title TEXT NOT NULL UNIQUE
        COLLATE NOCASE);
CREATE TABLE IF NOT EXISTS members(
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
       COLLATE NOCASE);
CREATE TABLE IF NOT EXISTS loans(
  book_id REFERENCES books(id),
  member_id REFERENCES members(id),
  due TEXT NOT NULL,
  back TEXT);
"""
OPEN = """
SELECT b.title, m.name, l.due
FROM loans AS l
JOIN books AS b ON b.id = l.book_id
JOIN members AS m ON m.id = l.member_id
WHERE l.back IS NULL
"""


class Library:
    def __init__(self, path):
        self.db = sqlite3.connect(path)
        self.db.execute(
            "PRAGMA foreign_keys = ON")
        self.db.executescript(MAKE)

    def fill(self, books, members):
        books = [(name,) for name in books]
        people = [(who,) for who in members]
        with self.db as db:
            db.executemany("""
                INSERT INTO books(title)
                VALUES (?)""", books)
            db.executemany("""
                INSERT INTO members(name)
                VALUES (?)""", people)

    def loan(self, title):
        q = OPEN + "AND b.title = ?"
        return self.db.execute(
            q, (title,)).fetchone()

    def lend(self, title, name, due):
        if loan := self.loan(title):
            title, who, _ = loan
            return f"{title} is with {who}"
        q = """INSERT INTO loans
               SELECT b.id, m.id, ?, NULL
               FROM books AS b, members AS m
               WHERE b.title = ?
               AND m.name = ?"""
        with self.db:
            new = self.db.execute(
                q, (due, title, name))
        if new.rowcount == 0:
            return "No such book or member."
        return f"ok, until {due}"

    def give_back(self, title, day):
        q = """UPDATE loans SET back = ?
               WHERE back IS NULL
               AND book_id = (
                 SELECT id FROM books
                 WHERE title = ?)"""
        with self.db:
            old = self.db.execute(
                q, (day, title))
        if old.rowcount == 0:
            return "That one isn’t out."
        return "ok"

    def find(self, word):
        q = """SELECT title FROM books
               WHERE title LIKE ?
               ORDER BY title"""
        rows = self.db.execute(
            q, (f"%{word}%",))
        return [row[0] for row in rows]

    def late(self, day):
        q = OPEN + """AND l.due < ?
                      ORDER BY l.due"""
        return self.db.execute(
            q, (str(day),)).fetchall()


def shelf(lib, word):
    lines = []
    for title in lib.find(word):
        loan = lib.loan(title)
        who = loan[1] if loan else "shelf"
        lines.append(f"{title:12}{who}")
    return "\\n".join(lines) or "Not ours."


def overdue(lib, today):
    lines = []
    for title, who, due in lib.late(today):
        day = date.fromisoformat(due)
        n = (today - day).days
        lines.append(
            f"{title:12}{who:5}{n:6} days")
    return "\\n".join(lines) or "Nobody!"


def obey(lib, line, today):
    match line.split():
        case ["lend", *title, name]:
            due = today + timedelta(days=14)
            return lib.lend(" ".join(title),
                            name, str(due))
        case ["back", *title]:
            return lib.give_back(
                " ".join(title), str(today))
        case ["find", *words]:
            word = " ".join(words)
            return shelf(lib, word)
        case ["late"]:
            return overdue(lib, today)
    return HELP


FILE = ":memory:"
BOOKS = ["Fog", "Soup", "Ladders",
         "Knots", "Night Bees", "On Time"]
MEMBERS = ["Bo", "Ida", "Pia", "Otto"]
LATE = [("Soup", "Bo", 12),
        ("Ladders", "Pia", 3),
        ("On Time", "Otto", 14975)]
HELP = """\\
lend Fog Bo    back Fog
find fog       find = all books
late           Enter = go home"""

today = date.today()
lib = Library(FILE)
if not lib.find(""):
    lib.fill(BOOKS, MEMBERS)
    for title, name, days in LATE:
        due = today - timedelta(days=days)
        lib.lend(title, name, str(due))

print("Ilse is at lunch. Your desk.")
print("Members:", *MEMBERS)
print(HELP)
while line := input("> "):
    print(obey(lib, line, today))
n = len(lib.late(today))
print(f"Closed. Still late: {n}")
lib.db.close()
`,_n=`# Yours: draw your own pattern in
# PATTERNS. # is a burning lamp.
from collections import Counter
from random import random

WIDE, HIGH = 14, 10
PATTERNS = {
    "glider": """
.#.
..#
###""",
    "blinker": """
...
###""",
    "acorn": """
...........
....#......
......#....
...##..###.""",
}


def read(text):
    rows = text.split()
    return {(x, y)
            for y, row in enumerate(rows)
            for x, sign in enumerate(row)
            if sign == "#"}


def soup():
    return {(x, y)
            for x in range(WIDE)
            for y in range(HIGH)
            if random() < 0.3}


def step(cells):
    # the edges meet: right leads to left
    n = Counter((i % WIDE, j % HIGH)
                for x, y in cells
                for i in (x - 1, x, x + 1)
                for j in (y - 1, y, y + 1)
                if (i, j) != (x, y))
    return {p for p in n
            if n[p] == 3 or
            n[p] == 2 and p in cells}


def draw(cells):
    for y in range(HIGH):
        row = ["#"
               if (x, y) in cells else "."
               for x in range(WIDE)]
        print(" ".join(row))


print(*PATTERNS, "or Enter: surprise")
name = input("Which one? ")
if name in PATTERNS:
    cells = read(PATTERNS[name])
else:
    cells = soup()

for age in range(60):
    print("\\nRound", age)
    draw(cells)
    if input("Enter = on, q = stop "):
        break
    cells = step(cells)
print("Nobody told them to do that.")
`,En=`# Yours: a new row in TODAY,
# near the end.
from dataclasses import dataclass

FILE = "shelf.txt"


@dataclass
class Item:
    name: str
    place: str
    days: int = 0
    kind = "Item"
    keep = 30

    def late(self):
        limit = self.keep
        return self.days > limit

    def where(self):
        return self.place

    def row(self):
        return ";".join([
            self.kind,
            self.name,
            self.place,
            str(self.days),
        ])


class Food(Item):
    kind = "Food"
    keep = 2

    def where(self):
        spot = super().where()
        return spot + ", by smell"


class Animal(Item):
    kind = "Animal"

    def late(self):
        return False


KINDS = {
    "Item": Item,
    "Food": Food,
    "Animal": Animal,
}


def shelf_file(mode):
    return open(FILE, mode,
                encoding="utf-8")


def read_lines():
    try:
        with shelf_file("r") as f:
            return f.readlines()
    except FileNotFoundError:
        return []


def read_row(line):
    row = line.split(";")
    kind, name, place, days = row
    cls = KINDS[kind]
    days = int(days)
    return cls(name, place, days)


class Desk:
    def __init__(self):
        self.shelf = []
        self.odd = []

    def add(self, item):
        self.shelf.append(item)

    def find(self, word):
        hits = []
        for x in self.shelf:
            if word in x.name:
                hits.append(x)
        return hits

    def clear_out(self):
        old, stay = [], []
        for x in self.shelf:
            if x.late():
                old.append(x)
            else:
                stay.append(x)
        self.shelf = stay
        return old

    def save(self):
        text = ""
        for x in self.shelf:
            text += x.row() + "\\n"
        for line in self.odd:
            text += line + "\\n"
        with shelf_file("w") as f:
            f.write(text)

    def load(self):
        for line in read_lines():
            self.put(line.strip())

    def put(self, line):
        try:
            item = read_row(line)
            self.add(item)
        except ValueError:
            print("Tomo?", line)
            self.odd.append(line)
        except KeyError:
            print("What?", line)
            self.odd.append(line)


# Today's shelf. Add a row!
TODAY = """\\
Item;umbrella;bus 4;12
Food;cheese;train 9;3
Animal;duck;gate 2;400
Item;trombone;bus 7;29
"""


def main():
    with shelf_file("w") as f:
        f.write(TODAY)
    desk = Desk()
    desk.load()
    word = input("You lost a... ")
    found = desk.find(word)
    if not found:
        print("Not here. Yet.")
    for x in found:
        spot = x.where()
        print("Found:", spot)
    for x in desk.clear_out():
        print("Out:", x.name)
    desk.save()


if __name__ == "__main__":
    main()
`,Sn=`# Yours: draw your own garden.
# # is a hedge, S start, E end.
from collections import deque

ROWS = """
S.#...
..#.#.
#...#.
..#...
#...#E
""".split()


def find(sign):
    for r, row in enumerate(ROWS):
        if sign in row:
            return r, row.index(sign)


def doors(spot):
    r, c = spot
    near = [(r + 1, c), (r - 1, c),
            (r, c + 1), (r, c - 1)]
    return [p for p in near if p in free]


def flood(start):
    came = {start: None}
    dist = {start: 0}
    queue = deque([start])
    while queue:
        spot = queue.popleft()
        for n in doors(spot):
            if n not in came:
                came[n] = spot
                dist[n] = dist[spot] + 1
                queue.append(n)
    return came, dist


def way_back(came, spot):
    path = []
    while spot is not None:
        path.append(spot)
        spot = came[spot]
    return path[::-1]


def draw(signs):
    grid = [list(row) for row in ROWS]
    for (r, c), sign in signs.items():
        if grid[r][c] == ".":
            grid[r][c] = sign
    for row in grid:
        print(" ".join(row))


free = {(r, c)
        for r, row in enumerate(ROWS)
        for c, x in enumerate(row)
        if x != "#"}
start, end = find("S"), find("E")
came, dist = flood(start)
last = dist.get(end, max(dist.values()))

for step in range(last + 1):
    print(f"\\nWater, step {step}:")
    draw({p: str(d % 10)
          for p, d in dist.items()
          if d <= step})
    if input("Enter = on, q = skip "):
        break

if end in came:
    path = way_back(came, end)
    print(f"\\nGus walks {dist[end]} steps:")
    draw(dict.fromkeys(path, "o"))
else:
    print("\\nNo way. Tell Gus gently.")
`,Tn=`# Yours: other SIGNS, or one more
# test in TESTS.
import string
from secrets import choice

SIGNS = "!?-_"


def is_sign(c):
    return c in SIGNS


TESTS = {"digit": str.isdigit,
         "capital": str.isupper,
         "sign": is_sign}


def missing(pw):
    out = []
    for need, ok in TESTS.items():
        if not any(map(ok, pw)):
            out.append(need)
    return out


def make(size=16, *, signs=True):
    pool = string.ascii_letters
    pool += string.digits
    if signs:
        pool += SIGNS
    pw = ""
    for _ in range(size):
        pw += choice(pool)
    return pw


def strong(n):
    pw = make(n)
    while missing(pw):
        pw = make(n)
    return pw


def main():
    old = input("An old password: ")
    bad = missing(old)
    if bad:
        print("It is missing:", *bad)
    if len(old) < 12:
        print("And it is short:", len(old))
    size = input("How long? Enter = 16: ")
    size = int(size or 16)
    print("\\nThree new ones:")
    for _ in range(3):
        print(strong(max(size, 8)))


if __name__ == "__main__":
    main()
`,Nn=`# Yours: another angle in tree(), other
# colours, or a new picture in MENU.
from math import cos, radians, sin
from random import choice, randint, uniform
from PIL import Image, ImageDraw


class Pen:
    def __init__(self, size, x, y, up=90):
        self.im = Image.new(
            "RGB", (size, size), "white")
        self.draw = ImageDraw.Draw(self.im)
        self.x, self.y = x, y
        self.angle = up
        self.color, self.width = "black", 1

    def turn(self, d):
        self.angle += d

    def forward(self, n):
        a = radians(self.angle)
        x = self.x + n * cos(a)
        y = self.y - n * sin(a)
        self.draw.line(
            (self.x, self.y, x, y),
            self.color, self.width)
        self.x, self.y = x, y


def flower():
    pen = Pen(500, 250, 250)
    sides = randint(3, 8)
    times = choice([12, 18, 24, 36])
    colors = ["royalblue", "crimson",
              "seagreen", "darkorange"]
    for i in range(times):
        pen.color = colors[i % 4]
        for _ in range(sides):
            pen.forward(420 / sides)
            pen.turn(360 / sides)
        pen.turn(360 / times)
    print(times, "shapes,", sides, "sides")
    return pen.im


def branch(pen, length, spread):
    if length < 5:
        return
    old = pen.x, pen.y, pen.angle
    pen.width = max(1, round(length / 12))
    pen.color = "sienna"
    if length < 18:
        pen.color = choice(
            ["seagreen", "olivedrab"])
    pen.forward(length)
    end = pen.x, pen.y, pen.angle
    for d in spread, -spread:
        pen.turn(d + uniform(-6, 6))
        branch(pen, length * 0.77, spread)
        pen.x, pen.y, pen.angle = end
    pen.x, pen.y, pen.angle = old


def tree():
    pen = Pen(500, 250, 490)
    spread = randint(16, 34)
    branch(pen, 100, spread)
    print("a tree with", spread, "degrees")
    return pen.im


def edge(pen, n, depth):
    if depth == 0:
        pen.forward(n)
        return
    for d in 60, -120, 60, 0:
        edge(pen, n / 3, depth - 1)
        pen.turn(d)


def snow():
    pen = Pen(500, 60, 145, 0)
    pen.color = "steelblue"
    depth = randint(1, 5)
    for _ in range(3):
        edge(pen, 380, depth)
        pen.turn(-120)
    print(3 * 4 ** depth, "lines")
    return pen.im


MENU = {"flower": flower, "tree": tree,
        "snow": snow}
print("I can draw:", ", ".join(MENU))
while name := input("Draw: ").strip():
    if name in MENU:
        MENU[name]().show()
    else:
        print("I can’t draw that yet.")
print("Bye!")
`,In=`# Yours: put your own words into WORDS.
# They are sorted before the search.
from bisect import bisect_left
from functools import cache
from heapq import nsmallest

WORDS = """
apple bread butter carrot cheese cherry
chocolate coffee cucumber flour garlic
grape honey lemon lettuce melon milk
mushroom noodles olive onion orange peach
pepper pineapple potato rice salmon salt
strawberry sugar tea tomato yoghurt
""".split()
WORDS.sort()


def starts(text):
    """All words that begin with text."""
    out = []
    first = bisect_left(WORDS, text)
    for word in WORDS[first:]:
        if not word.startswith(text):
            break
        out.append(word)
    return out


@cache
def distance(a, b):
    """How many letters must change?"""
    if not a or not b:
        return len(a) + len(b)
    if a[0] == b[0]:
        return distance(a[1:], b[1:])
    return 1 + min(
        distance(a[1:], b),
        distance(a, b[1:]),
        distance(a[1:], b[1:]))


def similar(text, n=3):
    def far(w):
        return distance(text, w), w
    best = nsmallest(n, WORDS, key=far)
    most = 1 if len(text) < 4 else 2
    return [w for w in best
            if distance(text, w) <= most]


print(len(WORDS), "words. Try: ch, chese,")
print("tomatto. An empty line ends it.")
while text := input("Search: "):
    text = text.strip().lower()
    if hits := starts(text):
        print(" ", ", ".join(hits))
    elif near := similar(text):
        print("  Did you mean",
              " or ".join(near) + "?")
    else:
        print("  Nothing found.")
print(distance.cache_info().currsize,
      "small answers saved")
`,jn=`# Yours: a key for every weekday?
# Then send a friend a note.
import string

ABC = string.ascii_lowercase


def move(msg, key):
    secret = ""
    for c in msg:
        if c in ABC:
            n = ord(c) - 97 + key
            c = chr(n % 26 + 97)
        secret += c
    return secret


def crack(secret, word):
    for key in range(26):
        text = move(secret, -key)
        if word in text:
            print(f"key {key:2}: {text}")


print("1 encode   2 decode   3 crack")
job = input("Which? ")
msg = input("The note: ").lower()

if job == "3":
    print("A word that is in it?")
    crack(msg, input("Enter = show all: "))
else:
    key = int(input("The key, 1 to 25: "))
    if job == "2":
        key = -key
    print()
    print(move(msg, key))
`,On=`# Yours: type in the sudoku of
# your newspaper. A dot is empty.
from time import perf_counter

SMALL = """
....
3.4.
.3..
4..1
"""
BIG = """
53..7....
6..195...
.98....6.
8...6...3
4..8.3..1
7...2...6
.6....28.
...419..5
....8..79
"""


def read(text):
    text = text.replace(".", "0")
    return [[int(n) for n in row]
            for row in text.split()]


def ok(grid, r, c, n):
    size = 2 if len(grid) == 4 else 3
    t = r // size * size
    s = c // size * size
    col = [row[c] for row in grid]
    box = [x for row in grid[t:t + size]
           for x in row[s:s + size]]
    return n not in grid[r] + col + box


def empty(grid):
    for r, row in enumerate(grid):
        if 0 in row:
            return r, row.index(0)
    return None


def solve(grid):
    spot = empty(grid)
    if not spot:
        return True
    r, c = spot
    for n in range(1, len(grid) + 1):
        if ok(grid, r, c, n):
            grid[r][c] = n
            if solve(grid):
                return True
    grid[r][c] = 0
    return False


def show(grid):
    for row in grid:
        print(*[n or "." for n in row])


for puzzle in SMALL, BIG:
    grid = read(puzzle)
    show(grid)
    start = perf_counter()
    input("Enter when you give up. ")
    you = perf_counter()
    if solve(grid):
        show(grid)
    else:
        print("No way to solve it.")
    python = perf_counter() - you
    print(f"You:    {you - start:.3f} s")
    print(f"Python: {python:.3f} s\\n")
`,vn=`# Yours: a new order is a function
# with @command above it: def tea()?
from functools import wraps
from random import randint, random

menu = {}
clock = 0  # minutes since we opened
bill = []


def command(f):
    menu[f.__name__] = f
    return f


def timed(f):
    @wraps(f)
    def inner(*args):
        start = clock
        r = f(*args)
        print(f"({clock - start} min)")
        return r
    return inner


def cached(f):
    seen = {}

    @wraps(f)
    def inner(x):
        if x not in seen:
            seen[x] = f(x)
        return seen[x]
    return inner


def retry(times):
    def deco(f):
        @wraps(f)
        def inner(*args):
            for n in range(times):
                try:
                    return f(*args)
                except ValueError as e:
                    print("Wen:", e)
                    last = e
            raise last
        return inner
    return deco


@command
@timed
@cached
@retry(3)
def price(dish):
    # one coin a letter, but Wen decides
    global clock
    clock += randint(2, 9)
    if random() < 0.4:
        raise ValueError("Not now!")
    return len(dish)


@command
def take(dish):
    coins = price(dish)
    bill.append((dish, coins))
    return f"One {dish}: {coins} coins"


@command
def pay():
    total = sum(coins for _, coins in bill)
    plates = len(bill)
    bill.clear()
    return f"{plates} plates, {total} coins"


@command
def orders():
    return ", ".join(sorted(menu))


def run(line):
    if not line.strip():
        return ""
    name, *args = line.split()
    if name not in menu:
        return "No such order."
    return menu[name](*args)


print("The till is open. One word a dish.")
print("Try: price leek, take leek, pay")
print("Enter close to go home.")
while (line := input("> ")) != "close":
    try:
        print(run(line))
    except ValueError:
        print("Wen has gone out for air.")
    except TypeError:
        print("Too many words, or too few.")
print(f"Closed after {clock} minutes.")
`,Rn=`# Yours: put your words in WORDS.
# Five letters, or change SIZE.
from random import choice

SIZE, TRIES = 5, 6
WORDS = """
sheep shore geese storm coast towel
night train bread chair plant spoon
floor piano cloud lemon horse money
""".split()


def marks(guess, word):
    out = ["-"] * SIZE
    bag = list(word)
    for i in range(SIZE):
        if guess[i] == word[i]:
            out[i] = "G"
            bag.remove(guess[i])
    for i, g in enumerate(guess):
        if out[i] == "-" and g in bag:
            out[i] = "Y"
            bag.remove(g)
    return "".join(out)


def gone(guess, word):
    return [g for g in guess
            if g not in word]


assert marks("shore", "sheep") == "GG--Y"
assert marks("geese", "sheep") == "-YGY-"

word = choice(WORDS)
out = set()
turn = 1
print(f"I have a word with {SIZE} letters.")
print("G: right place. Y: elsewhere.")
while turn <= TRIES:
    guess = input(f"{turn}. ").lower()
    if len(guess) != SIZE:
        print(f"{SIZE} letters, please.")
        continue
    print("  ", marks(guess, word))
    if guess == word:
        print("Yes! That’s the word.")
        break
    out |= set(gone(guess, word))
    print("   not in it:", *sorted(out))
    turn += 1
else:
    print("It was", word.upper() + ".")
`,Ln=d.lazy(()=>an(()=>import("./Steps-l0k3vJPn.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12]))),An=Object.assign({"../py/projects/adventure.py":cn,"../py/projects/assistant.py":un,"../py/projects/butler.py":mn,"../py/projects/cards.py":hn,"../py/projects/digits.py":gn,"../py/projects/expenses.py":wn,"../py/projects/garden.py":yn,"../py/projects/guess.py":bn,"../py/projects/habits.py":kn,"../py/projects/library.py":xn,"../py/projects/life.py":_n,"../py/projects/lost.py":En,"../py/projects/maze.py":Sn,"../py/projects/passwords.py":Tn,"../py/projects/pictures.py":Nn,"../py/projects/search.py":In,"../py/projects/secret.py":jn,"../py/projects/sudoku.py":On,"../py/projects/till.py":vn,"../py/projects/words.py":Rn}),S=[["mine","My page",`name = "Tri"
print(f"Hi, {name}!")`],["shelf","The shelf",`shelf = ["hat", "glove", "duck"]
shelf.append("trombone")

for i, item in enumerate(shelf):
    print(i, item)

print("duck" in shelf)`],["count","Count words",`text = "the duck saw the other duck"

count = {}
for w in text.split():
    count[w] = count.get(w, 0) + 1

for w, n in count.items():
    print(w, "*" * n)`],["lift","The lift",`floor, goal = 5, 0

while floor > goal:
    floor -= 1
    print(" " * floor + "[]", floor)

print("Ground. You’re welcome.")`],["late","Too late?",`class Item:
    keep = 30
    def late(self, days):
        return days > self.keep

class Food(Item):
    keep = 2

print("umbrella", Item().late(3))
print("cheese", Food().late(3))`],["dice","Dice",`from collections import Counter
from random import randint

rolls = []
for _ in range(200):
    rolls.append(randint(1, 6))

for n, k in sorted(Counter(rolls).items()):
    print(n, "#" * (k // 2), k)`],["table","pandas",`import pandas as pd

df = pd.DataFrame({
    "hut": ["Hill", "Bay", "Hill"],
    "mm": [30, 5, 12]})

print(df)
print(df.groupby("hut")["mm"].sum())`],["chart","A chart",`import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(0, 10, 200)
plt.plot(x, np.sin(x), label="sin")
plt.plot(x, np.cos(x), label="cos")
plt.title("Two waves")
plt.legend()
plt.show()`],["excel","Excel",`from openpyxl import Workbook
from openpyxl.styles import Font

wb = Workbook()
ws = wb.active
ws.append(["what", "price"])
for row in (("ink", 12), ("desk", 90)):
    ws.append(row)
ws.append(["Total", "=SUM(B2:B3)"])

for cell in ws[1]:
    cell.font = Font(bold=True)

wb.save("shop.xlsx")`],["picture","A picture",`from PIL import Image, ImageDraw

im = Image.new("RGB", (600, 400), "skyblue")
d = ImageDraw.Draw(im)
d.rectangle((0, 300, 600, 400), "seagreen")
d.ellipse((440, 40, 540, 140), "gold")
d.rectangle((120, 200, 280, 320), "white")
d.polygon([(100, 200), (200, 110),
           (300, 200)], "firebrick")

im.show()`],["turtle","Turtle",`import turtle

t = turtle.Turtle()
t.pensize(3)

for color in "red", "orange", "green", "blue":
    t.color(color)
    for side in range(4):
        t.forward(80)
        t.left(90)
    t.left(90)

t.penup()
t.goto(0, -120)
t.write("Hello!", align="center",
        font=("Arial", 16))

# On a computer, this keeps
# the window open:
turtle.done()`],["beat","Music",`from trinity import drums

# x is a hit, and . is a pause.
# Short rhythms repeat.
drums({
    "Kick": "x...x...x...x...",
    "Snare": "....x.......x...",
    "Hat": "x.",
    "D4": "x.....x...x.....",
    "F#4": "..x.....x.......",
    "A4": "....x.......x.x.",
}, tempo=104)`],["tests","pytest",`import pytest

def price(age: int) -> int:
    return 0 if age < 6 else 4

@pytest.mark.parametrize("age, want", [
    (5, 0), (6, 4), (40, 4)])
def test_price(age, want):
    assert price(age) == want

# Press "Run tests" below.`],["api","FastAPI",`from fastapi import FastAPI, HTTPException
from fastapi.testclient import TestClient

app = FastAPI()
books = {1: "Fog", 2: "Soup"}

@app.get("/books/{n}")
def one(n: int):
    if n not in books:
        raise HTTPException(404, "no such book")
    return {"title": books[n]}

client = TestClient(app)
print(client.get("/books/1").json())
print(client.get("/books/9"))`]].map(([t,o,r])=>({id:t,title:o,src:r})),j=J.map(({id:t,title:o,about:r})=>({id:t,title:o,about:r,src:(An[`../py/projects/${t}.py`]??"").trimEnd()})),z=Object.fromEntries([...J.map(t=>[t.id,t.icon]),...q.flatMap(t=>V(t).map(o=>[o.id,o.icon]))]),$=()=>q.flatMap(V).flatMap(({id:t,title:o})=>{const r=on(t+"#*");return r?[{id:t,title:o,about:"You wrote this program yourself. Change anything you like.",src:r}]:[]});let O=[...S,...$(),...j];const y=t=>/^my\d+$/.test(t),u=t=>y(t)?{id:t,title:`Page ${t.slice(2)}`,src:""}:O.find(o=>o.id===t),K=(t,o)=>{var r;return t.id==="mine"||y(t.id)?((r=(o??t.src).match(/^#+ *(\S.{0,22})/))==null?void 0:r[1].trim())??t.title:t.title},v="trinity.playground",Dn=["print()","for","in","range()","if","def","return","len()","while","class"],Pn=()=>{try{const t=JSON.parse(localStorage.getItem(v)??"");if(t&&t.text&&typeof t.text=="object")return u(t.at)?t:{...t,at:"mine"}}catch{}return{at:"mine",text:{}}},E=(t,o)=>({...t,at:o,was:{...t.was,[u(o).about?"big":"small"]:o}}),Cn=t=>{const o={...t.text},r={...t.met};for(const[f,i]of Object.entries(I().code??{})){const a=f.slice(3);!f.startsWith("pg:")||i.at<=(r[a]??0)||(i.s?o[a]=i.s:delete o[a],r[a]=i.at)}return{...t,text:o,met:r,at:y(t.at)&&!(t.at in o)?"mine":t.at}},U=t=>{var f,i,a;const o=I().code??{},r={};for(const p of new Set([...Object.keys(t.text),...Object.keys(t.met??{})]))u(p)&&(t.text[p]??"")!==(((f=o["pg:"+p])==null?void 0:f.s)??"")&&(sn("pg:"+p,t.text[p]??""),r[p]=((a=(i=I().code)==null?void 0:i["pg:"+p])==null?void 0:a.at)??0);return Object.keys(r).length?r:null};function zn({onExit:t,open:o}){const[r,f]=d.useState(()=>{O=[...S,...$(),...j];const n=Cn(Pn());return o&&u(o)?E(n,o):n}),i=ln(),{said:a,bad:p,running:b}=i,g=u(r.at),c=!!g.about,l=r.text[r.at]??g.src,R=d.useRef(null),L=d.useRef(null);d.useEffect(()=>{dn(),o&&u(o)&&i.start({src:l,timeoutMs:1e4})},[]),d.useEffect(()=>{try{localStorage.setItem(v,JSON.stringify(r))}catch{}},[r]),d.useLayoutEffect(()=>{const n=L.current,s=n==null?void 0:n.querySelector(".on");n&&s&&(n.scrollLeft=s.offsetLeft-(n.clientWidth-s.offsetWidth)/2)},[r.at]);const A=d.useRef(r);A.current=r,d.useEffect(()=>{const n=setTimeout(()=>{const s=U(r);s&&f(m=>({...m,met:{...m.met,...s}}))},4e3);return()=>clearTimeout(n)},[r]),d.useEffect(()=>()=>{const n=A.current,s=U(n);if(s)try{localStorage.setItem(v,JSON.stringify({...n,met:{...n.met,...s}}))}catch{}},[]);const k=()=>i.show(null),X=n=>{i.stop(!0),f(s=>({...s,text:{...s.text,[s.at]:n}}))},[D,P]=d.useState("");d.useEffect(()=>P(""),[r.at,l]);const[T,C]=d.useState(!1);d.useEffect(()=>{if(!T)return;const n=setTimeout(()=>C(!1),1600);return()=>clearTimeout(n)},[T]);const x=K(g,l).toLowerCase().replace(/[^a-z0-9]+/g,"_").replace(/^_+|_+$/g,"")||"program",F=new RegExp(`^\\s*(?:import|from)\\s+(?:[\\w ,.]*,\\s*)?${x}\\b`,"m").test(l)||/^\d/.test(x)?"my_"+x:x,Z=()=>{h("pop");const n=document.createElement("a");n.href=URL.createObjectURL(new Blob([l.trimEnd()+`
`],{type:"text/x-python"})),n.download=F+".py",n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),5e3)},Y=e.jsxs("div",{className:"pg-out",children:[e.jsx("button",{type:"button",disabled:!l.trim(),onClick:()=>{var n;(n=navigator.clipboard)==null||n.writeText(l).then(()=>{h("tap"),C(!0)}).catch(()=>{})},children:T?"Copied":"Copy the code"}),e.jsxs("button",{type:"button",disabled:!l.trim(),onClick:Z,children:["Save ",F,".py"]})]}),Q=!c&&e.jsxs("div",{className:"pg-tools",children:[/^\s*def test_/m.test(l)&&e.jsx(_,{className:"ghost auto sm",disabled:b,onClick:()=>{i.start({src:l,after:["from trinity import run_tests","print(run_tests())"]})},children:"Run tests"}),/\)\s*->|\w\s*:\s*(int|str|float|bool|list|dict|set|tuple)\b[^:]*[,)=]/.test(l)&&e.jsx(_,{className:"ghost auto sm",disabled:b,onClick:()=>{i.start({src:l,after:["from trinity import check_types","print(check_types(strict=False))"]})},children:"Check types"})]}),w=Object.keys(r.text).filter(y).sort((n,s)=>+n.slice(2)-+s.slice(2)),nn=c?O.filter(n=>!!n.about):[S[0],...w.map(n=>u(n)),...S.slice(1)],en=()=>{h("pop"),k();const n=w.length?+w[w.length-1].slice(2)+1:2;f(s=>E({...s,text:{...s.text,["my"+n]:`# Page ${n}
`}},"my"+n))},tn=()=>{h("drop"),k(),f(n=>{const{[n.at]:s,...m}=n.text;return E({...n,text:m},"mine")})},N=n=>{n!==r.at&&(h("select"),k(),f(s=>E(s,n)))},B=()=>{var n;i.start({src:l,timeoutMs:c?1e4:5e3}),(n=R.current)==null||n.scrollIntoView({block:"nearest"})},M={value:l,onChange:X,keys:Dn,bad:p,running:b,onRun:B,onSteps:()=>void i.steps({src:l}),onStop:i.asking?i.stop:void 0,placeholder:"Anything goes",onFocus:()=>void pn().catch(()=>{})},W=y(r.at)?e.jsx(_,{className:"ghost auto sm",onClick:()=>D===r.at?tn():P(r.at),children:D===r.at?"Tap again to delete it":"Delete this page"}):r.at!=="mine"&&l!==g.src&&e.jsx(_,{className:"ghost auto sm",onClick:()=>{k(),f(n=>{const{[n.at]:s,...m}=n.text;return{...n,text:m}})},children:"Start this one over"});return e.jsxs("div",{className:"view enter-up pg"+(c?" big":""),"data-topic":"blue",children:[e.jsxs("div",{className:"lbar",children:[e.jsx("button",{className:"x",onClick:t,"aria-label":"Close",children:e.jsx("svg",{viewBox:"0 0 24 24",children:e.jsx("path",{d:"M6 6l12 12M18 6 6 18",stroke:"#000",strokeWidth:"2.4",strokeLinecap:"round"})})}),e.jsxs("div",{className:"pg-sides",role:"tablist","aria-label":"Python playground",children:[e.jsx("button",{type:"button",role:"tab","aria-selected":!c,onClick:()=>{var n;return c&&N(((n=r.was)==null?void 0:n.small)??"mine")},children:"Playground"}),e.jsx("button",{type:"button",role:"tab","aria-selected":c,onClick:()=>{var n;return!c&&N(((n=r.was)==null?void 0:n.big)??j[0].id)},children:"Projects"})]})]}),i.film&&e.jsx(d.Suspense,{fallback:null,children:e.jsx(Ln,{film:i.film,onClose:i.closeFilm})}),e.jsx("div",{className:"stage",children:e.jsxs("div",{className:"pg-in",children:[e.jsx("div",{className:"pg-pages",ref:L,role:"tablist","aria-label":c?"Projects":"Small programs",children:nn.map((n,s)=>e.jsxs(d.Fragment,{children:[e.jsxs("button",{type:"button",role:"tab","aria-selected":n.id===r.at,className:n.id===r.at?"on":"",onClick:()=>N(n.id),children:[z[n.id]&&e.jsx(rn,{name:z[n.id],size:26}),K(n,r.text[n.id])]},n.id),!c&&s===w.length&&e.jsxs("button",{type:"button",className:"add","aria-label":"New page",onClick:en,children:[e.jsx("svg",{viewBox:"0 0 20 20",width:"18",height:"18","aria-hidden":"true",children:e.jsx("path",{d:"M10 4v12M4 10h12",fill:"none",stroke:"currentColor",strokeWidth:"2.400",strokeLinecap:"round"})}),"New page"]})]},n.id))}),c?e.jsxs(e.Fragment,{children:[e.jsx("p",{className:"pg-about",children:g.about}),e.jsxs("div",{className:"pg-two",children:[e.jsxs("div",{className:"cw pyt pg-term",ref:R,children:[e.jsx(Fn,{running:b,asking:i.asking,again:!!a,onRun:B,onStop:()=>{h("drop"),i.stop()}}),a&&e.jsx(G,{s:a,onLine:i.type})]}),e.jsxs("div",{className:"pg-code",children:[e.jsx(H,{...M},r.at),Y,W]})]})]}):e.jsxs(e.Fragment,{children:[e.jsx(H,{...M,minLines:12,children:a&&e.jsx(G,{s:a,onLine:i.type})},r.at),Q,Y,W]})]})})]})}function Fn({running:t,asking:o,again:r,onRun:f,onStop:i}){const a=fn(),p=a.at==="getting"&&a.pct<100;return e.jsxs("div",{className:"cw-foot",children:[p?e.jsxs("span",{className:"cw-get",role:"status",children:[e.jsxs("span",{children:[e.jsxs("em",{children:["Getting ",a.what??"Python"," ",e.jsxs("u",{children:["(once, about ",a.mb??6," MB)"]})]}),e.jsxs("b",{children:[a.pct,"%"]})]}),e.jsx("i",{style:{scale:`${a.pct/100} 1`}})]}):e.jsx("span",{className:"cw-tip live",children:t?a.at==="ready"?"Running…":a.what?`Starting ${a.what}…`:"Waking Python…":o?"It waits for your answer":r?"Finished":"Ready when you are"}),o?e.jsxs("button",{type:"button",className:"cw-run stop",onClick:i,children:[e.jsx("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:e.jsx("rect",{x:"4.5",y:"4.5",width:"11",height:"11",rx:"2.2",fill:"currentColor"})}),"Stop"]}):e.jsxs("button",{type:"button",className:"cw-run",onClick:f,disabled:t,children:[e.jsx("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:e.jsx("path",{d:"M6 4.2v11.6a1 1 0 0 0 1.5.86l9.4-5.8a1 1 0 0 0 0-1.72L7.5 3.34A1 1 0 0 0 6 4.2Z",fill:"currentColor"})}),r?"Run again":"Run"]})]})}export{zn as Playground};
