import{r as d,j as n,n as D,I as Y,p as S}from"./index-B1vrO8jr.js";import{u as F,w as P,C as T,E as N,P as v,a as C,l as B}from"./meta-2qQ8qg0v.js";import"./highlight-D2GFs14N.js";import"./Rich-BslW5hrx.js";import"./Gloss-CrNkaGzt.js";import"./glossary-Ci0_UTdK.js";const M=`# Yours: new rooms, things, doors.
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
`,G=`# Yours: a new ending in KIND, or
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
`,W=`# Yours: Dustin stops at 17.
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
`,H=`# Yours: your own shopping, in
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
`,q=`# Yours: more days in LAST, or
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
`,K=`# Yours: your own habits in PAST.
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
`,z=`# Yours: your own shelf in BOOKS and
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
`,U=`# Yours: draw your own pattern in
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
`,V=`# Yours: a new row in TODAY,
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
`,J=`# Yours: draw your own garden.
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
`,X=`# Yours: other SIGNS, or one more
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
`,Z=`# Yours: a key for every weekday?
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
`,Q=`# Yours: type in the sudoku of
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
`,$=`# Yours: a new order is a function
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
`,nn=`# Yours: put your words in WORDS.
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
`,en=Object.assign({"../py/projects/adventure.py":M,"../py/projects/butler.py":G,"../py/projects/cards.py":W,"../py/projects/expenses.py":H,"../py/projects/guess.py":q,"../py/projects/habits.py":K,"../py/projects/library.py":z,"../py/projects/life.py":U,"../py/projects/lost.py":V,"../py/projects/maze.py":J,"../py/projects/passwords.py":X,"../py/projects/secret.py":Z,"../py/projects/sudoku.py":Q,"../py/projects/till.py":$,"../py/projects/words.py":nn}),A=[["mine","My page",`name = "Tri"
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
    print(n, "#" * (k // 2), k)`]].map(([t,o,r])=>({id:t,title:o,src:r})),w=v.map(({id:t,title:o,about:r})=>({id:t,title:o,about:r,src:(en[`../py/projects/${t}.py`]??"").trimEnd()})),I=Object.fromEntries(v.map(t=>[t.id,t.icon])),tn=[...A,...w],p=t=>tn.find(o=>o.id===t),L="trinity.playground",rn=["print()","for","in","range()","if","def","return","len()","while","class"],on=()=>{try{const t=JSON.parse(localStorage.getItem(L)??"");if(t&&t.text&&typeof t.text=="object")return p(t.at)?t:{...t,at:"mine"}}catch{}return{at:"mine",text:{}}},j=(t,o)=>({...t,at:o,was:{...t.was,[p(o).about?"big":"small"]:o}});function cn({onExit:t,open:o}){const[r,f]=d.useState(()=>{const e=on();return o&&p(o)?j(e,o):e}),i=F(),{said:s,bad:m,running:y}=i,u=p(r.at),l=!!u.about,c=r.text[r.at]??u.src,g=d.useRef(null),b=d.useRef(null);d.useEffect(()=>{P(),o&&p(o)&&i.start({src:c,timeoutMs:1e4})},[]),d.useEffect(()=>{try{localStorage.setItem(L,JSON.stringify(r))}catch{}},[r]),d.useLayoutEffect(()=>{const e=b.current,a=e==null?void 0:e.querySelector(".on");e&&a&&(e.scrollLeft=a.offsetLeft-(e.clientWidth-a.offsetWidth)/2)},[r.at]);const k=()=>i.show(null),R=e=>{i.stop(!0),f(a=>({...a,text:{...a.text,[a.at]:e}}))},h=e=>{e!==r.at&&(S("select"),k(),f(a=>j(a,e)))},E=()=>{var e;i.start({src:c,timeoutMs:l?1e4:5e3}),(e=g.current)==null||e.scrollIntoView({block:"nearest"})},_={value:c,onChange:R,keys:rn,bad:m,running:y,onRun:E,onStop:i.asking?i.stop:void 0,placeholder:"Anything goes",onFocus:()=>void B().catch(()=>{})},x=r.at!=="mine"&&c!==u.src&&n.jsx(D,{className:"ghost auto sm",onClick:()=>{k(),f(e=>{const{[e.at]:a,...O}=e.text;return{...e,text:O}})},children:"Start this one over"});return n.jsxs("div",{className:"view enter-up pg"+(l?" big":""),"data-topic":"blue",children:[n.jsxs("div",{className:"lbar",children:[n.jsx("button",{className:"x",onClick:t,"aria-label":"Close",children:n.jsx("svg",{viewBox:"0 0 24 24",children:n.jsx("path",{d:"M6 6l12 12M18 6 6 18",stroke:"#000",strokeWidth:"2.4",strokeLinecap:"round"})})}),n.jsxs("div",{className:"pg-sides",role:"tablist","aria-label":"Python playground",children:[n.jsx("button",{type:"button",role:"tab","aria-selected":!l,onClick:()=>{var e;return l&&h(((e=r.was)==null?void 0:e.small)??"mine")},children:"Playground"}),n.jsx("button",{type:"button",role:"tab","aria-selected":l,onClick:()=>{var e;return!l&&h(((e=r.was)==null?void 0:e.big)??w[0].id)},children:"Projects"})]})]}),n.jsx("div",{className:"stage",children:n.jsxs("div",{className:"pg-in",children:[n.jsx("div",{className:"pg-pages",ref:b,role:"tablist","aria-label":l?"Projects":"Small programs",children:(l?w:A).map(e=>n.jsxs("button",{type:"button",role:"tab","aria-selected":e.id===r.at,className:e.id===r.at?"on":"",onClick:()=>h(e.id),children:[I[e.id]&&n.jsx(Y,{name:I[e.id],size:26}),e.title]},e.id))}),l?n.jsxs(n.Fragment,{children:[n.jsx("p",{className:"pg-about",children:u.about}),n.jsxs("div",{className:"pg-two",children:[n.jsxs("div",{className:"cw pyt pg-term",ref:g,children:[n.jsx(sn,{running:y,asking:i.asking,again:!!s,onRun:E,onStop:()=>{S("drop"),i.stop()}}),s&&n.jsx(T,{s,onLine:i.type})]}),n.jsxs("div",{className:"pg-code",children:[n.jsx(N,{..._},r.at),x]})]})]}):n.jsxs(n.Fragment,{children:[n.jsx(N,{..._,minLines:12,children:s&&n.jsx(T,{s,onLine:i.type})},r.at),x]})]})})]})}function sn({running:t,asking:o,again:r,onRun:f,onStop:i}){const s=C(),m=s.at==="getting"&&s.pct<100;return n.jsxs("div",{className:"cw-foot",children:[m?n.jsxs("span",{className:"cw-get",role:"status",children:[n.jsxs("span",{children:[n.jsxs("em",{children:["Getting Python ",n.jsx("u",{children:"(once, about 6 MB)"})]}),n.jsxs("b",{children:[s.pct,"%"]})]}),n.jsx("i",{style:{scale:`${s.pct/100} 1`}})]}):n.jsx("span",{className:"cw-tip live",children:t?s.at==="ready"?"Running…":"Waking Python…":o?"It waits for your answer":r?"Finished":"Ready when you are"}),o?n.jsxs("button",{type:"button",className:"cw-run stop",onClick:i,children:[n.jsx("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:n.jsx("rect",{x:"4.5",y:"4.5",width:"11",height:"11",rx:"2.2",fill:"currentColor"})}),"Stop"]}):n.jsxs("button",{type:"button",className:"cw-run",onClick:f,disabled:t,children:[n.jsx("svg",{viewBox:"0 0 20 20","aria-hidden":"true",children:n.jsx("path",{d:"M6 4.2v11.6a1 1 0 0 0 1.5.86l9.4-5.8a1 1 0 0 0 0-1.72L7.5 3.34A1 1 0 0 0 6 4.2Z",fill:"currentColor"})}),r?"Run again":"Run"]})]})}export{cn as Playground};
