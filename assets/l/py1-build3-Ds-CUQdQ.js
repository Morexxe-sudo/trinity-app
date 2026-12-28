import{F as n,G as e}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const r=n("py1-build3","The Trip Planner","car","P1.4","",[e("Who Goes Where?",'Your first big program: it plans a trip by car. `input("Your name? ")` shows the question, waits, and gives you the answer as a text. Ask `Your name? ` and `Where to? `. People type carelessly, like `ANA` or ` new york `, so remove the spaces at both ends, and begin each word with a capital letter. Then print for example `Ana, you go to New York.`',`name = input("Your name? ").strip().title()
place = input("Where to? ").strip().title()
print(f"{name}, you go to {place}.")`,"`strip()` removes the spaces and `title()` repairs the capitals. Methods work one after the other, from left to right.","`input(…).strip().title()`. For the last line, use an f-string with two holes.",{typed:["ANA"," new york "],out:`Your name? ANA
Where to?  new york 
Ana, you go to New York.`,keys:["name","place","=",'input("Your name? ")','input("Where to? ")',".strip()",".title()","print(",'f"{name}, you go to {place}."',")"]}),e("How Long Does It Take?","Ask `How many km? `. The car drives 80 km in one hour. Calculate the whole minutes in `minutes`: `km * 60 // 80`. Then print them as hours and minutes, like `2 h 52 min`.",`km = int(input("How many km? "))
minutes = km * 60 // 80
print(f"{minutes // 60} h {minutes % 60} min")`,"172 minutes: `//` counts the full hours (2), and `%` keeps the rest (52).","`input` gives a text, so make a number out of it with `int`. How many full hours are in 172 minutes?",{typed:["ANA"," new york ","230"],out:`Your name? ANA
Where to?  new york 
Ana, you go to New York.
How many km? 230
2 h 52 min`,tests:{minutes:"172"},keys:["km","minutes","=","int(",'input("How many km? ")',"km * 60","// 80","print(",'f"{minutes // 60} h {minutes % 60} min"',")"]}),e("What Does It Cost?","For 100 km, the car needs 6 litres of petrol, and one litre costs 175 cents. Calculate the price for all `km` kilometres in **cents**, as a whole number, and store it in `cents`. Then print it in euros with two digits after the point, like `Petrol: 24.15`.",`cents = km * 6 * 175 // 100
print(f"Petrol: {cents / 100:.2f}")`,"Money is counted in whole cents, so nothing gets lost. You divide by 100 only for the person who reads it.","`km * 6 * 175 // 100` is the price in cents. For the output: `{cents / 100:.2f}`.",{typed:["ANA"," new york ","230"],out:`Your name? ANA
Where to?  new york 
Ana, you go to New York.
How many km? 230
2 h 52 min
Petrol: 24.15`,tests:{cents:"2415"},keys:["cents","=","km * 6 * 175","// 100","print(",'f"Petrol: {cents / 100:.2f}"',")"]}),e("Split It","Ask `How many people? `, and split the price. Store in `each` how many **whole cents** each one pays, and print for example `Each one pays 6.03`. If some cents are left over, print one more line, like `3 cents are left over`. If nothing is left, don’t print this line.",`people = int(input("How many people? "))
each = cents // people
rest = cents % people
print(f"Each one pays {each / 100:.2f}")
if rest:
    print(f"{rest} cents are left over")`,"4 × 603 cents are 2412, so 3 cents are missing. A good program tells you, and doesn’t hide them.","`//` for the share, `%` for the rest. Then `if` there is a rest: 0 counts as false.",{typed:["ANA"," new york ","230","4"],out:`Your name? ANA
Where to?  new york 
Ana, you go to New York.
How many km? 230
2 h 52 min
Petrol: 24.15
How many people? 4
Each one pays 6.03
3 cents are left over`,tests:{each:"603"},keys:["people","each","rest","=","int(",'input("How many people? ")',"cents // people","cents % people","print(",'f"Each one pays {each / 100:.2f}"',"if",":",'f"{rest} cents are left over"',")"]}),e("What Do You Pack?","Ask `How many degrees? `. From 25 degrees on, you need `sun cream`, from 15 on `a jumper`, from 0 on `a coat`, and below that `gloves`. Print for example `Don't forget a coat!`",`degrees = int(input("How many degrees? "))
if degrees >= 25:
    pack = "sun cream"
elif degrees >= 15:
    pack = "a jumper"
elif degrees >= 0:
    pack = "a coat"
else:
    pack = "gloves"
print(f"Don't forget {pack}!")`,"Only the first true branch runs. So `elif degrees >= 15` doesn’t have to say “and less than 25” again.","Begin with the largest number. Store the thing in a variable, and print only once at the end.",{typed:["ANA"," new york ","230","4","14"],out:`Your name? ANA
Where to?  new york 
Ana, you go to New York.
How many km? 230
2 h 52 min
Petrol: 24.15
How many people? 4
Each one pays 6.03
3 cents are left over
How many degrees? 14
Don't forget a coat!`,keys:["degrees","pack","=","int(",'input("How many degrees? ")',"if","elif","else:",">= 25:",">= 15:",">= 0:",'"sun cream"','"a jumper"','"a coat"','"gloves"',"print(",`f"Don't forget {pack}!"`,")"]}),e("The Ticket",`Print a ticket that is 24 characters wide:
1. A line of 24 \`=\`.
2. The name on the left and the place on the right, 12 places for each.
3. The kilometres on the right, with \` km\` behind them.
4. What each one pays, on the right, with two digits after the point.
5. The line again.`,`line = "=" * 24
print(line)
print(f"{name:<12}{place:>12}")
print(f"{km:>21} km")
print(f"{each / 100:>24.2f}")
print(line)`,"Your first big program is ready, and everything in it is yours: questions, calculations, decisions and a nice output. Next, you will learn loops, and then your programs can do things again and again.","`{name:<12}` puts it on the left in 12 places, and `{place:>12}` on the right. ` km` needs 3 places, so 21 are left for the number.",{typed:["ANA"," new york ","230","4","14"],out:`Your name? ANA
Where to?  new york 
Ana, you go to New York.
How many km? 230
2 h 52 min
Petrol: 24.15
How many people? 4
Each one pays 6.03
3 cents are left over
How many degrees? 14
Don't forget a coat!
========================
Ana             New York
                  230 km
                    6.03
========================`,keys:["line","=",'"="',"* 24","print(",'f"{name:<12}{place:>12}"','f"{km:>21} km"','f"{each / 100:>24.2f}"',")"]})]),m=JSON.parse(`{"12aa5mb8p":{"steps":[{"l":0,"f":[{"n":"main","v":[["name","'Ana'"]]}],"o":15},{"l":1,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"]]}],"o":36},{"l":2,"o":61},{"l":4,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"]]}],"o":78},{"l":5,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"]]}],"o":78},{"l":6,"o":89},{"l":8,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"]]}],"o":89},{"l":9,"o":103}],"out":"Your name? ANA\\nWhere to?  new york \\nAna, you go to New York.\\nHow many km? 230\\n2 h 52 min\\nPetrol: 24.15\\n"},"1j9h4yng":{"steps":[{"l":0,"f":[{"n":"main","v":[["name","'Ana'"]]}],"o":15},{"l":1,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"]]}],"o":36},{"l":2,"o":61},{"l":4,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"]]}],"o":78},{"l":5,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"]]}],"o":78},{"l":6,"o":89},{"l":8,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"]]}],"o":89},{"l":9,"o":103},{"l":11,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"],["people","4"]]}],"o":122},{"l":12,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"],["people","4"],["each","603"]]}],"o":122},{"l":13,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"],["people","4"],["each","603"],["rest","3"]]}],"o":122},{"l":14,"o":141},{"l":15,"o":141,"b":1},{"l":16,"o":163},{"l":18,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"],["people","4"],["each","603"],["rest","3"],["degrees","14"]]}],"o":184},{"l":19,"o":184,"b":0},{"l":21,"o":184,"b":0},{"l":23,"o":184,"b":1},{"l":24,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"],["people","4"],["each","603"],["rest","3"],["degrees","14"],["pack","'a coat'"]]}],"o":184},{"l":27,"o":205},{"l":29,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"],["people","4"],["each","603"],["rest","3"],["degrees","14"],["pack","'a coat'"],["line","'========================'"]]}],"o":205},{"l":30,"o":230},{"l":31,"o":255},{"l":32,"o":280},{"l":33,"o":305},{"l":34,"o":330}],"out":"Your name? ANA\\nWhere to?  new york \\nAna, you go to New York.\\nHow many km? 230\\n2 h 52 min\\nPetrol: 24.15\\nHow many people? 4\\nEach one pays 6.03\\n3 cents are left over\\nHow many degrees? 14\\nDon't forget a coat!\\n========================\\nAna             New York\\n                  230 km\\n                    6.03\\n========================\\n"},"1jdq1826w":{"steps":[{"l":0,"f":[{"n":"main","v":[["name","'Ana'"]]}],"o":15},{"l":1,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"]]}],"o":36},{"l":2,"o":61},{"l":4,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"]]}],"o":78},{"l":5,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"]]}],"o":78},{"l":6,"o":89}],"out":"Your name? ANA\\nWhere to?  new york \\nAna, you go to New York.\\nHow many km? 230\\n2 h 52 min\\n"},"1l7izd5dp":{"steps":[{"l":0,"f":[{"n":"main","v":[["name","'Ana'"]]}],"o":15},{"l":1,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"]]}],"o":36},{"l":2,"o":61},{"l":4,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"]]}],"o":78},{"l":5,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"]]}],"o":78},{"l":6,"o":89},{"l":8,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"]]}],"o":89},{"l":9,"o":103},{"l":11,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"],["people","4"]]}],"o":122},{"l":12,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"],["people","4"],["each","603"]]}],"o":122},{"l":13,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"],["people","4"],["each","603"],["rest","3"]]}],"o":122},{"l":14,"o":141},{"l":15,"o":141,"b":1},{"l":16,"o":163}],"out":"Your name? ANA\\nWhere to?  new york \\nAna, you go to New York.\\nHow many km? 230\\n2 h 52 min\\nPetrol: 24.15\\nHow many people? 4\\nEach one pays 6.03\\n3 cents are left over\\n"},"f6txw63v":{"steps":[{"l":0,"f":[{"n":"main","v":[["name","'Ana'"]]}],"o":15},{"l":1,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"]]}],"o":36},{"l":2,"o":61}],"out":"Your name? ANA\\nWhere to?  new york \\nAna, you go to New York.\\n"},"tyqpu4jz":{"steps":[{"l":0,"f":[{"n":"main","v":[["name","'Ana'"]]}],"o":15},{"l":1,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"]]}],"o":36},{"l":2,"o":61},{"l":4,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"]]}],"o":78},{"l":5,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"]]}],"o":78},{"l":6,"o":89},{"l":8,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"]]}],"o":89},{"l":9,"o":103},{"l":11,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"],["people","4"]]}],"o":122},{"l":12,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"],["people","4"],["each","603"]]}],"o":122},{"l":13,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"],["people","4"],["each","603"],["rest","3"]]}],"o":122},{"l":14,"o":141},{"l":15,"o":141,"b":1},{"l":16,"o":163},{"l":18,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"],["people","4"],["each","603"],["rest","3"],["degrees","14"]]}],"o":184},{"l":19,"o":184,"b":0},{"l":21,"o":184,"b":0},{"l":23,"o":184,"b":1},{"l":24,"f":[{"n":"main","v":[["name","'Ana'"],["place","'New York'"],["km","230"],["minutes","172"],["cents","2415"],["people","4"],["each","603"],["rest","3"],["degrees","14"],["pack","'a coat'"]]}],"o":184},{"l":27,"o":205}],"out":"Your name? ANA\\nWhere to?  new york \\nAna, you go to New York.\\nHow many km? 230\\n2 h 52 min\\nPetrol: 24.15\\nHow many people? 4\\nEach one pays 6.03\\n3 cents are left over\\nHow many degrees? 14\\nDon't forget a coat!\\n"}}`);export{r as default,m as traces};
