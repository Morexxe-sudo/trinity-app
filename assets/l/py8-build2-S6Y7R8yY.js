import{F as a,G as e}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const t=`from trinity import check_types
print(check_types())`,n={"check_types()":"'no mistakes'"},i=a("py8-build2","Who Owes Whom","users","P8.1",`from collections.abc import Iterable
from dataclasses import dataclass
`,[e("One Payment","After a trip, some people have paid more than others. Your program finds out who must pay whom. Real mypy checks every step. Write the **frozen** dataclass `Payment`: `who` (a text), `cents` (a whole number) and `people` (a tuple with any number of texts).",`@dataclass(frozen=True)
class Payment:
    who: str
    cents: int
    people: tuple[str, ...]`,"Money is stored in cents, as whole numbers. So nothing gets lost by rounding. `tuple[str, ...]` means: any number of texts.","For a tuple of any length, write `tuple[str, ...]`.",{then:`p = Payment("Mia", 3000, ("Mia", "Bo"))
`+t,tests:{...n,"p.cents, len(p.people)":"(3000, 2)","hash(p) == hash(p)":"True"},keys:["@dataclass(frozen=True)","class","Payment:","who: str","cents: int","people:","tuple[str, ...]"]}),e("Split It Fairly","Write `share(p: Payment) -> dict[str, int]`. It splits the cents between all `people`. If it can’t be split evenly, the first people pay one cent more. 1000 cents for three people are 334, 333 and 333.",`def share(p: Payment) -> dict[str, int]:
    each, rest = divmod(p.cents, len(p.people))
    return {name: each + (i < rest)
            for i, name in enumerate(p.people)}`,"The sum is always exactly the same as before. `i < rest` is True or False, and Python counts that as 1 or 0.","`divmod(1000, 3)` gives `(333, 1)`: everybody pays 333, and one cent is left.",{then:t,tests:{...n,'share(Payment("Mia", 1000, ("Mia", "Bo", "Cy")))':"{'Mia': 334, 'Bo': 333, 'Cy': 333}",'share(Payment("Bo", 50, ("Cy",)))':"{'Cy': 50}"},keys:["def","share(p: Payment)","-> dict[str, int]:","each, rest","divmod(","p.cents,","len(p.people))","return","{","for i, name in","enumerate(p.people)","each","+ 1","if","i < rest","else","}"]}),e("Who Is Up, Who Is Down","Write `balances(payments: Iterable[Payment]) -> dict[str, int]`. Whoever pays gets the cents as a plus. Everybody’s share is a minus. At the end, the sum of all values is 0.",`def balances(
    payments: Iterable[Payment],
) -> dict[str, int]:
    total: dict[str, int] = {}
    for p in payments:
        total[p.who] = total.get(p.who, 0) + p.cents
        for name, cents in share(p).items():
            total[name] = total.get(name, 0) - cents
    return total`,"mypy can’t guess the type of an empty dict, so you write the hint yourself: `total: dict[str, int] = {}`.","For each payment: first add the cents for `p.who`, then subtract every share.",{then:`trip = [Payment("Mia", 3000, ("Mia", "Bo", "Cy")),
        Payment("Bo", 600, ("Bo", "Cy"))]
`+t,tests:{...n,"balances(trip)":"{'Mia': 2000, 'Bo': -700, 'Cy': -1300}","balances([])":"{}"},keys:["def","balances(","payments: Iterable[Payment]",")","-> dict[str, int]:","total",": dict[str, int]","{}","for p in payments:","total.get(","p.who",", 0)","+ p.cents","for name, cents in","share(p).items():","- cents","return total"]}),e("As Few Payments as Possible","Write `settle(balance: dict[str, int]) -> list[tuple[str, str, int]]`. Again and again, the person with the biggest minus pays the person with the biggest plus, as much as possible, until all are at 0. Each entry is `(from, to, cents)`. Don’t change the dict you got.",`def settle(
    balance: dict[str, int],
) -> list[tuple[str, str, int]]:
    left = dict(balance)
    moves: list[tuple[str, str, int]] = []
    while any(left.values()):
        poor = min(left, key=lambda n: left[n])
        rich = max(left, key=lambda n: left[n])
        cents = min(-left[poor], left[rich])
        moves.append((poor, rich, cents))
        left[poor] += cents
        left[rich] -= cents
    return moves`,"In every round, at least one person gets to 0. So the loop must end, and there are never more payments than people.","`min(left, key=…)` gives the name with the smallest value. How many cents can move at once?",{then:t,tests:{...n,"settle({'Mia': 2000, 'Bo': -700, 'Cy': -1300})":"[('Cy', 'Mia', 1300), ('Bo', 'Mia', 700)]","settle({'Mia': 0})":"[]"},keys:["def","settle(","balance: dict[str, int]",")","-> list[tuple[str, str, int]]:","left","dict(balance)","moves",": list[tuple[str, str, int]]","[]","while","any(left.values()):","min(left, key=lambda n: left[n])","max(left, key=lambda n: left[n])","min(","-left[poor]","left[rich]","moves.append(","+= cents","-= cents","return moves"]}),e("Read What People Write",'Write `read(line: str) -> Payment | None`. From `"Mia 30.50 Mia,Bo"` it makes `Payment("Mia", 3050, ("Mia", "Bo"))`. If the line can’t be read, it returns `None`.',`def read(line: str) -> Payment | None:
    try:
        who, money, names = line.split()
        cents = round(float(money) * 100)
    except ValueError:
        return None
    return Payment(who, cents, tuple(names.split(",")))`,'`round` is important: `float("0.29") * 100` is 28.999…, and `int` would make 28 of it.',"Both a wrong number of parts and a wrong amount raise a `ValueError`.",{then:t,tests:{...n,'read("Mia 30.50 Mia,Bo")':"Payment(who='Mia', cents=3050, people=('Mia', 'Bo'))",'read("Bo 0.29 Bo").cents':"29",'read("hello"), read("Mia ten Bo")':"(None, None)"},keys:["def","read(line: str)","-> Payment | None:","try:","who, money, names","line.split()","round(","float(money)","* 100)","except","ValueError:","return","None",'Payment(who, cents, tuple(names.split(",")))']}),e("The Answer","Write `report(lines: Iterable[str]) -> list[str]`. It reads all lines (and leaves out the ones that can’t be read) and returns texts like `Cy pays Mia 13.00`.",`def report(lines: Iterable[str]) -> list[str]:
    good = [p for p in map(read, lines) if p is not None]
    return [f"{a} pays {b} {c / 100:.2f}"
            for a, b, c in settle(balances(good))]`,"Six small functions, and every one promises what goes in and what comes out. mypy checked that they fit together. Use it after your next trip.","First read, then `balances`, then `settle`. The format `:.2f` shows two digits.",{play:`trip = """Mia 90.00 Mia,Bo,Cy
Bo 24.50 Bo,Cy
Cy 12 Mia,Bo,Cy"""
for line in report(trip.splitlines()):
    print(line)`,then:`trip = ["Mia 30 Mia,Bo,Cy", "?", "Bo 6 Bo,Cy"]
`+t,tests:{...n,"report(trip)":"['Cy pays Mia 13.00', 'Bo pays Mia 7.00']","report([])":"[]"},keys:["def","report(lines: Iterable[str])","-> list[str]:","good","[","p for p in","map(read, lines)","if","p is not None","]","return",'f"{a} pays {b} {c / 100:.2f}"',"for a, b, c in","settle(balances(good))"]})]),l=JSON.parse("{}");export{i as default,l as traces};
