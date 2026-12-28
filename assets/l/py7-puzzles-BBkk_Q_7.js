import{H as t,I as n}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const r=t("py7-puzzles","P7.0",[n("What Happened at Night","scroll",1,`EXAMPLE = """08:00 INFO mail
08:05 ERROR shop
08:30 ERROR shop
08:31 ERROR mail"""
TEXT = """08:11 INFO shop
08:34 INFO shop
08:45 ERROR shop
08:52 ERROR shop
09:08 INFO print
09:10 INFO mail
09:33 INFO shop
09:56 WARN login
10:01 INFO login
10:24 WARN login
10:25 WARN print
10:34 INFO print
10:41 WARN mail
10:48 INFO shop
10:51 ERROR login
11:14 INFO login
11:19 INFO print
11:42 WARN print
11:51 INFO login
11:53 ERROR print
12:09 INFO login
12:14 WARN shop
12:23 WARN print
12:26 WARN login
12:49 WARN login
12:56 ERROR mail
12:59 ERROR shop
13:10 ERROR login
13:15 ERROR login
13:16 INFO mail
13:25 INFO login
13:28 INFO login
13:37 ERROR print
13:48 ERROR shop"""`,["This is a log: time, level, part of the program. Write `part1(text)`: which part has the most lines with `ERROR`? For `EXAMPLE`, it is `'shop'`.",`from collections import Counter

def part1(text):
    bad = Counter()
    for line in text.splitlines():
        time, level, part = line.split()
        if level == "ERROR":
            bad[part] += 1
    return bad.most_common(1)[0][0]`,"`Counter` counts, and `most_common(1)` gives a list with one pair: the name and the number.","Which class from `collections` counts things for you?",{"part1(EXAMPLE)":"'shop'","part1(TEXT)":"'shop'"}],["If a log is quiet for a long time, the program was maybe down. Write `part2(text)`: how many **minutes** is the longest time between two lines that follow each other? For `EXAMPLE`, it is `25`.",`from itertools import pairwise

def part2(text):
    times = []
    for line in text.splitlines():
        h, m = line[:5].split(":")
        times.append(int(h) * 60 + int(m))
    return max(b - a for a, b in pairwise(times))`,"Turn every time into minutes after midnight. Then you can simply subtract.","`08:30` is 8 × 60 + 30 minutes. Then compare each line with the next one.",{"part2(EXAMPLE)":"25","part2(TEXT)":"23"}]),n("10,000 Days Old","calendar",2,`EXAMPLE = """Ana,1999-03-01
Bo,2001-12-24
Cem,1998-07-15"""
TEXT = """Ana,2006-11-14
Bo,2002-10-29
Cem,2002-06-03
Dora,2000-11-07
Eli,1996-08-05
Finn,2007-04-14
Greta,1999-04-26
Hugo,2002-05-19
Ida,2003-07-29
Jon,1995-11-12
Kim,2007-03-20
Lou,2000-05-25"""`,["Each line has a name and a date of birth. Today is 28 December 2026. Write `part1(text)`: who has the **next birthday** after today? For `EXAMPLE`, it is `'Ana'`.",`from datetime import date

def read(text):
    rows = [line.split(",")
            for line in text.splitlines()]
    return [(n, date.fromisoformat(d)) for n, d in rows]

def part1(text):
    today = (12, 28)
    def rank(p):
        day = p[1].month, p[1].day
        return day <= today, day
    return min(read(text), key=rank)[0]`,"`(day <= today, day)`: birthdays that come later this year have `False` and win. All others wait until next year. Tuples are compared from left to right.","The year of birth doesn’t matter. First look for birthdays that are still to come this year, then for the earliest one next year.",{"part1(EXAMPLE)":"'Ana'","part1(TEXT)":"'Kim'"}],["Everybody celebrates the day on which they are exactly **10,000 days** old. Write `part2(text)`: who is the **first** one to reach this day after today? Return the name and the date as a tuple: `(\"Kim\", \"2027-01-31\")`. For `EXAMPLE`, it is `('Bo', '2029-05-11')`.",`from datetime import timedelta

def part2(text):
    today = date(2026, 12, 28)
    days = [(born + timedelta(days=10_000), n)
            for n, born in read(text)]
    day, name = min(d for d in days if d[0] > today)
    return name, str(day)`,"A `timedelta` knows all long and short months and all leap years. You never need to calculate them yourself.","A date plus a `timedelta` is a new date. Then keep only those after today, and take the smallest.",{"part2(EXAMPLE)":"('Bo', '2029-05-11')","part2(TEXT)":"('Lou', '2027-10-11')"}]),n("Who Works Most?","clipboard",2,`EXAMPLE = """Mon 08:30-12:00 Ana
Mon 11:00-15:15 Bo
Tue 09:00-10:00 Ana"""
TEXT = """Mon 13:30-18:00 Dora
Mon 10:15-14:30 Bo
Mon 13:45-16:45 Ana
Tue 09:45-12:15 Bo
Tue 14:00-16:00 Dora
Tue 13:30-17:45 Ana
Wed 10:30-15:45 Cem
Wed 14:00-19:15 Ana
Wed 13:15-17:45 Bo
Thu 09:00-14:30 Ana
Thu 12:30-14:30 Bo
Thu 11:00-15:00 Dora
Fri 07:00-12:30 Ana
Fri 11:15-14:30 Dora
Fri 10:00-13:15 Bo"""`,["Each line is one shift: day, start, end, name. Write `part1(text)`: who works the longest time in the week, and how many minutes? Return a tuple. For `EXAMPLE`, it is `('Ana', 270)`.",`import re
from collections import Counter

def shifts(text):
    pat = r"(\\w+) (\\d+):(\\d+)-(\\d+):(\\d+) (\\w+)"
    for day, a, b, c, d, who in re.findall(pat, text):
        yield (day, int(a) * 60 + int(b),
               int(c) * 60 + int(d), who)

def part1(text):
    total = Counter()
    for day, start, end, who in shifts(text):
        total[who] += end - start
    return total.most_common(1)[0]`,"One pattern takes the whole line apart. After that, everything is a calculation with minutes.","Turn every time into minutes. A regular expression with groups, or several calls of `split`, take the line apart.",{"part1(EXAMPLE)":"('Ana', 270)","part1(TEXT)":"('Ana', 1410)"}],["Write `part2(text)`: for how many **minutes** in the week do at least two people work at the same time? A shift from 08:30 to 12:00 contains the minute 11:59, but not 12:00. For `EXAMPLE`, it is `60`: Monday from 11:00 to 12:00.",`def part2(text):
    there = Counter()
    for day, start, end, who in shifts(text):
        for minute in range(start, end):
            there[day, minute] += 1
    return sum(n >= 2 for n in there.values())`,"Here the simple way is the best one: count every minute. A week has only 10,080 of them. The key of the dict is a tuple of day and minute.","Count for every minute of every day how many people are there.",{"part2(EXAMPLE)":"60","part2(TEXT)":"990"}]),n("The Big Recipe","scales",2,`EXAMPLE = """250 g flour
1.5 kg sugar
2 x 30 g butter
100 g flour"""
TEXT = """0.25 kg flour
6 x 90 g flour
3 x 70 g butter
0.25 kg butter
4 x 110 g oats
290 g sugar
190 g nuts
140 g sugar
3 x 50 g sugar
0.25 kg flour
3 x 100 g sugar
3 kg oats
2 kg butter
2 x 90 g rice
220 g nuts
6 x 70 g sugar"""`,["Many people have written this list. There are three forms: `250 g`, `1.5 kg` and `2 x 30 g`. Write `part1(text)`: how many **grams** are that in total, as a whole number? For `EXAMPLE`, it is `1910`.",`import re

def rows(text):
    pat = r"(?:(\\d+) x )?([\\d.]+) (k?g) (\\w+)"
    for n, much, unit, what in re.findall(pat, text):
        g = float(much) * (1000 if unit == "kg" else 1)
        yield round(g * int(n or 1)), what

def part1(text):
    return sum(g for g, what in rows(text))`,"`(?:…)?` is a part that may be missing. Then the group is an empty text, and `n or 1` makes a 1 out of it.","Three cases: is there an `x`? Is the unit `kg`? You can use a regular expression or `split`.",{"part1(EXAMPLE)":"1910","part1(TEXT)":"8830"}],["Write `part2(text)`: add up each food. Return a dict with food → grams, sorted from the **largest** amount to the smallest. If two are equal, sort them by name. For `EXAMPLE`, it is `{'sugar': 1500, 'flour': 350, 'butter': 60}`.",`from collections import Counter

def part2(text):
    total = Counter()
    for g, what in rows(text):
        total[what] += g
    return dict(sorted(total.items(),
                       key=lambda p: (-p[1], p[0])))`,"The minus sign turns the order around for the numbers, but not for the names. And a dict keeps the order in which you fill it.","A `Counter` adds things up. For `sorted`, use a key with two parts.",{"part2(EXAMPLE)":"{'sugar': 1500, 'flour': 350, 'butter': 60}","part2(TEXT)":"{'oats': 3440, 'butter': 2460, 'sugar': 1300, 'flour': 1040, 'nuts': 410, 'rice': 180}"}])]),i=JSON.parse(`{"11csgaxmf":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'250 g flour\\\\n1.5 kg sugar\\\\n2 x 30 g…'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'250 g flour\\\\n1.5 kg sugar\\\\n2 x 30 g…'"],["TEXT","'0.25 kg flour\\\\n6 x 90 g flour\\\\n3 x …'"]]}],"o":0},{"l":20,"o":0},{"l":22,"f":[{"n":"main","v":[["EXAMPLE","'250 g flour\\\\n1.5 kg sugar\\\\n2 x 30 g…'"],["TEXT","'0.25 kg flour\\\\n6 x 90 g flour\\\\n3 x …'"],["rows",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"rows"}}},{"l":28,"f":[{"n":"main","v":[["EXAMPLE","'250 g flour\\\\n1.5 kg sugar\\\\n2 x 30 g…'"],["TEXT","'0.25 kg flour\\\\n6 x 90 g flour\\\\n3 x …'"],["rows",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":31,"o":0},{"l":33,"f":[{"n":"main","v":[["EXAMPLE","'250 g flour\\\\n1.5 kg sugar\\\\n2 x 30 g…'"],["TEXT","'0.25 kg flour\\\\n6 x 90 g flour\\\\n3 x …'"],["rows",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"17gg17kgf":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'Ana,1999-03-01\\\\nBo,2001-12-24\\\\nCem,…'"]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["EXAMPLE","'Ana,1999-03-01\\\\nBo,2001-12-24\\\\nCem,…'"],["TEXT","'Ana,2006-11-14\\\\nBo,2002-10-29\\\\nCem,…'"]]}],"o":0},{"l":15,"o":0},{"l":17,"f":[{"n":"main","v":[["EXAMPLE","'Ana,1999-03-01\\\\nBo,2001-12-24\\\\nCem,…'"],["TEXT","'Ana,2006-11-14\\\\nBo,2002-10-29\\\\nCem,…'"],["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":22,"f":[{"n":"main","v":[["EXAMPLE","'Ana,1999-03-01\\\\nBo,2001-12-24\\\\nCem,…'"],["TEXT","'Ana,2006-11-14\\\\nBo,2002-10-29\\\\nCem,…'"],["read",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""},"17lothqvk":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'08:00 INFO mail\\\\n08:05 ERROR shop\\\\n…'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'08:00 INFO mail\\\\n08:05 ERROR shop\\\\n…'"],["TEXT","'08:11 INFO shop\\\\n08:34 INFO shop\\\\n0…'"]]}],"o":0},{"l":38,"o":0},{"l":40,"f":[{"n":"main","v":[["EXAMPLE","'08:00 INFO mail\\\\n08:05 ERROR shop\\\\n…'"],["TEXT","'08:11 INFO shop\\\\n08:34 INFO shop\\\\n0…'"],["part1",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"part1"}}},{"l":48,"o":0},{"l":50,"f":[{"n":"main","v":[["EXAMPLE","'08:00 INFO mail\\\\n08:05 ERROR shop\\\\n…'"],["TEXT","'08:11 INFO shop\\\\n08:34 INFO shop\\\\n0…'"],["part1",{"r":"1"}],["part2",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part2"}}}],"out":""},"18ch801rs":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'Mon 08:30-12:00 Ana\\\\nMon 11:00-15:1…'"]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["EXAMPLE","'Mon 08:30-12:00 Ana\\\\nMon 11:00-15:1…'"],["TEXT","'Mon 13:30-18:00 Dora\\\\nMon 10:15-14:…'"]]}],"o":0},{"l":18,"o":0},{"l":19,"o":0},{"l":21,"f":[{"n":"main","v":[["EXAMPLE","'Mon 08:30-12:00 Ana\\\\nMon 11:00-15:1…'"],["TEXT","'Mon 13:30-18:00 Dora\\\\nMon 10:15-14:…'"],["shifts",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"shifts"}}},{"l":27,"f":[{"n":"main","v":[["EXAMPLE","'Mon 08:30-12:00 Ana\\\\nMon 11:00-15:1…'"],["TEXT","'Mon 13:30-18:00 Dora\\\\nMon 10:15-14:…'"],["shifts",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":33,"f":[{"n":"main","v":[["EXAMPLE","'Mon 08:30-12:00 Ana\\\\nMon 11:00-15:1…'"],["TEXT","'Mon 13:30-18:00 Dora\\\\nMon 10:15-14:…'"],["shifts",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"1i1t5dsgb":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'250 g flour\\\\n1.5 kg sugar\\\\n2 x 30 g…'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'250 g flour\\\\n1.5 kg sugar\\\\n2 x 30 g…'"],["TEXT","'0.25 kg flour\\\\n6 x 90 g flour\\\\n3 x …'"]]}],"o":0},{"l":20,"o":0},{"l":22,"f":[{"n":"main","v":[["EXAMPLE","'250 g flour\\\\n1.5 kg sugar\\\\n2 x 30 g…'"],["TEXT","'0.25 kg flour\\\\n6 x 90 g flour\\\\n3 x …'"],["rows",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"rows"}}},{"l":28,"f":[{"n":"main","v":[["EXAMPLE","'250 g flour\\\\n1.5 kg sugar\\\\n2 x 30 g…'"],["TEXT","'0.25 kg flour\\\\n6 x 90 g flour\\\\n3 x …'"],["rows",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""},"7pk0iep8":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'08:00 INFO mail\\\\n08:05 ERROR shop\\\\n…'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["EXAMPLE","'08:00 INFO mail\\\\n08:05 ERROR shop\\\\n…'"],["TEXT","'08:11 INFO shop\\\\n08:34 INFO shop\\\\n0…'"]]}],"o":0},{"l":38,"o":0},{"l":40,"f":[{"n":"main","v":[["EXAMPLE","'08:00 INFO mail\\\\n08:05 ERROR shop\\\\n…'"],["TEXT","'08:11 INFO shop\\\\n08:34 INFO shop\\\\n0…'"],["part1",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"part1"}}}],"out":""},"byds16n9":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'Ana,1999-03-01\\\\nBo,2001-12-24\\\\nCem,…'"]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["EXAMPLE","'Ana,1999-03-01\\\\nBo,2001-12-24\\\\nCem,…'"],["TEXT","'Ana,2006-11-14\\\\nBo,2002-10-29\\\\nCem,…'"]]}],"o":0},{"l":15,"o":0},{"l":17,"f":[{"n":"main","v":[["EXAMPLE","'Ana,1999-03-01\\\\nBo,2001-12-24\\\\nCem,…'"],["TEXT","'Ana,2006-11-14\\\\nBo,2002-10-29\\\\nCem,…'"],["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":22,"f":[{"n":"main","v":[["EXAMPLE","'Ana,1999-03-01\\\\nBo,2001-12-24\\\\nCem,…'"],["TEXT","'Ana,2006-11-14\\\\nBo,2002-10-29\\\\nCem,…'"],["read",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}},{"l":29,"o":0},{"l":31,"f":[{"n":"main","v":[["EXAMPLE","'Ana,1999-03-01\\\\nBo,2001-12-24\\\\nCem,…'"],["TEXT","'Ana,2006-11-14\\\\nBo,2002-10-29\\\\nCem,…'"],["read",{"r":"1"}],["part1",{"r":"2"}],["part2",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"part2"}}}],"out":""},"uykrr3ly":{"steps":[{"l":0,"f":[{"n":"main","v":[["EXAMPLE","'Mon 08:30-12:00 Ana\\\\nMon 11:00-15:1…'"]]}],"o":0},{"l":3,"f":[{"n":"main","v":[["EXAMPLE","'Mon 08:30-12:00 Ana\\\\nMon 11:00-15:1…'"],["TEXT","'Mon 13:30-18:00 Dora\\\\nMon 10:15-14:…'"]]}],"o":0},{"l":18,"o":0},{"l":19,"o":0},{"l":21,"f":[{"n":"main","v":[["EXAMPLE","'Mon 08:30-12:00 Ana\\\\nMon 11:00-15:1…'"],["TEXT","'Mon 13:30-18:00 Dora\\\\nMon 10:15-14:…'"],["shifts",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"shifts"}}},{"l":27,"f":[{"n":"main","v":[["EXAMPLE","'Mon 08:30-12:00 Ana\\\\nMon 11:00-15:1…'"],["TEXT","'Mon 13:30-18:00 Dora\\\\nMon 10:15-14:…'"],["shifts",{"r":"1"}],["part1",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"part1"}}}],"out":""}}`);export{r as default,i as traces};
