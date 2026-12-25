import{l as o,t as s,v as n,a as e,x as r,w as i,y as a,z as l}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const t={sure:!0},u=o("py7-u2-check","Unit 2 Test","JSON, CSV, settings and passwords.","P7.2",[s("py7.2-csv-dict py7.2-csv-split","The program reads a CSV and adds up the prices. What does it print?","19",'Every row becomes a dict. `"12"` and `"7"` are turned into numbers before they are added: 19.',"",{v:n(`import csv
lines = ["what,eur",
         '"Shirt, black",12',
         "Badge,7"]
total = 0
for row in csv.DictReader(lines):
    total += int(row["eur"])
print(total)`,{out:"19"}),...t}),e("py7.2-json-types","A dict is turned into JSON and back. What does this print?",["`{'3': None}`",["`{3: None}`",""],["`{'3': 'null'}`",""],["A `TypeError`",""]],'The key 3 becomes the text `"3"`, and it stays a text. `None` becomes `null` and then `None` again.',"",{v:n(`import json
votes = {3: None}
text = json.dumps(votes)
print(json.loads(text))`,{out:"{'3': None}"}),...t}),e("py7.2-environ","Somebody set `LOUD` to 0, because the robot should be quiet. What does the program do?",["`BRRRR`",["`shhh`",""],["A `KeyError`",""],["Nothing is printed",""]],'`"0"` is a text that isn’t empty, so it counts as true. Compare it: `if os.environ["LOUD"] == "1":`.',"",{v:n(`import os
os.environ["LOUD"] = "0"
if os.environ["LOUD"]:
    print("BRRRR")
else:
    print("shhh")`,{out:"BRRRR"}),...t}),r("py7.2-csv-write","Write a CSV with the column names at the top.",`import csv
import sys
cols = ["day", "temp"]
out = sys.stdout
w = csv.⟦DictWriter⟧(out, cols)
w.⟦writeheader⟧()
w.⟦writerow⟧({"temp": 4.5,
            "day": "Mon"})`,["DictReader","writelines","write"],"The list of names decides which columns there are, and in which order.","",{out:`day,temp
Mon,4.5`}),i("py7.2-json-text py7.2-json-file","`text` contains the answer of a server, but the program crashes. Which line is wrong?",`import json
text = '{"wind": 9, "rain": true}'
now = json.load(text)
if now["rain"]:
    print("Umbrella")`,3,"now = json.loads(text)","`load` needs an open file. For a text, use `loads`, with an s.","",{err:"AttributeError: 'str' object has no attribute 'read'",out:"Umbrella",...t}),a("py7.2-json-file py7.1-mode-x","Write a list of songs into a **new** file, then read it again. One line is extra.",`import json
with open("s.json", "x") as f:
    json.dump(["Rain", "Go"], f)
with open("s.json") as f:
    songs = json.load(f)
print(songs[0])`,"`load` gives you a real list, so `songs[0]` is a song. With `f.read()`, you would only get a text.","",{out:"Rain",extra:["    songs = f.read()"],indent:!0,accept:[`import json
with open("s.json", "x") as f:
    json.dump(["Rain", "Go"], f)
with open("s.json") as f:
    songs = json.load(f)
    print(songs[0])`]}),e("py7.2-secrets-git","A bot needs a password, and its code is on GitHub. Where do you store the password?",["In the file `.env`, which is listed in `.gitignore`",["In the code, at the top of the file",""],["In `config.toml`, together with the other settings",""],["In the code, but written backwards",""]],"The program reads it from the environment. On GitHub, people see only the name of the setting, not its value.","",t),e("py7.2-settings-order","The settings file says 14 days, the environment says 7, and the default is 30. You start `butler.py --days 2`. Which value should the program use?",["2",["7",""],["14",""],["30",""]],"The command line wins, because you typed it just now. Then come the environment, the file, and last the default.","",{grid:!0}),e("py6.3-safe-save py7.2-json-file","An earlier topic: `greta.json` contains a year of shopping. While the program writes the new version, the power goes off. How should you have saved, so that nothing is lost?",["Write to `greta.tmp`, then `os.replace`",['Open `greta.json` with `"a"`',""],["Close the file in a `finally`",""],["Catch the `OSError` and try again",""]],'`"w"` empties the good file before anything is written. If you write another file first and replace the old one at the end, there is always one complete file. (`"a"` would add a second JSON after the first, and that can’t be read.)',"",t),l("py7.2-csv-dict py2.3-count-get py7.2-csv-text",'Write `per_person(f)`. From CSV rows with `who` and `eur`, it makes a dict with the sum for every person in whole euros: `{"Lou": 9, "Kofi": 2}`.',`def per_person(f):
    sums = {}
    for row in csv.DictReader(f):
        who = row["who"]
        old = sums.get(who, 0)
        new = int(row["eur"])
        sums[who] = old + new
    return sums`,"You read by column name, convert the text, and start with 0 for a new person. A `defaultdict(int)` is also right.","",{given:"import csv",tests:{'per_person(["who,eur", "Lou,4", "Kofi,2", "Lou,5"])':"{'Lou': 9, 'Kofi': 2}",'per_person(["eur,who", "3,Ines"])':"{'Ines': 3}",'per_person(["who,eur"])':"{}"},keys:["def","for","csv.DictReader(","row[","int(",".get(","return"]})],"check"),f=JSON.parse(`{"10nu8864f":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"f":[{"n":"main","v":[["cols",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'day'","'temp'"]}}},{"l":3,"f":[{"n":"main","v":[["cols",{"r":"1"}],["out",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Out","k":[]}}},{"l":4,"f":[{"n":"main","v":[["cols",{"r":"1"}],["out",{"r":"2"}],["w",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"DictWriter","s":"csv.DictWriter object"}}},{"l":5,"o":10,"h":{"2":{"t":"Out","k":[["n","10"]]}}},{"l":6,"o":19,"h":{"2":{"t":"Out","k":[["n","19"]]}}}],"out":"day,temp\\r\\nMon,4.5\\r\\n"},"1a5lu2k5t":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["per_person",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"per_person"}}}],"out":""},"1jjmi3926":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["votes",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["3","None"]]}}},{"l":2,"f":[{"n":"main","v":[["votes",{"r":"1"}],["text","'{\\"3\\": null}'"]]}],"o":0},{"l":3,"o":12}],"out":"{'3': None}\\n"},"1r44boq2s":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"o":0,"b":1},{"l":3,"o":6}],"out":"BRRRR\\n"},"3b4to53y":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["f",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='s.json'…"}}},{"l":2,"o":0},{"l":1,"o":0},{"l":3,"f":[{"n":"main","v":[["f",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"TextIOWrapper","s":"_io.TextIOWrapper name='s.json'…"}}},{"l":4,"f":[{"n":"main","v":[["f",{"r":"2"}],["songs",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"list","i":["'Rain'","'Go'"]}}},{"l":3,"o":0},{"l":5,"o":5}],"out":"Rain\\n"},"b12fn9kk5x":["with open(\\"s.json\\", \\"x\\") as f:\\n    import json\\n    json.dump([\\"Rain\\", \\"Go\\"], f)\\nwith open(\\"s.json\\") as f:\\n    songs = json.load(f)\\nprint(songs[0])","with open(\\"s.json\\", \\"x\\") as f:\\n    import json\\n    json.dump([\\"Rain\\", \\"Go\\"], f)\\nwith open(\\"s.json\\") as f:\\n    songs = json.load(f)\\n    print(songs[0])"],"bpunvu4n":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["lines",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'what,eur'","'\\"Shirt, black\\",12'","'Badge,7'"]}}},{"l":4,"f":[{"n":"main","v":[["lines",{"r":"1"}],["total","0"]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["lines",{"r":"1"}],["total","0"],["row",{"r":"2"}]]}],"o":0,"t":[5,1],"b":1,"h":{"2":{"t":"dict","k":[["'what'","'Shirt, black'"],["'eur'","'12'"]]}}},{"l":6,"f":[{"n":"main","v":[["lines",{"r":"1"}],["total","12"],["row",{"r":"2"}]]}],"o":0,"t":[5,1]},{"l":5,"f":[{"n":"main","v":[["lines",{"r":"1"}],["total","12"],["row",{"r":"3"}]]}],"o":0,"t":[5,2],"b":1,"h":{"3":{"t":"dict","k":[["'what'","'Badge'"],["'eur'","'7'"]]}}},{"l":6,"f":[{"n":"main","v":[["lines",{"r":"1"}],["total","19"],["row",{"r":"3"}]]}],"o":0,"t":[5,2]},{"l":5,"o":0,"t":[5,2],"e":"exc","err":"StopIteration"},{"l":7,"o":3}],"out":"19\\n"},"fc1ml82z":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["text","'{\\"wind\\": 9, \\"rain\\": true}'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["text","'{\\"wind\\": 9, \\"rain\\": true}'"],["now",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"dict","k":[["'wind'","9"],["'rain'","True"]]}}},{"l":3,"o":0,"b":1},{"l":4,"o":9}],"out":"Umbrella\\n"},"qynstr2y":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["text","'{\\"wind\\": 9, \\"rain\\": true}'"]]}],"o":0},{"l":2,"o":0,"e":"exc","err":"AttributeError: 'str' object has no attribute 'read'"}],"out":"","err":"AttributeError: 'str' object has no attribute 'read'"}}`);export{u as default,f as traces};
