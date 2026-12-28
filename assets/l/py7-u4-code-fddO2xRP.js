import{J as t,K as e,M as n}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const i=t("py7-u4-code","Command-line Tools","P7.4",[e("Two Different Winners","ticket",1,"Write `winners(names, n)`. It returns `n` random names, and nobody can win twice. The list itself must not change.",`def winners(names, n):
    return random.sample(names, n)`,"`sample` never takes the same item twice, and it doesn’t change the list. `choices` could take one person two times.","`choice`, `choices`, `sample`: which one never takes an item twice?",{given:`import random
team = ["Lou", "Mo", "Ines", "Kofi"]`,tests:{"len(set(winners(team, 3)))":"3","sorted(winners(team, 4))":"['Ines', 'Kofi', 'Lou', 'Mo']","team[0]":"'Lou'"},keys:["def","winners(names, n):","return","random.sample("]}),e("Roll the Dice","dice",1,"Write `rolls(n, seed)`. It returns a list with `n` numbers from 1 to 6. The same seed must always give the same list.",`def rolls(n, seed):
    rng = random.Random(seed)
    return [rng.randint(1, 6)
            for _ in range(n)]`,"`random.Random(seed)` is a separate generator, so the rest of the program isn’t affected. `random.seed(seed)` before the loop also works.","Set the seed once, before the first number. `randint` includes both ends.",{given:"import random",tests:{"rolls(5, 7) == rolls(5, 7)":"True","set(rolls(300, 1)) == {1, 2, 3, 4, 5, 6}":"True","rolls(20, 1) == rolls(20, 2)":"False","rolls(0, 1)":"[]"},keys:["def","rolls(n, seed):","random.seed(","random.Random(",".randint(1, 6)","return","for","in range("]}),n("A Number from the Command Line",1,'`main(["3"])` should return 6. But it returns `"33"`.',`def main(args):
    p = argparse.ArgumentParser()
    p.add_argument("n")
    return p.parse_args(args).n * 2`,`def main(args):
    p = argparse.ArgumentParser()
    p.add_argument("n", type=int)
    return p.parse_args(args).n * 2`,"Everything on the command line is text. With `type=int`, argparse makes a number from it, and it also prints a good message for wrong values.","`add_argument` has an option for the type.",{given:"import argparse",tests:{'main(["3"])':"6",'main(["10"])':"20"}}),e("Without the Outliers","chart",2,"Write `usual(xs)`. It returns the mean of all values that are **at most** three times the median, rounded to 1 digit. One very big value is left out this way.",`def usual(xs):
    limit = 3 * st.median(xs)
    good = [x for x in xs if x <= limit]
    return round(st.mean(good), 1)`,"The median doesn’t care about one big value, so it is a good way to find the limit.","First find the limit with the median. Then use the mean only for the values up to the limit.",{given:"import statistics as st",tests:{"usual([4, 5, 6, 90])":"5","usual([2, 4, 9])":"5","usual([1, 2, 4])":"2.3"},keys:["def","usual(xs):","st.median(","st.mean(","3 *","for","in","if","<=","return","round("]}),e("Timer Command","stopwatch",2,'Write `parse(words)` with `argparse`: the required argument `minutes` (a whole number), the option `--name` with the default `"tea"`, and the flag `--loud`. Return the result of `parse_args`.',`def parse(words):
    p = argparse.ArgumentParser()
    p.add_argument("minutes", type=int)
    p.add_argument("--name",
                   default="tea")
    p.add_argument("--loud",
                   action="store_true")
    return p.parse_args(words)`,"No dashes: required. Two dashes: optional. `store_true` makes a flag without a value.","You need three calls of `add_argument`. One has a type, one a default, one an action.",{given:"import argparse",then:`a = parse(["4"])
b = parse(["10", "--loud",
           "--name", "rice"])`,tests:{"(a.minutes, a.name, a.loud)":"(4, 'tea', False)","(b.minutes, b.name, b.loud)":"(10, 'rice', True)"},keys:["def","parse(words):","argparse.ArgumentParser()",".add_argument(",'"minutes"','"--name"','"--loud"',"type=int",'default="tea"','action="store_true"',"return",".parse_args("]}),e("Count Like wc","terminal",2,"Write `main(words)`. The first word is a file name. Print the number of lines and words, like `3 7`, and return `0`. If the file doesn’t exist, print a message to `sys.stderr` and return `1`.",`def main(words):
    try:
        with open(words[0]) as f:
            text = f.read()
    except FileNotFoundError:
        print("no file:", words[0],
              file=sys.stderr)
        return 1
    n = len(text.splitlines())
    print(n, len(text.split()))
    return 0`,"0 means success, every other number means failure. The message goes to the error output, so it never lands in a file by accident.","The return value is the exit code. For the error message, use `file=sys.stderr`.",{given:`import sys
with open("a.txt", "w") as f:
    f.write("the van\\nis gone\\nwhy? oh no\\n")`,then:'codes = main(["a.txt"]), main(["x"])',out:"3 7",tests:{codes:"(0, 1)"},keys:["def","main(words):","try:","with","open(","words[0]","as f:",".read()","except","FileNotFoundError:","print(","file=sys.stderr","return","len(",".split()",".splitlines()"]}),n("Everything Is Fine?",2,"If a file is missing, the program should return the exit code 1. But it always returns 0, so other programs think that everything worked.",`def main(names):
    for name in names:
        if not Path(name).exists():
            print("missing:", name, file=sys.stderr)
    return 0`,`def main(names):
    code = 0
    for name in names:
        if not Path(name).exists():
            print("missing:", name, file=sys.stderr)
            code = 1
    return code`,"Other programs read only the exit code: 0 means success, everything else means that something went wrong. The program still looks at all the files.","Keep the code in a variable, and change it if something is missing.",{given:`import sys
from pathlib import Path`,then:'Path("a.txt").write_text("hi")',tests:{'main(["a.txt"])':"0",'main(["no.txt", "a.txt"])':"1"}}),e("What Did Git Say","gitbranch",3,'Write `changed(run)`. `run` works like `subprocess.run`, but it is a fake here. Call it with the list `["git", "status", "--short"]`, `capture_output=True`, `text=True` and `check=True`. Return the file names: each line is two signs, a space, and the name.',`def changed(run):
    r = run(["git", "status", "--short"],
            capture_output=True,
            text=True, check=True)
    return [line[3:] for line
            in r.stdout.splitlines()]`,"In the real program, you call `changed(subprocess.run)`. Because the function gets `run` as an argument, you can test it without Git.","The first argument is a list with one item for each word. The output is in `.stdout`, and the name starts at index 3.",{given:`from types import SimpleNamespace
asked = []
def fake(cmd, **opts):
    asked.append((cmd, opts))
    return SimpleNamespace(
        returncode=0,
        stdout=" M van.py\\n?? my list.txt\\n")`,tests:{"changed(fake)":"['van.py', 'my list.txt']","asked[0][0]":"['git', 'status', '--short']",'asked[0][1] == {"capture_output": True, "text": True, "check": True}':"True"},keys:["def","changed(run):","run(",'["git", "status", "--short"]',"capture_output=True","text=True","check=True","return",".stdout",".splitlines()","[3:]","for","in"]}),e("Tournament","gamepad",3,"Write `champion(teams, beats)`. In every round, neighbours in the list play against each other: `beats(a, b)` returns the winner. If one team is left over, it goes on without a game. Repeat until one team is left.",`def champion(teams, beats):
    while len(teams) > 1:
        left = []
        for pair in batched(teams, 2):
            if len(pair) == 1:
                left.append(pair[0])
            else:
                left.append(beats(*pair))
        teams = left
    return teams[0]`,"Every round makes a new, shorter list. `teams = left` changes only the name inside the function, not the list of the caller.","One round makes a list with half of the teams. `batched(teams, 2)` gives the pairs. What about a team without a partner?",{given:`from itertools import batched
played = []
def longer(a, b):
    played.append((a, b))
    return max(a, b, key=len)`,then:`cup = ["Ox", "Bees", "Ant",
       "Tigers", "Cat"]`,tests:{"champion(cup, longer)":"'Tigers'",played:"[('Ox', 'Bees'), ('Ant', 'Tigers'), ('Bees', 'Tigers'), ('Tigers', 'Cat')]","len(cup)":"5",'champion(["Owl"], longer)':"'Owl'"},keys:["def","champion(teams, beats):","while","len(","> 1","for","in","batched(","if","else:",".append(","beats(","*pair","return","teams[0]"]})]),o=JSON.parse(`{"19ewtg03g":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["rolls",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"rolls"}}}],"out":""},"1ow3r6c9k":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["parse",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"parse"}}},{"l":1,"f":[{"n":"main","v":[["parse",{"r":"1"}]],"l":9},{"n":"parse","v":[["words",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"list","i":["'4'"]}}},{"l":2,"f":[0,{"n":"parse","v":[["words",{"r":"2"}],["p",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"ArgumentParser","s":"ArgumentParser(prog='lesson.py'…"}}},{"l":3,"o":0},{"l":4,"o":0},{"l":6,"o":0},{"l":8,"o":0,"e":"return","rv":{"r":"4"},"h":{"4":{"t":"Namespace","s":"Namespace(minutes=4, name='tea'…"}}},{"l":9,"f":[{"n":"main","v":[["parse",{"r":"1"}],["a",{"r":"4"}]]}],"o":0},{"l":1,"f":[{"n":"main","v":[["parse",{"r":"1"}],["a",{"r":"4"}]],"l":10},{"n":"parse","v":[["words",{"r":"5"}]]}],"o":0,"e":"call","h":{"5":{"t":"list","i":["'10'","'--loud'","'--name'","'rice'"]}}},{"l":2,"f":[0,{"n":"parse","v":[["words",{"r":"5"}],["p",{"r":"6"}]]}],"o":0,"h":{"6":{"t":"ArgumentParser","s":"ArgumentParser(prog='lesson.py'…"}}},{"l":3,"o":0},{"l":4,"o":0},{"l":6,"o":0},{"l":8,"o":0,"e":"return","rv":{"r":"7"},"h":{"7":{"t":"Namespace","s":"Namespace(minutes=10, name='ric…"}}},{"l":10,"f":[{"n":"main","v":[["parse",{"r":"1"}],["a",{"r":"4"}],["b",{"r":"7"}]]}],"o":0}],"out":""},"1qd4wcbb5":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["f",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='a.txt' …"}}},{"l":2,"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["f",{"r":"1"}],["main",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"main"}}},{"l":3,"f":[{"n":"main","v":[["f",{"r":"1"}],["main",{"r":"2"}]],"l":14},{"n":"main","v":[["words",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"list","i":["'a.txt'"]}}},{"l":4,"o":0},{"l":5,"f":[0,{"n":"main","v":[["words",{"r":"3"}],["f",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='a.txt' …"}}},{"l":6,"f":[0,{"n":"main","v":[["words",{"r":"3"}],["f",{"r":"4"}],["text","'the van\\\\nis gone\\\\nwhy? oh no\\\\n'"]]}],"o":0},{"l":5,"o":0},{"l":11,"f":[0,{"n":"main","v":[["words",{"r":"3"}],["f",{"r":"4"}],["text","'the van\\\\nis gone\\\\nwhy? oh no\\\\n'"],["n","3"]]}],"o":0},{"l":12,"o":4},{"l":13,"o":4,"e":"return","rv":"0"},{"l":3,"f":[0,{"n":"main","v":[["words",{"r":"5"}]]}],"o":4,"e":"call","h":{"5":{"t":"list","i":["'x'"]}}},{"l":4,"o":4},{"l":5,"o":4,"e":"exc","err":"FileNotFoundError: [Errno 2] No such file or directory: 'x'"},{"l":7,"o":4,"e":"catch","err":"FileNotFoundError: [Errno 2] No such file or directory: 'x'"},{"l":8,"o":4},{"l":10,"o":4,"e":"return","rv":"1"},{"l":14,"f":[{"n":"main","v":[["f",{"r":"1"}],["main",{"r":"2"}],["codes",{"r":"6"}]]}],"o":4,"h":{"6":{"t":"tuple","i":["0","1"]}}}],"out":"3 7\\n"},"7jgzru6t":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"f":[{"n":"main","v":[["main",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"main"}}},{"l":9,"o":0}],"out":""},"exxg8ocf":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["played",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[]}}},{"l":2,"f":[{"n":"main","v":[["played",{"r":"1"}],["longer",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"longer"}}},{"l":5,"f":[{"n":"main","v":[["played",{"r":"1"}],["longer",{"r":"2"}],["champion",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"champion"}}},{"l":15,"f":[{"n":"main","v":[["played",{"r":"1"}],["longer",{"r":"2"}],["champion",{"r":"3"}],["cup",{"r":"4"}]]}],"o":0,"h":{"4":{"t":"list","i":["'Ox'","'Bees'","'Ant'","'Tigers'","'Cat'"]}}}],"out":""},"ksgvndat":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["asked",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":[]}}},{"l":2,"f":[{"n":"main","v":[["asked",{"r":"1"}],["fake",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"fake"}}},{"l":7,"f":[{"n":"main","v":[["asked",{"r":"1"}],["fake",{"r":"2"}],["changed",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"function","s":"changed"}}}],"out":""},"r2mzsd40":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["usual",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"usual"}}}],"out":""},"tcc5lr3r":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["main",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"main"}}}],"out":""},"zedafn30":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["team",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'Lou'","'Mo'","'Ines'","'Kofi'"]}}},{"l":2,"f":[{"n":"main","v":[["team",{"r":"1"}],["winners",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"winners"}}}],"out":""}}`);export{i as default,o as traces};
