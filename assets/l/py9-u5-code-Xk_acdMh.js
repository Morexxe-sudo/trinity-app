import{J as n,K as e,M as a}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const t=`import pandas as pd
df = pd.DataFrame({
  "hut": ["Hill", "Bay", "Hill", "Dune"],
  "day": ["Mon", "Mon", "Tue", "Tue"],
  "mm": [30, 5, 12, None]})`,i=n("py9-u5-code","Work with Tables","P9.5",[e("All at Once","thermometer",1,"This is real NumPy. `c` is an array with temperatures in Celsius. Store them in Fahrenheit in `f`: °F = c × 9 / 5 + 32. You don’t need a loop.","f = c * 9 / 5 + 32","The formula is used for every value of the array. For a million values, the line stays the same.","Write the formula as if `c` was only one number.",{given:`import numpy as np
c = np.array([0, 10, 25, -5])`,then:"print(f)",tests:{"f.tolist()":"[32.0, 50.0, 77.0, 23.0]"},need:[{re:"\\bfor\\b",not:!0,say:"NumPy doesn’t need a loop here."},{re:"\\bc\\b",say:"Calculate with the array `c`."}],keys:["f","c","*","9","/","5","+","32"]}),e("Count the Wet Days","weather",1,"Write `wet(mm, limit)` for an array of numbers. It returns how many values are above the limit. Use a mask, not a loop.",`def wet(mm, limit):
    return int((mm > limit).sum())`,"`mm > limit` gives an array of True and False, and True counts as 1. `int` makes a normal number from the NumPy number.","`mm > limit` is the mask. What is the sum of True and False?",{given:"import numpy as np",then:"rain = np.array([0, 12, 3, 40, 12])",tests:{"wet(rain, 10)":"3","wet(rain, 40)":"0"},need:[{re:"\\bfor\\b",not:!0,say:"Use a mask: `mm > limit`."}],keys:["def","wet(mm, limit):","return","int(","(mm > limit)",".sum()",")","np.sum("]}),e("Rows with a Lot of Rain","table",1,"This is a real pandas table. Store all rows with more than 10 mm in `wet`.",'wet = df[df["mm"] > 10]',"The condition gives True or False for every row, and only the rows with True stay. They keep their old labels, 0 and 2.","Put the condition into the square brackets: `df[…]`.",{given:t,then:"print(wet)",tests:{"wet.index.tolist()":"[0, 2]",'wet["hut"].tolist()':"['Hill', 'Hill']"},keys:["wet","df[",'df["mm"]',"> 10","]"]}),e("The First Bar Chart","chart",1,"Draw a bar chart with real matplotlib: the names in `huts` and the numbers in `mm`. The title is `Rain in May`, and the text at the y-axis is `mm`. Press **Run** to see it.",`plt.bar(huts, mm)
plt.title("Rain in May")
plt.ylabel("mm")`,"Three lines, and everybody understands the table. Always write what the numbers mean and in which unit.","You need `plt.bar`, `plt.title` and `plt.ylabel`.",{given:`import matplotlib.pyplot as plt
huts = ["Hill", "Bay", "Dune"]
mm = [42, 5, 18]`,then:`ax = plt.gca()
plt.show()`,tests:{"[int(b.get_height()) for b in ax.patches]":"[42, 5, 18]","ax.get_title()":"'Rain in May'","ax.get_ylabel()":"'mm'"},keys:["plt.bar(","huts","mm","plt.title(",'"Rain in May"',"plt.ylabel(",'"mm"',")"]}),e("Read a File from Excel","csv",2,"Excel often writes `;` between the columns and a comma in the numbers. Write `load(text)`. It reads such a text with `pd.read_csv` and returns the table with real numbers in `mm`.",`def load(text):
    return pd.read_csv(
        StringIO(text), sep=";", decimal=",")`,"With the right settings, you get numbers that you can calculate with. Without them, everything would be text in one column.","`read_csv` has the arguments `sep` and `decimal`. `StringIO(text)` works like an open file.",{given:`from io import StringIO
import pandas as pd
file = """hut;mm
Hill;30,5
Bay;5
"""`,then:"print(load(file))",tests:{'load(file)["mm"].tolist()':"[30.5, 5.0]","load(file).columns.tolist()":"['hut', 'mm']"},keys:["def","load(text):","return","pd.read_csv(","StringIO(text)",'sep=";"','decimal=","',")"]}),e("Late Fees","coins",2,"The first 14 days are free. After that, each day costs 0.5. Add the column `fee` to `df`. Nobody has a fee below 0.",`late = df["days"] - 14
df["fee"] = late.clip(lower=0) * 0.5`,"`clip(lower=0)` changes every value below 0 into 0. The new column is calculated for all rows at once.","First calculate `days - 14`. Which values would be negative? `clip(lower=0)` repairs them.",{given:`import pandas as pd
df = pd.DataFrame({
  "title": ["Fog", "Soup", "Tea"],
  "days": [20, 3, 15]})`,then:"print(df)",tests:{'df["fee"].tolist()':"[3.0, 0.0, 0.5]",'df["days"].tolist()':"[20, 3, 15]"},keys:['df["fee"]','df["days"]',"late","- 14",".clip(lower=0)","* 0.5","np.maximum("]}),e("Clean the Table","sparkle",2,'Write `clean(df)`. It returns a new table: no spaces around `hut`, and the first letter big (`" hill"` becomes `"Hill"`). Rows without `mm` are gone. Then rows that are there twice are there only once. The old table must not change.',`def clean(df):
    new = df.dropna(subset=["mm"]).copy()
    names = new["hut"].str.strip()
    new["hut"] = names.str.capitalize()
    return new.drop_duplicates()`,'First make the texts equal, then remove the doubles. In the other order, `" hill"` and `"Hill"` would both stay.',"With `.str`, a text method works on the whole column: `.str.strip()`, `.str.capitalize()`.",{given:`import pandas as pd
raw = pd.DataFrame({
  "hut": [" hill", "Hill", "bay ", "Dune"],
  "mm": [30, 30, 5, None]})`,then:`done = clean(raw)
print(done)`,tests:{'done["hut"].tolist()':"['Hill', 'Bay']",'done["mm"].tolist()':"[30.0, 5.0]",'raw["hut"].tolist()':"[' hill', 'Hill', 'bay ', 'Dune']"},keys:["def","clean(df):","new","df.copy()",'.dropna(subset=["mm"])','new["hut"]',".str.strip()",".str.capitalize()",".drop_duplicates()","return"]}),e("Mean per Hut","scales",2,"Write `means(df)`. It returns the mean of `mm` for each hut, sorted from the biggest to the smallest. Huts without any known value come last.",`def means(df):
    m = df.groupby("hut")["mm"].mean()
    return m.sort_values(ascending=False)`,"`mean` ignores missing values. *Dune* has no known value, so its mean is `NaN`, and `sort_values` puts `NaN` at the end.",'Three steps: `groupby("hut")`, the mean of `["mm"]`, then `sort_values`.',{given:t,then:`m = means(df)
print(m)`,tests:{"m.index.tolist()":"['Hill', 'Bay', 'Dune']","m.dropna().tolist()":"[21.0, 5.0]"},keys:["def","means(df):",'df.groupby("hut")','["mm"]',".mean()",".sort_values(","ascending=False)","return"]}),e("Join Two Tables","linked",2,"`boss` says who works in which hut. Store a table in `full` with all rows of `df` and the column `who`. Rows of a hut without a boss must stay, with a missing value.",'full = df.merge(boss, on="hut", how="left")','This is the `LEFT JOIN` from SQL. Without `how="left"`, the row of *Dune* would disappear without any message.',"`df.merge(…)` needs the other table, the common column (`on`), and `how`.",{given:t+`
boss = pd.DataFrame({
  "hut": ["Hill", "Bay"],
  "who": ["Edda", "Kofi"]})`,then:"print(full)",tests:{"len(full)":"4",'full["who"].fillna("-").tolist()':"['Edda', 'Kofi', 'Edda', '-']"},keys:["full","df.merge(","boss",'on="hut"','how="left"',")"]}),e("Two Lines in One Chart","chart",2,"Draw two lines into one chart: the day on the x-axis, and one line for `hill` and one for `bay`. The labels are `Hill` and `Bay`, and the chart shows a legend.",`plt.plot(days, hill, label="Hill")
plt.plot(days, bay, label="Bay")
plt.legend()`,"Every `plot` before `show` goes into the same chart. The labels appear only if you call `legend()`.",'Call `plt.plot` two times, each time with `label="…"`.',{given:`import matplotlib.pyplot as plt
days = [1, 2, 3, 4]
hill = [30, 12, 0, 8]
bay = [5, 9, 2, 1]`,then:`ax = plt.gca()
plt.show()`,tests:{"[l.get_label() for l in ax.lines]":"['Hill', 'Bay']","[l.get_ydata().tolist() for l in ax.lines]":"[[30, 12, 0, 8], [5, 9, 2, 1]]","ax.get_legend() is not None":"True"},keys:["plt.plot(","days","hill","bay",'label="Hill"','label="Bay"',"plt.legend()",")"]}),a("A Missing Value Is Not Zero",2,"`mean(rows)` should ignore missing values (`None`). For 10, `None` and 20, the average is 15, but the program says 10.",`def mean(rows):
    values = [r or 0 for r in rows]
    return sum(values) / len(values)`,`def mean(rows):
    values = [r for r in rows if r is not None]
    return sum(values) / len(values)`,"Unknown isn’t 0. Pandas ignores missing values in `mean()`, too. And a real 0 must stay in the list, so ask `is not None`.","Leave the missing values out. But a real 0 must be counted.",{tests:{"mean([10, None, 20])":"15.0","mean([0, None, 4])":"2.0"}}),a("Two Conditions",2,"`wet` should contain the rows of `Hill` with more than 20 mm. But pandas stops: `The truth value of a Series is ambiguous`.",'wet = df[df["mm"] > 20 and df["hut"] == "Hill"]','wet = df[(df["mm"] > 20) & (df["hut"] == "Hill")]',"`and` wants one True or False, but a column has many. `&` compares row by row, and each condition needs its own brackets.","Which sign joins two masks? And what does every condition need around it?",{given:`import pandas as pd
df = pd.DataFrame({
  "hut": ["Hill", "Bay", "Hill"],
  "mm": [30, 50, 12]})`,then:"print(wet)",tests:{"wet.index.tolist()":"[0]"}}),e("Days and Huts","table",3,"Write `board(df)`. It returns a table with one row for each day and one column for each hut. The cells contain the **sum** of `mm`, and 0 if there is nothing.",`def board(df):
    return df.pivot_table(
        index="day", columns="hut",
        values="mm", aggfunc="sum",
        fill_value=0)`,"A pivot table turns a long list into a table that people can read. Excel has the same tool.","`pivot_table` needs `index`, `columns`, `values`, `aggfunc` and `fill_value`.",{given:`import pandas as pd
raw = pd.DataFrame({
  "day": ["Mon", "Mon", "Mon", "Tue"],
  "hut": ["Hill", "Bay", "Hill", "Bay"],
  "mm": [30, 5, 2, 7]})`,then:`b = board(raw)
print(b)`,tests:{'b["Hill"].tolist()':"[32, 0]","b.columns.tolist()":"['Bay', 'Hill']"},keys:["def","board(df):","return","df.pivot_table(",'index="day"','columns="hut"','values="mm"','aggfunc="sum"',"fill_value=0",")"]}),e("From Table to Chart","monitor",3,"Write `draw(df)`. It draws a **horizontal** bar chart with the total `mm` for each hut. The biggest bar is at the top. The title is `Rain: 47 mm`, with the real sum of all huts as a whole number.",`def draw(df):
    total = df.groupby("hut")["mm"].sum()
    total = total.sort_values()
    plt.barh(total.index, total)
    plt.title(f"Rain: {total.sum():.0f} mm")`,"matplotlib draws horizontal bars from the bottom to the top. So the biggest value must be the last one: `sort_values()` without `ascending=False`.","`plt.barh(names, values)` draws from the bottom to the top. In which order must the values be?",{given:t+`
import matplotlib.pyplot as plt`,then:`draw(df)
ax = plt.gca()
plt.show()`,tests:{"[int(b.get_width()) for b in ax.patches]":"[0, 5, 42]","ax.get_title()":"'Rain: 47 mm'","[t.get_text() for t in ax.get_yticklabels()]":"['Dune', 'Bay', 'Hill']"},keys:["def","draw(df):","total",'df.groupby("hut")','["mm"]',".sum()",".sort_values()","plt.barh(","total.index","plt.title(",'f"Rain: {total.sum():.0f} mm"']}),a("The Change That Didn’t Happen",3,"All values of `Bay` should become 0. But the table doesn’t change. Repair it with `loc`.",'df[df["hut"] == "Bay"]["mm"] = 0','df.loc[df["hut"] == "Bay", "mm"] = 0',"`df[…]` gives you a new table, and only this copy was changed. `loc[rows, column]` changes the real table in one step.","`df.loc[which rows, which column] = 0`.",{given:`import pandas as pd
df = pd.DataFrame({
  "hut": ["Hill", "Bay", "Hill"],
  "mm": [30, 50, 12]})`,then:"print(df)",tests:{'df["mm"].tolist()':"[30, 0, 12]"},need:[{re:"loc",say:'Use `df.loc[…, "mm"]`.'}]})]),r=JSON.parse('{"1eok64w2s":{"steps":[{"l":0,"f":[{"n":"main","v":[["mean",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"mean"}}}],"out":""}}');export{i as default,r as traces};
