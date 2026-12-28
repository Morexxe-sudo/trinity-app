import{J as n,K as e,M as t}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const i=n("py8-u3-code","Clean Code","P8.3",[e("Say What It Is","nametag",1,"This works, but 18 has no name. Write a constant `ADULT` above the function and use it in **both** places.",`ADULT = 18

def label(age):
    if age < ADULT:
        return f"{ADULT - age} years to go"
    return "adult"`,"Now the limit has a name, and you can change it in one place.","A constant is written in capitals, outside the function. The number 18 may appear only once.",{starter:`def label(age):
    if age < 18:
        return f"{18 - age} years to go"
    return "adult"`,tests:{"label(15)":"'3 years to go'","label(18)":"'adult'",ADULT:"18"},need:[{re:"ADULT\\s*=\\s*18",say:"Give the number a name: `ADULT = 18`."},{re:"18[\\s\\S]*18",not:!0,say:"The number 18 is still written in more than one place."}],keys:["ADULT","= 18","- age"]}),e("Out of the Nest","nested",1,"Three `if`s stand inside each other. Rewrite the function so that no `if` is inside another one. It must return the same values.",`def ship(weight, paid):
    if not paid:
        return "wait"
    if weight <= 0:
        return "wait"
    if weight > 30:
        return "truck"
    return "bike"`,"The special cases come first and return immediately. The normal case is the last line.","Turn each test around, handle that case first, and return.",{starter:`def ship(weight, paid):
    if paid:
        if weight > 0:
            if weight > 30:
                return "truck"
            else:
                return "bike"
    return "wait"`,tests:{"ship(5, True)":"'bike'","ship(31, True)":"'truck'","ship(30, True)":"'bike'","ship(5, False)":"'wait'","ship(0, True)":"'wait'"},need:[{re:"^\\s+(if|elif)[^\\n]*:\\s*\\n\\s+if",not:!0,say:"It works, but there is still an `if` inside another `if`."}],keys:["if","not","or","return","weight","paid","<= 0","> 30"]}),t("What Does That Mean?",1,"The program works, but nobody can read it. Give the function the name `parking_fee` and its argument the name `hours`, and use the constant `MAX_FEE` for the number 20.",`def f(x):
    return min(x * 3, 20)`,`MAX_FEE = 20

def parking_fee(hours):
    return min(hours * 3, MAX_FEE)`,"The result is the same, but now the code explains itself. This is called refactoring: better code, same behaviour.","Constants stand at the top, in capital letters.",{tests:{"parking_fee(2)":"6","parking_fee(hours=9)":"20",MAX_FEE:"20"},need:[{re:"MAX_FEE\\s*\\)",say:"Use `MAX_FEE` inside the function."}]}),e("Three Times the Same","zip",2,"The same two lines stand here three times. Write them once, with a dict of prices or a loop. An unknown size still gives `None`.",`PRICES = {"S": 4, "M": 6, "L": 9}

def price(size, n):
    if size not in PRICES:
        return None
    cost = PRICES[size] * n
    if n >= 10:
        cost -= 5
    return cost`,"What is different goes into the dict. What is the same is written once. A new size needs only one new entry.","What is different in the three blocks? Only the letter and a number. Put these into a dict.",{starter:`def price(size, n):
    if size == "S":
        cost = 4 * n
        return cost - 5 if n >= 10 else cost
    if size == "M":
        cost = 6 * n
        return cost - 5 if n >= 10 else cost
    if size == "L":
        cost = 9 * n
        return cost - 5 if n >= 10 else cost`,tests:{'price("S", 2)':"8",'price("M", 10)':"55",'price("L", 1)':"9",'price("XL", 1)':"None"},need:[{re:"10[\\s\\S]*10",not:!0,say:"The discount for 10 is still written several times."}],keys:["PRICES","{","}",'"S": 4','"M": 6','"L": 9',"if","not in",".get(","return",">= 10"]}),e("No More True or False","speaker",2,'Nobody can read `say("Hi", True)`. Write **two** functions instead, `shout(text)` and `whisper(text)`, and remove `say`. They give the same results as before.',`def shout(text):
    return text.upper() + "!"

def whisper(text):
    return f"({text.lower()})"`,'Now each function has one job, and the call says what happens: `shout("Hi")`.',"Each half of the `if` becomes a function of its own.",{starter:`def say(text, loud):
    if loud:
        return text.upper() + "!"
    else:
        return f"({text.lower()})"`,tests:{'shout("Hi")':"'HI!'",'whisper("Hi")':"'(hi)'"},need:[{re:"\\bloud\\b",not:!0,say:"There is still a parameter `loud`. Each function should do only one thing."}],keys:["def","shout(text):","whisper(text):","return",".upper()",".lower()"]}),e("One Job Each","scissors",2,"`report(text)` reads the numbers, finds the best one, and makes a text. Split it: write `read(text)`, which returns a list of numbers, and `best(nums)`, which returns the biggest or `None`. `report` uses both.",`def read(text):
    return [int(x) for x in text.split()]

def best(nums):
    return max(nums, default=None)

def report(text):
    top = best(read(text))
    if top is None:
        return "nothing yet"
    return f"best: {top}"`,"Now you can test `read` and `best` alone, and use them in other places. `report` only puts the parts together.","Take the first part out as `read`, and the loop as `best`. What is left in `report`?",{starter:`def report(text):
    nums = []
    for x in text.split():
        nums.append(int(x))
    top = None
    for n in nums:
        if top is None or n > top:
            top = n
    if top is None:
        return "nothing yet"
    return f"best: {top}"`,tests:{'read("4 9 2")':"[4, 9, 2]","best([4, 9, 2])":"9","best([])":"None",'report("4 9 2")':"'best: 9'",'report("")':"'nothing yet'"},need:[{re:"def report[\\s\\S]*\\b(read|best)\\s*\\(|\\b(read|best)\\s*\\([\\s\\S]*def report[\\s\\S]*\\bread\\s*\\(",say:"`report` should use the two new functions."}],keys:["def","read(text):","best(nums):","report(text):","return","int(","for","in",".split()","max(","default=None","if","is None"]}),t("One Function, Two Jobs",2,"The tests fail because `total` also changes the list of the caller. Repair it: the function should only calculate.",`def total(prices):
    prices.sort()
    prices.pop(0)
    return sum(prices)`,`def total(prices):
    return sum(prices) - min(prices)`,"The cheapest thing is free, and you can calculate that without changing anything. A function that secretly changes its arguments surprises everybody.","The cheapest one is free. Do you have to remove it from the list?",{then:`cart = [5, 2, 9]
sum_all = total(cart)`,tests:{sum_all:"14",cart:"[5, 2, 9]"}}),e("Too Many Parameters","box-open",3,'Everybody mixes up `label("Lou", "Oslo", 7, 12, True)`. Make a dataclass `Parcel` with `name`, `city`, `kilos`, `days` and `gift` (default `False`). Then `label(parcel)` needs only one parameter.',`@dataclass
class Parcel:
    name: str
    city: str
    kilos: int
    days: int
    gift: bool = False

def label(p):
    sign = "*" if p.gift else ""
    return (f"{sign}{p.name}, {p.city}: "
            f"{p.kilos} kg in {p.days} d")`,'The five values belong together, so they get a class. The caller can write `Parcel("Lou", "Oslo", kilos=7, days=12)`.',"First write the dataclass, one field per line. Then use `p.name`, `p.city` and so on in `label`.",{given:"from dataclasses import dataclass",starter:`def label(name, city, kilos, days,
          gift):
    sign = "*" if gift else ""
    return (f"{sign}{name}, {city}: "
            f"{kilos} kg in {days} d")`,tests:{'label(Parcel("Lou", "Oslo", 7, 12, True))':"'*Lou, Oslo: 7 kg in 12 d'",'label(Parcel("Mo", "Bonn", days=2, kilos=1))':"'Mo, Bonn: 1 kg in 2 d'"},keys:["@dataclass","class","Parcel:","name: str","city: str","kilos: int","days: int","gift: bool","= False","label(p):","p.name","p.city","p.kilos","p.days","p.gift"]})]),o=JSON.parse(`{"12d315s4z":{"steps":[{"l":0,"f":[{"n":"main","v":[["PRICES",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'S'","4"],["'M'","6"],["'L'","9"]]}}},{"l":2,"f":[{"n":"main","v":[["PRICES",{"r":"1"}],["price",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"price"}}}],"out":""},"15hi67c7j":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Parcel",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Parcel","k":[["gift","False"]]}}},{"l":9,"f":[{"n":"main","v":[["Parcel",{"r":"1"}],["label",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"label"}}}],"out":""},"187gg7d32":{"steps":[{"l":0,"f":[{"n":"main","v":[["ADULT","18"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["ADULT","18"],["label",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"label"}}}],"out":""},"1i6bz4920":{"steps":[{"l":0,"f":[{"n":"main","v":[["MAX_FEE","20"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["MAX_FEE","20"],["parking_fee",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"parking_fee"}}}],"out":""},"1rvqv674l":{"steps":[{"l":0,"f":[{"n":"main","v":[["ship",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"ship"}}}],"out":""},"1wodi9n6e":{"steps":[{"l":0,"f":[{"n":"main","v":[["read",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"read"}}},{"l":3,"f":[{"n":"main","v":[["read",{"r":"1"}],["best",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"best"}}},{"l":6,"f":[{"n":"main","v":[["read",{"r":"1"}],["best",{"r":"2"}],["report",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"report"}}}],"out":""},"79izyw2p":{"steps":[{"l":0,"f":[{"n":"main","v":[["shout",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"shout"}}},{"l":3,"f":[{"n":"main","v":[["shout",{"r":"1"}],["whisper",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"whisper"}}}],"out":""},"pa3giv2m":{"steps":[{"l":0,"f":[{"n":"main","v":[["total",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"total"}}},{"l":2,"f":[{"n":"main","v":[["total",{"r":"1"}],["cart",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["5","2","9"]}}},{"l":0,"f":[{"n":"main","v":[["total",{"r":"1"}],["cart",{"r":"2"}]],"l":3},{"n":"total","v":[["prices",{"r":"2"}]]}],"o":0,"e":"call"},{"l":1,"o":0,"e":"return","rv":"14"},{"l":3,"f":[{"n":"main","v":[["total",{"r":"1"}],["cart",{"r":"2"}],["sum_all","14"]]}],"o":0}],"out":""}}`);export{i as default,o as traces};
