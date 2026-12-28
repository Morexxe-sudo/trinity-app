import{J as b,K as n,M as a,e as l,k as E}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const o=`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE songs(
  title, band, year, plays);
INSERT INTO songs VALUES
('Rain','Moss',2019,40),
('Ash','Fern',2024,95),
('Go','Moss',2024,70),
('Hum','Dot',NULL,5),
('Sea','Fern',2021,20);""")`,i=`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE bands(id, name, city);
CREATE TABLE songs(title, band_id);
INSERT INTO bands VALUES
(1,'Moss','Oslo'),(2,'Fern','Bonn'),
(3,'Dot','Rome');
INSERT INTO songs VALUES
('Rain',1),('Go',1),('Ash',2);""")`,s=l(["title","band","year","plays"],["Rain","Moss","2019","40"],["Ash","Fern","2024","95"],["Go","Moss","2024","70"],["Hum","Dot","NULL","5"],["Sea","Fern","2021","20"]),r=E({...l(["bands: id","name","city"],["1","Moss","Oslo"],["2","Fern","Bonn"],["3","Dot","Rome"])},l(["songs: title","band_id"],["Rain","1"],["Go","1"],["Ash","2"])),t={starter:`sql = """

"""`,then:`rows = db.execute(sql).fetchall()
for row in rows:
    print(row)`},e=["SELECT","FROM","songs","WHERE","ORDER BY","'"],m=b("py9-u1-code","SQL","P9.1",[n("Songs of One Band","guitar",1,"Write the query: all titles of the band `Moss`, in alphabetical order.",`sql = """
SELECT title FROM songs
WHERE band = 'Moss'
ORDER BY title
"""`,"Which column, from which table, which rows, in which order.","A text stands in single quotes, and you compare with one `=`.",{v:s,given:o,...t,tests:{rows:"[('Go',), ('Rain',)]"},keys:[...e,"title","band","="]}),n("The Two Most Played","chart",1,"Write the query: `title` and `plays` of the two songs with the most plays, the highest number first.",`sql = """
SELECT title, plays FROM songs
ORDER BY plays DESC
LIMIT 2
"""`,"`DESC` puts the biggest first, and `LIMIT` takes only two rows.","Sort from big to small, then take only two.",{v:s,given:o,...t,tests:{rows:"[('Ash', 95), ('Go', 70)]"},keys:[...e,"title, plays","DESC","LIMIT 2"]}),n("Year Unknown","magnifier",1,"Write the query: the titles of all songs without a year.",`sql = """
SELECT title FROM songs
WHERE year IS NULL
"""`,"`year = NULL` is never true, so it would find nothing. There is a special form for this test.","A missing value is `NULL`. Does `= NULL` ever find something?",{v:s,given:o,...t,tests:{rows:"[('Hum',)]"},keys:[...e,"title","year","IS NULL"]}),n("Plays per Band","speaker",2,"Write the query: every `band` with the sum of its plays, the biggest sum first.",`sql = """
SELECT band, SUM(plays) AS total
FROM songs
GROUP BY band
ORDER BY total DESC
"""`,"You get one row for each band. With `AS`, the sum has a name that you can sort by.","Make one group for each band. What do you calculate for each group?",{v:s,given:o,...t,tests:{rows:"[('Fern', 115), ('Moss', 110), ('Dot', 5)]"},keys:[...e,"band","SUM(plays)","AS","GROUP BY","DESC"]}),n("Radio Day","antenna",2,"The radio played every song of `Moss` ten times today. Write the command that adds 10 to `plays` for these songs only.",`sql = """
UPDATE songs SET plays = plays + 10
WHERE band = 'Moss'
"""`,"The new value can use the old one. Without the `WHERE`, every song would get ten more.","`UPDATE` table `SET` column = new value. And which rows?",{v:s,given:o,starter:`sql = """

"""`,then:`db.execute(sql)
q = """SELECT title, plays FROM songs
       ORDER BY plays"""
rows = db.execute(q).fetchall()`,tests:{rows:"[('Hum', 5), ('Sea', 20), ('Rain', 50), ('Go', 80), ('Ash', 95)]"},keys:["UPDATE","songs","SET","plays","+ 10","WHERE","band","=","'Moss'"]}),n("Where Does It Come From","signpost",2,"Now there are two tables. Write the query: every song `title` with the `city` of its band, sorted by title.",`sql = """
SELECT s.title, b.city
FROM songs AS s
JOIN bands AS b ON b.id = s.band_id
ORDER BY s.title
"""`,"`ON` says which rows belong together: the `id` of the band and the `band_id` of the song.","`JOIN` the second table, and say with `ON` which columns must be equal.",{v:r,given:i,...t,tests:{rows:"[('Ash', 'Bonn'), ('Go', 'Oslo'), ('Rain', 'Oslo')]"},keys:["SELECT","FROM","songs","JOIN","bands","AS","ON","b.id","s.band_id","s.title","b.city","ORDER BY"]}),a("Nobody Is Equal to NULL",2,"The query should find all books that nobody has. But it finds none.",`q = """SELECT title FROM books
       WHERE who = NULL"""`,`q = """SELECT title FROM books
       WHERE who IS NULL"""`,"`NULL` means “unknown”, and nothing is equal to unknown, not even `NULL` itself. SQL has the words `IS NULL` for that.","How do you ask for a missing value in SQL?",{given:`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE books(title, who);
INSERT INTO books VALUES
('Fog','Bo'),('Tea',NULL);""")`,tests:{"db.execute(q).fetchall()":"[('Tea',)]"}}),a("Every Book Got the Same Reader",2,"Only the book `Tea` should go to `Ida`. But after this, Ida has all the books. Repair the query.",`db.execute("""UPDATE books
    SET who = 'Ida'""")`,`db.execute("""UPDATE books
    SET who = 'Ida'
    WHERE title = 'Tea'""")`,"Without a `WHERE`, an `UPDATE` changes every row, and `DELETE` removes every row. So write the `WHERE` first, and test it with a `SELECT`.","Which part says which rows you mean?",{given:`import sqlite3
db = sqlite3.connect(":memory:")
db.executescript("""
CREATE TABLE books(title, who);
INSERT INTO books VALUES
('Fog','Bo'),('Tea',NULL);""")`,tests:{'db.execute("SELECT * FROM books").fetchall()':"[('Fog', 'Bo'), ('Tea', 'Ida')]"}}),n("Nothing Yet","users",3,"Write the query: the `name` of every band that has **no** song.",`sql = """
SELECT b.name FROM bands AS b
LEFT JOIN songs AS s
  ON s.band_id = b.id
WHERE s.title IS NULL
"""`,"`LEFT JOIN` keeps all bands. A band without a song has `NULL` in the columns of the second table, and you choose exactly these rows.","A normal `JOIN` leaves out bands without a song. Which join keeps them? What stands in the empty columns?",{v:r,given:i,...t,tests:{rows:"[('Dot',)]"},keys:["SELECT","FROM","bands","LEFT JOIN","songs","AS","ON","b.id","s.band_id","b.name","WHERE","s.title","IS NULL"]}),n("Busy Bands","amp",3,"Write the query: only bands with **at least two songs** that have a known year. Show `band`, the number of these songs, and their average plays, sorted by band.",`sql = """
SELECT band, COUNT(*), AVG(plays)
FROM songs
WHERE year IS NOT NULL
GROUP BY band
HAVING COUNT(*) >= 2
ORDER BY band
"""`,"`WHERE` looks at single rows, before there are groups. `HAVING` looks at the finished groups.","One condition is about single rows, the other one about groups. They need different words.",{v:s,given:o,...t,tests:{rows:"[('Fern', 2, 57.5), ('Moss', 2, 55.0)]"},keys:[...e,"band","COUNT(*)","AVG(plays)","IS NOT NULL","GROUP BY","HAVING",">= 2"]})]),S=JSON.parse(`{"1dhj40wb7":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":11,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","\\"\\\\nSELECT title FROM songs\\\\nWHERE ba…\\""]]}],"o":0},{"l":16,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","\\"\\\\nSELECT title FROM songs\\\\nWHERE ba…\\""],["rows",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[{"r":"3"},{"r":"4"}]},"3":{"t":"tuple","i":["'Go'"]},"4":{"t":"tuple","i":["'Rain'"]}}},{"l":17,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","\\"\\\\nSELECT title FROM songs\\\\nWHERE ba…\\""],["rows",{"r":"2"}],["row",{"r":"3"}]]}],"o":0,"t":[17,1],"b":1},{"l":18,"o":8,"t":[17,1]},{"l":17,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","\\"\\\\nSELECT title FROM songs\\\\nWHERE ba…\\""],["rows",{"r":"2"}],["row",{"r":"4"}]]}],"o":8,"t":[17,2],"b":1},{"l":18,"o":18,"t":[17,2]},{"l":17,"o":18,"b":0}],"out":"('Go',)\\n('Rain',)\\n"},"1nev2cict":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":11,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT band, COUNT(*), AVG(plays)…'"]]}],"o":0},{"l":19,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT band, COUNT(*), AVG(plays)…'"],["rows",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[{"r":"3"},{"r":"4"}]},"3":{"t":"tuple","i":["'Fern'","2","57.5"]},"4":{"t":"tuple","i":["'Moss'","2","55.0"]}}},{"l":20,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT band, COUNT(*), AVG(plays)…'"],["rows",{"r":"2"}],["row",{"r":"3"}]]}],"o":0,"t":[20,1],"b":1},{"l":21,"o":18,"t":[20,1]},{"l":20,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT band, COUNT(*), AVG(plays)…'"],["rows",{"r":"2"}],["row",{"r":"4"}]]}],"o":18,"t":[20,2],"b":1},{"l":21,"o":36,"t":[20,2]},{"l":20,"o":36,"b":0}],"out":"('Fern', 2, 57.5)\\n('Moss', 2, 55.0)\\n"},"1wpna2ycd":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":11,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","\\"\\\\nUPDATE songs SET plays = plays + …\\""]]}],"o":0},{"l":15,"o":0},{"l":16,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","\\"\\\\nUPDATE songs SET plays = plays + …\\""],["q","'SELECT title, plays FROM songs\\\\n   …'"]]}],"o":0},{"l":18,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","\\"\\\\nUPDATE songs SET plays = plays + …\\""],["q","'SELECT title, plays FROM songs\\\\n   …'"],["rows",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[{"r":"3"},{"r":"4"},{"r":"5"},{"r":"6"},{"r":"7"}]},"3":{"t":"tuple","i":["'Hum'","5"]},"4":{"t":"tuple","i":["'Sea'","20"]},"5":{"t":"tuple","i":["'Rain'","50"]},"6":{"t":"tuple","i":["'Go'","80"]},"7":{"t":"tuple","i":["'Ash'","95"]}}}],"out":""},"1y916evck":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":10,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT s.title, b.city\\\\nFROM song…'"]]}],"o":0},{"l":16,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT s.title, b.city\\\\nFROM song…'"],["rows",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[{"r":"3"},{"r":"4"},{"r":"5"}]},"3":{"t":"tuple","i":["'Ash'","'Bonn'"]},"4":{"t":"tuple","i":["'Go'","'Oslo'"]},"5":{"t":"tuple","i":["'Rain'","'Oslo'"]}}},{"l":17,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT s.title, b.city\\\\nFROM song…'"],["rows",{"r":"2"}],["row",{"r":"3"}]]}],"o":0,"t":[17,1],"b":1},{"l":18,"o":16,"t":[17,1]},{"l":17,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT s.title, b.city\\\\nFROM song…'"],["rows",{"r":"2"}],["row",{"r":"4"}]]}],"o":16,"t":[17,2],"b":1},{"l":18,"o":31,"t":[17,2]},{"l":17,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT s.title, b.city\\\\nFROM song…'"],["rows",{"r":"2"}],["row",{"r":"5"}]]}],"o":31,"t":[17,3],"b":1},{"l":18,"o":48,"t":[17,3]},{"l":17,"o":48,"b":0}],"out":"('Ash', 'Bonn')\\n('Go', 'Oslo')\\n('Rain', 'Oslo')\\n"},"2uy8jrar":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":11,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT title FROM songs\\\\nWHERE ye…'"]]}],"o":0},{"l":15,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT title FROM songs\\\\nWHERE ye…'"],["rows",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[{"r":"3"}]},"3":{"t":"tuple","i":["'Hum'"]}}},{"l":16,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT title FROM songs\\\\nWHERE ye…'"],["rows",{"r":"2"}],["row",{"r":"3"}]]}],"o":0,"t":[16,1],"b":1},{"l":17,"o":9,"t":[16,1]},{"l":16,"o":9,"b":0}],"out":"('Hum',)\\n"},"3g5r50cn":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":10,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT b.name FROM bands AS b\\\\nLE…'"]]}],"o":0},{"l":16,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT b.name FROM bands AS b\\\\nLE…'"],["rows",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[{"r":"3"}]},"3":{"t":"tuple","i":["'Dot'"]}}},{"l":17,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT b.name FROM bands AS b\\\\nLE…'"],["rows",{"r":"2"}],["row",{"r":"3"}]]}],"o":0,"t":[17,1],"b":1},{"l":18,"o":9,"t":[17,1]},{"l":17,"o":9,"b":0}],"out":"('Dot',)\\n"},"4r0s13bq":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":11,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT band, SUM(plays) AS total\\\\…'"]]}],"o":0},{"l":17,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT band, SUM(plays) AS total\\\\…'"],["rows",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[{"r":"3"},{"r":"4"},{"r":"5"}]},"3":{"t":"tuple","i":["'Fern'","115"]},"4":{"t":"tuple","i":["'Moss'","110"]},"5":{"t":"tuple","i":["'Dot'","5"]}}},{"l":18,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT band, SUM(plays) AS total\\\\…'"],["rows",{"r":"2"}],["row",{"r":"3"}]]}],"o":0,"t":[18,1],"b":1},{"l":19,"o":14,"t":[18,1]},{"l":18,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT band, SUM(plays) AS total\\\\…'"],["rows",{"r":"2"}],["row",{"r":"4"}]]}],"o":14,"t":[18,2],"b":1},{"l":19,"o":28,"t":[18,2]},{"l":18,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT band, SUM(plays) AS total\\\\…'"],["rows",{"r":"2"}],["row",{"r":"5"}]]}],"o":28,"t":[18,3],"b":1},{"l":19,"o":39,"t":[18,3]},{"l":18,"o":39,"b":0}],"out":"('Fern', 115)\\n('Moss', 110)\\n('Dot', 5)\\n"},"oa52g1b7":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":11,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT title, plays FROM songs\\\\nO…'"]]}],"o":0},{"l":16,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT title, plays FROM songs\\\\nO…'"],["rows",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":[{"r":"3"},{"r":"4"}]},"3":{"t":"tuple","i":["'Ash'","95"]},"4":{"t":"tuple","i":["'Go'","70"]}}},{"l":17,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT title, plays FROM songs\\\\nO…'"],["rows",{"r":"2"}],["row",{"r":"3"}]]}],"o":0,"t":[17,1],"b":1},{"l":18,"o":12,"t":[17,1]},{"l":17,"f":[{"n":"main","v":[["db",{"r":"1"}],["sql","'\\\\nSELECT title, plays FROM songs\\\\nO…'"],["rows",{"r":"2"}],["row",{"r":"4"}]]}],"o":12,"t":[17,2],"b":1},{"l":18,"o":23,"t":[17,2]},{"l":17,"o":23,"b":0}],"out":"('Ash', 95)\\n('Go', 70)\\n"},"oqsvb86f":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":6,"o":0}],"out":""},"wzh505z":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["db",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"Connection","s":"sqlite3.Connection object"}}},{"l":2,"o":0},{"l":6,"f":[{"n":"main","v":[["db",{"r":"1"}],["q","'SELECT title FROM books\\\\n       WHE…'"]]}],"o":0}],"out":""}}`);export{m as default,S as traces};
