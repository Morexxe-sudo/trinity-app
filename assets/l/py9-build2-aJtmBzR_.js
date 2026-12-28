import{F as e,G as t}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const o=e("py9-build2","The Rain Report","chart","P9.5",`from io import StringIO
import matplotlib.pyplot as plt
import pandas as pd

FILE = """day;hut;mm
2026-05-01;Hill;30,5
2026-05-01; bay ;5
2026-05-02;hill;12
2026-05-02;Bay;x
2026-05-02;Dune;8,5
2026-05-02;Dune;8,5
2026-05-03;Hill;0
2026-05-03;Bay;21
"""`,[t("Read the Messy File","Three huts sent their rain in one file, and it is messy. You work with real pandas. Write `load(text)`: it reads the text with `;` between the columns. Then `mm` becomes a column of numbers: `30,5` is 30.5, and texts like `x` become `NaN`.",`def load(text):
    df = pd.read_csv(StringIO(text), sep=";")
    mm = df["mm"].str.replace(",", ".")
    df["mm"] = pd.to_numeric(mm, errors="coerce")
    return df`,'Because of the one `x`, pandas read the whole column as text. So `decimal=","` alone isn’t enough here.','First replace the comma with `.str.replace(",", ".")`. Then `pd.to_numeric(…, errors="coerce")`.',{then:`raw = load(FILE)
print(raw)`,tests:{'len(raw), int(raw["mm"].isna().sum())':"(8, 1)",'float(raw["mm"].max())':"30.5"},keys:["def","load(text):","df","pd.read_csv(","StringIO(text)",'sep=";"',")",'df["mm"]','.str.replace(",", ".")',"pd.to_numeric(",'errors="coerce"',"return df"]}),t("Clean It","Write `clean(df)`. It returns a **new** table: hut names without spaces and with a big first letter, no rows without `mm`, and no rows that are there twice. The rows are numbered from 0 again (`reset_index(drop=True)`).",`def clean(df):
    new = df.copy()
    new["hut"] = new["hut"].str.strip().str.capitalize()
    new = new.dropna(subset=["mm"]).drop_duplicates()
    return new.reset_index(drop=True)`,"Every step is one line, and each line says what it does. The raw table stays as it was, so you can always look at it again.","Work on `df.copy()`. The methods are `.str.strip()`, `.str.capitalize()`, `.dropna(…)` and `.drop_duplicates()`.",{then:`raw = load(FILE)
df = clean(raw)
print(df)`,tests:{'df["hut"].tolist()':"['Hill', 'Bay', 'Hill', 'Dune', 'Hill', 'Bay']","df.index.tolist()":"[0, 1, 2, 3, 4, 5]",'len(raw), raw["hut"][1]':"(8, ' bay ')"},keys:["def","clean(df):","new","df.copy()",'new["hut"]',".str.strip()",".str.capitalize()",'.dropna(subset=["mm"])',".drop_duplicates()","return",".reset_index(drop=True)"]}),t("A Row for Each Hut","Write `per_hut(df)`. It returns a table with one row for each hut and the columns `total` (the sum of `mm`) and `days` (how many values there are). The hut with the most rain comes first.",`def per_hut(df):
    g = df.groupby("hut")["mm"]
    t = g.agg(total="sum", days="count")
    return t.sort_values("total", ascending=False)`,"With `agg`, you calculate several numbers at once and choose the names of the new columns.",'`df.groupby("hut")["mm"].agg(total="sum", days="count")`, and then sort.',{then:`t = per_hut(clean(load(FILE)))
print(t)`,tests:{"t.index.tolist()":"['Hill', 'Bay', 'Dune']",'t["total"].tolist()':"[42.5, 26.0, 8.5]",'t["days"].tolist()':"[3, 2, 1]"},keys:["def","per_hut(df):",'df.groupby("hut")','["mm"]',".agg(",'total="sum"','days="count"',")",".sort_values(",'"total"',"ascending=False","return"]}),t("The Wettest Day","Write `wettest(df)`. It returns a text about the row with the most rain, like `Hill on 2026-05-01: 30.5 mm`.",`def wettest(df):
    r = df.loc[df["mm"].idxmax()]
    return f"{r['hut']} on {r['day']}: {r['mm']} mm"`,"`max()` gives the biggest value, and `idxmax()` gives the **label** of its row. With `loc`, you get the whole row.",'`df["mm"].idxmax()` is the label of the row. Use it with `df.loc[…]`.',{then:"df = clean(load(FILE))",tests:{"wettest(df)":"'Hill on 2026-05-01: 30.5 mm'",'wettest(df[df["hut"] == "Bay"])':"'Bay on 2026-05-03: 21.0 mm'"},keys:["def","wettest(df):","r","df.loc[",'df["mm"].idxmax()',"]","return",`f"{r['hut']} on {r['day']}: {r['mm']} mm"`]}),t("The First Chart","Write `bars(ax, df)`. It draws the totals from `per_hut` as bars into `ax`. The title is `Rain per hut`, and the text at the y-axis is `mm`.",`def bars(ax, df):
    t = per_hut(df)
    ax.bar(t.index, t["total"])
    ax.set_title("Rain per hut")
    ax.set_ylabel("mm")`,"The function gets `ax` and doesn’t create a figure itself. So you can put several charts next to each other.","Get the table from `per_hut(df)`. The names are in its `index`.",{then:`df = clean(load(FILE))
fig, ax = plt.subplots()
bars(ax, df)
plt.show()`,tests:{"[float(b.get_height()) for b in ax.patches]":"[42.5, 26.0, 8.5]","ax.get_title(), ax.get_ylabel()":"('Rain per hut', 'mm')"},keys:["def","bars(ax, df):","t","per_hut(df)","ax.bar(","t.index",'t["total"]',")","ax.set_title(",'"Rain per hut"',"ax.set_ylabel(",'"mm"']}),t("Day by Day","Write `lines(ax, df)`. It draws one line for each hut: the days on the x-axis, and `mm` on the y-axis. Every line has a label with the name of the hut, and the chart has a legend. The title is `Day by day`.",`def lines(ax, df):
    for hut, part in df.groupby("hut"):
        ax.plot(part["day"], part["mm"], "o-",
                label=hut)
    ax.set_title("Day by day")
    ax.legend()`,'A loop over `groupby` gives you the name and the rows of each group. `"o-"` also draws a point for each value, so a hut with only one day is visible, too.','`for hut, part in df.groupby("hut"):` and in the loop `ax.plot(…, label=hut)`.',{then:`df = clean(load(FILE))
fig, ax = plt.subplots()
lines(ax, df)
plt.show()`,tests:{"[l.get_label() for l in ax.lines]":"['Bay', 'Dune', 'Hill']","[len(l.get_xdata()) for l in ax.lines]":"[2, 1, 3]","ax.get_legend() is not None, ax.get_title()":"(True, 'Day by day')"},keys:["def","lines(ax, df):","for hut, part in",'df.groupby("hut"):',"ax.plot(",'part["day"]','part["mm"]','"o-"',"label=hut",")","ax.set_title(",'"Day by day"',"ax.legend()"]}),t("The Whole Report","Write `report(text)`. It loads and cleans the data, prints the table from `per_hut` and the line from `wettest`, and shows both charts below each other in **one** picture: `plt.subplots(2, 1)`.",`def report(text):
    df = clean(load(text))
    print(per_hut(df))
    print(wettest(df))
    fig, (top, below) = plt.subplots(
        2, 1, figsize=(5, 6), layout="tight")
    bars(top, df)
    lines(below, df)
    plt.show()`,"A messy file goes in, and a clear report comes out. Next month you change only the file. In the playground, you can put your own data into `FILE`.","`plt.subplots(2, 1)` gives a figure and two axes: `fig, (top, below) = …`.",{play:"report(FILE)",then:`shown = []
real = plt.show
plt.show = lambda: (shown.append(
    [a.get_title() for a in plt.gcf().axes]), real())
report(FILE)`,tests:{shown:"[['Rain per hut', 'Day by day']]"},keys:["def","report(text):","df","clean(load(text))","print(","per_hut(df)","wettest(df)",")","fig, (top, below)","plt.subplots(","2, 1",'layout="tight"',"bars(top, df)","lines(below, df)","plt.show()"]})]),s=JSON.parse("{}");export{o as default,s as traces};
