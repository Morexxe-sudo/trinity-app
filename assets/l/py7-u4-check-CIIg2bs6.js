import{l as a,t as s,v as t,a as e,x as r,w as o,y as i,z as l}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const n={sure:!0},h=a("py7-u4-check","Unit 4 Test","Random numbers, statistics, commands and other programs.","P7.4",[s("py7.4-statistics","The wind speed of five days, with one storm. What does this print?","4","In order, they are 3, 4, 4, 5, 90. The middle one is 4. The storm doesn’t change the median, but the mean would be 21.2.","",{v:t(`import statistics as st
wind = [4, 90, 3, 5, 4]
print(st.median(wind))`,{out:"4"}),...n}),s("py7.4-option py7.4-flag","The program reads command line arguments. What does it print?","9 False",'With `type=int`, `"4"` becomes the number 4, and 4 + 5 is 9. `--fast` isn’t in the list, so it is `False`.',"",{v:t(`import argparse
p = argparse.ArgumentParser()
p.add_argument("--floor",
    type=int, default=1)
p.add_argument("--fast",
    action="store_true")
words = ["--floor", "4"]
a = p.parse_args(words)
print(a.floor + 5, a.fast)`,{out:"9 False"}),text:!0,...n}),e("py7.4-check","This program starts a second Python, which ends with exit code 1. What does it print?",["`Map loaded`",["Nothing, it crashes with a `CalledProcessError`",""],["`No map`",""],["`2`",""]],"Without `check=True`, a failed program gives no error in yours. So the `except` never runs.","",{v:t(`import subprocess as sp
import sys
code = "import sys; sys.exit(1)"
try:
    sp.run([sys.executable,
            "-c", code])
    print("Map loaded")
except sp.CalledProcessError:
    print("No map")`,{out:"Map loaded"}),...n}),e("py7.4-secrets py7.4-seed","You need a secret code for every concert ticket. How do you make it?",["With `secrets.token_hex(8)`",["With `random.randint(1, 9999)`",""],["With `random.seed(date)`, then `random.choice`",""],["Count up: 1, 2, 3",""]],"Nobody must be able to guess the next code. The numbers from `random` can be predicted, so use `secrets`.","",n),r("py7.4-exit-code py7.4-stderr","The program finds no sensor. Print the message as an error, and return a code that shows the failure.",`import sys
def main(sensors):
    if not sensors:
        print("No sensor",
              file=⟦sys.stderr⟧)
        return ⟦1⟧
    return ⟦0⟧
print(main([]), main(["wind"]))`,["sys.stdout","None"],"0 means that it worked, any other number means that it didn’t. Error messages go to `sys.stderr`, so `>` doesn’t move them into a file.","",{out:"1 0"}),o("py7.4-run-list","On Linux, `ls` lists files. The song exists, but `ls` doesn’t find `Rain again.mp3`. Which line is wrong?",`import pathlib
import subprocess
song = "Rain again.mp3"
pathlib.Path(song).write_text("")
parts = f"ls {song}".split()
r = subprocess.run(parts,
    capture_output=True)
print(r.returncode)`,5,'parts = ["ls", song]',"`split` also cuts at the space in the file name, so `ls` looks for two files. In a list, the whole name is one argument.","",{wrong:"2",out:"0",...n}),i("py7.4-positional","`python3 play.py rain` should print the song in capitals. Build the program. One line is extra.",`import argparse
p = argparse.ArgumentParser()
p.add_argument("song")
a = p.parse_args(["rain"])
print(a.song.upper())`,"First you say which arguments there are, then you read them. The **result** has the attribute `song`, not the parser.","",{out:"RAIN",extra:["print(p.song.upper())"]}),e("py7.4-no-shell","People in a chat type the name of a photo, and your bot calls another program to make it smaller. Which call is safe?",['`run(["shrink", name])`',['`run(f"shrink {name}", shell=True)`',""],['`run("shrink " + name, shell=True)`',""],["`run(f\"shrink '{name}'\", shell=True)`",""]],"With a list, there is no shell that could read a `;` as a command. The quotes in the last one don’t help if somebody types a quote.","",n),e("py7.3-fullmatch py7.3-escape","An earlier topic: only names like `wind_07.csv` should fit. Which pattern for `re.fullmatch` is right?",['`r"wind_\\d{2}\\.csv"`',['`r"wind_\\d+.csv"`',""],['`r"wind_*.csv"`',""],['`r"wind_[00-99].csv"`',""]],"It wants exactly two digits and a real dot. `+` would also accept `wind_12345`. `*` only repeats the `_`. Square brackets stand for **one** character.","",n),l("py7.4-option py7.4-positional py7.1-glob","Write `run(words)`. With `argparse`, it reads a folder (required) and `--end` (default `.txt`). It returns how many files in the folder have this ending.",`def run(words):
    p = argparse.ArgumentParser()
    p.add_argument("folder")
    p.add_argument("--end",
                   default=".txt")
    a = p.parse_args(words)
    return len(list(Path(a.folder)
        .glob("*" + a.end)))`,"Two arguments and one search. In the real program, `main` calls `run(sys.argv[1:])`.","",{given:`import argparse
from pathlib import Path
Path("in").mkdir()
for n in "a.txt", "b.txt", "c.md":
    Path("in", n).write_text("")`,tests:{'run(["in"])':"2",'run(["in", "--end", ".md"])':"1",'run(["--end", ".jpg", "in"])':"0"},keys:["def","argparse.ArgumentParser()",".add_argument(",'"--end"',"default=",".parse_args(","Path(",".glob(","len(","list(","return"]})],"check"),u=JSON.parse(`{"10m8j0u1y":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["wind",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["4","90","3","5","4"]}}},{"l":2,"o":2}],"out":"4\\n"},"12oz2j639":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["p",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"ArgumentParser","s":"ArgumentParser(prog='lesson.py'…"}}},{"l":2,"o":0},{"l":3,"f":[{"n":"main","v":[["p",{"r":"1"}],["a",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Namespace","s":"Namespace(song='rain')"}}},{"l":4,"o":5}],"out":"RAIN\\n"},"18sulf84p":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["main",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"main"}}},{"l":1,"f":[{"n":"main","v":[["main",{"r":"1"}]],"l":7},{"n":"main","v":[["sensors",{"r":"2"}]]}],"o":0,"e":"call","h":{"2":{"t":"list","i":[]}}},{"l":2,"o":0,"b":1},{"l":3,"o":0},{"l":5,"o":0,"e":"return","rv":"1"},{"l":1,"f":[0,{"n":"main","v":[["sensors",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"list","i":["'wind'"]}}},{"l":2,"o":0,"b":0},{"l":6,"o":0,"e":"return","rv":"0"},{"l":7,"f":[{"n":"main","v":[["main",{"r":"1"}]]}],"o":4}],"out":"1 0\\n"},"1b8bgx66":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["p",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"ArgumentParser","s":"ArgumentParser(prog='lesson.py'…"}}},{"l":2,"o":0},{"l":4,"o":0},{"l":6,"f":[{"n":"main","v":[["p",{"r":"1"}],["words",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["'--floor'","'4'"]}}},{"l":7,"f":[{"n":"main","v":[["p",{"r":"1"}],["words",{"r":"2"}],["a",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"Namespace","s":"Namespace(floor=4, fast=False)"}}},{"l":8,"o":8}],"out":"9 False\\n"},"1q2op9b5a":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"f":[{"n":"main","v":[["song","'Rain again.mp3'"]]}],"o":0},{"l":3,"o":0},{"l":4,"f":[{"n":"main","v":[["song","'Rain again.mp3'"],["parts",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'ls'","'Rain'","'again.mp3'"]}}},{"l":5,"f":[{"n":"main","v":[["song","'Rain again.mp3'"],["parts",{"r":"1"}],["r",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"CompletedProcess","s":"CompletedProcess(args=['ls', 'R…"}}},{"l":7,"o":2}],"out":"2\\n"},"3fwep452":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"f":[{"n":"main","v":[["song","'Rain again.mp3'"]]}],"o":0},{"l":3,"o":0},{"l":4,"f":[{"n":"main","v":[["song","'Rain again.mp3'"],["parts",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'ls'","'Rain again.mp3'"]}}},{"l":5,"f":[{"n":"main","v":[["song","'Rain again.mp3'"],["parts",{"r":"1"}],["r",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"CompletedProcess","s":"CompletedProcess(args=['ls', 'R…"}}},{"l":7,"o":2}],"out":"0\\n"},"62qk2da1":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"o":0},{"l":3,"f":[{"n":"main","v":[["n","'a.txt'"]]}],"o":0,"t":[3,1],"b":1},{"l":4,"o":0,"t":[3,1]},{"l":3,"f":[{"n":"main","v":[["n","'b.txt'"]]}],"o":0,"t":[3,2],"b":1},{"l":4,"o":0,"t":[3,2]},{"l":3,"f":[{"n":"main","v":[["n","'c.md'"]]}],"o":0,"t":[3,3],"b":1},{"l":4,"o":0,"t":[3,3]},{"l":3,"o":0,"b":0},{"l":5,"f":[{"n":"main","v":[["n","'c.md'"],["run",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"run"}}}],"out":""},"vrdqja5j":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"f":[{"n":"main","v":[["code","'import sys; sys.exit(1)'"]]}],"o":0},{"l":3,"o":0},{"l":4,"o":0},{"l":6,"o":11}],"out":"Map loaded\\n"}}`);export{h as default,u as traces};
