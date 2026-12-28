import{l as o,t as r,v as n,a,x as i,w as s,y as d,z as m}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const t={sure:!0},e=String.raw,f=o("py7-u3-check","Unit 3 Test","Dates, time zones and regular expressions.","P7.3",[r("py7.3-timedelta","A van is away from 26 February to 1 March 2026. What does this print?","3","2026 isn’t a leap year, so February has 28 days. From the 26th to the 28th it is two days, and one more to 1 March: three.","",{v:n(`import datetime as dt
out = dt.date(2026, 2, 26)
back = dt.date(2026, 3, 1)
print((back - out).days)`,{out:"3"}),...t}),a("py7.3-strftime","The log should show the day and the month. The date is 9 May, half past seven. What does this print?",["`09.30.`",["`09.05.`",""],["`9.5.`",""],["A `ValueError`",""]],"`%M` means minutes, `%m` means month. You get no error, only a wrong text.","",{v:n(`import datetime as dt
t = dt.datetime(2026, 5, 9, 7, 30)
print(t.strftime("%d.%M."))`,{out:"09.30."}),...t}),a("py7.3-naive-aware","The program compares two times. What happens?",["A `TypeError`",["`Start`",""],["Nothing is printed",""],["`False`",""]],"`ten` has no time zone (naive), but `now` has one (aware). Python doesn’t know which time zone you mean, so it gives an error.","",{v:n(`import datetime as dt
ten = dt.datetime(2026, 5, 9, 10)
now = dt.datetime(2026, 5, 9, 11,
                  tzinfo=dt.UTC)
if now > ten:
    print("Start")`,{err:"TypeError: can't compare offset-naive and offset-aware datetimes"}),...t}),a("py7.3-utc py7.3-zoneinfo","A chat has members in Berlin and in Tokyo. How should the server store the time of a message?",["In UTC, and convert it for each reader",["In the time of the sender, without a time zone",""],["In the time zone of the server",""],["Twice, once for each city",""]],"A message is sent at one exact moment. Store all of them in UTC, and show everybody their own local time.",""),i("py7.3-strptime py7.3-iso","The text says 7/11/26, with the day first. Turn it into the ISO form.",`import datetime as dt
text = "7/11/26"
d = dt.datetime.⟦strptime⟧(
    text, "⟦%d⟧/⟦%m⟧/%y")
print(d.date().⟦isoformat⟧())`,["strftime","%M"],"It is the seventh of November. You can’t see from the text which number is the day. The format tells Python.","",{out:"2026-11-07"}),s("py7.3-fullmatch","The door code has exactly three digits, and the pattern is right. But the program also accepts `1234`. Which line searches in the wrong way?",e`import re
def opens(code):
    p = r"\d{3}"
    m = re.search(p, code)
    return m is not None
print(opens("1234"))`,4,"    m = re.fullmatch(p, code)","`1234` contains three digits in a row, and that is enough for `search`. With `fullmatch`, the whole text must fit.","",{wrong:"True",out:"False",...t}),d("py7.3-findall py7.3-groups","Find the highest number of failed log-ins. Build the program.",e`import re
t = "ok 3, fail 12, fail 4"
got = re.findall(r"fail (\d+)", t)
nums = [int(x) for x in got]
nums.sort()
print(nums[-1])`,'The group gives only the number, as a text. As texts, `"4"` would be bigger than `"12"`, so convert them before you sort.',"",{out:"12",extra:["print(got[-1])"],accept:[e`t = "ok 3, fail 12, fail 4"
import re
got = re.findall(r"fail (\d+)", t)
nums = [int(x) for x in got]
nums.sort()
print(nums[-1])`]}),a("py7.3-greedy","The program removes everything in brackets. What is left?",["`Rain now`",["`Rain(x2) go(oh) now`",""],["`Rain go now`",""],["`Rain() go() now`",""]],e`${"`"}.+${"`"} takes as much text as it can: from the first bracket to the last one. So the word “go” in the middle is removed too. Use ${"`"}\(.+?\)${"`"} here, because it stops at the first closing bracket.`,"",{v:n(e`import re
t = "Rain(x2) go(oh) now"
print(re.sub(r"\(.+\)", "", t))`,{out:"Rain now"}),...t}),a("py7.2-json-wont py7.3-date","An earlier topic: a date is saved as JSON and loaded again. What does this print?",["`str`",["`date`",""],["`datetime`",""],["A `TypeError`",""]],"`default=str` turned the date into a text, and `loads` doesn’t know that it was a date. Use `dt.date.fromisoformat` to make a date again.","",{v:n(`import datetime as dt
import json
day = dt.date(2026, 5, 9)
text = json.dumps(day,
                  default=str)
back = json.loads(text)
print(type(back).__name__)`,{out:"str"}),...t}),m("py7.3-search py7.3-strptime py7.3-repeat","Write `find_day(text)`. It finds a date like `24.12.2026` or `3.4.2026` in a text and returns it as a `dt.date`. If there is none, it returns `None`.",e`def find_day(text):
    p = r"\d+\.\d+\.\d{4}"
    m = re.search(p, text)
    if not m:
        return None
    t = dt.datetime.strptime(
        m[0], "%d.%m.%Y")
    return t.date()`,"The pattern finds the date, and `strptime` reads it. You could also use three groups and `dt.date(int(y), int(m), int(d))`.","",{given:`import re
import datetime as dt`,tests:{'str(find_day("Party on 24.12.2026!"))':"'2026-12-24'",'str(find_day("3.4.2026: spring"))':"'2026-04-03'",'find_day("no idea")':"None"},keys:["def","re.search(",'r"',"\\d","\\.","if","return","dt.datetime",".strptime(",'"%d.%m.%Y"',".date()"]})],"check"),u=JSON.parse(`{"14o459k3b":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["opens",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"opens"}}},{"l":1,"f":[{"n":"main","v":[["opens",{"r":"1"}]],"l":5},{"n":"opens","v":[["code","'1234'"]]}],"o":0,"e":"call"},{"l":2,"f":[0,{"n":"opens","v":[["code","'1234'"],["p","'\\\\\\\\d{3}'"]]}],"o":0},{"l":3,"f":[0,{"n":"opens","v":[["code","'1234'"],["p","'\\\\\\\\d{3}'"],["m","None"]]}],"o":0},{"l":4,"o":0,"e":"return","rv":"False"},{"l":5,"f":[{"n":"main","v":[["opens",{"r":"1"}]]}],"o":6}],"out":"False\\n"},"16r4cj31v":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["t","'Rain(x2) go(oh) now'"]]}],"o":0},{"l":2,"o":9}],"out":"Rain now\\n"},"1c8x35y4b":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["ten",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"datetime","s":"datetime.datetime(2026, 5, 9, 1…"}}},{"l":2,"f":[{"n":"main","v":[["ten",{"r":"1"}],["now",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"datetime","s":"datetime.datetime(2026, 5, 9, 1…"}}},{"l":4,"o":0,"e":"exc","err":"TypeError: can't compare offset-naive and offset-aware datetimes"}],"out":"","err":"TypeError: can't compare offset-naive and offset-aware datetimes"},"1j8u11y2c":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["t",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"datetime","s":"datetime.datetime(2026, 5, 9, 7…"}}},{"l":2,"o":7}],"out":"09.30.\\n"},"1luslxi38":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["opens",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"opens"}}},{"l":1,"f":[{"n":"main","v":[["opens",{"r":"1"}]],"l":5},{"n":"opens","v":[["code","'1234'"]]}],"o":0,"e":"call"},{"l":2,"f":[0,{"n":"opens","v":[["code","'1234'"],["p","'\\\\\\\\d{3}'"]]}],"o":0},{"l":3,"f":[0,{"n":"opens","v":[["code","'1234'"],["p","'\\\\\\\\d{3}'"],["m",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Match","s":"re.Match object; span=(0, 3), m…"}}},{"l":4,"o":0,"e":"return","rv":"True"},{"l":5,"f":[{"n":"main","v":[["opens",{"r":"1"}]]}],"o":5}],"out":"True\\n"},"hysw5j4k":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"f":[{"n":"main","v":[["day",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"date","s":"datetime.date(2026, 5, 9)"}}},{"l":3,"f":[{"n":"main","v":[["day",{"r":"1"}],["text","'\\"2026-05-09\\"'"]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["day",{"r":"1"}],["text","'\\"2026-05-09\\"'"],["back","'2026-05-09'"]]}],"o":0},{"l":6,"o":4}],"out":"str\\n"},"j6luoo3l":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["t","'ok 3, fail 12, fail 4'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["t","'ok 3, fail 12, fail 4'"],["got",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"list","i":["'12'","'4'"]}}},{"l":3,"f":[{"n":"main","v":[["t","'ok 3, fail 12, fail 4'"],["got",{"r":"1"}],["nums",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"list","i":["12","4"]}}},{"l":4,"o":0,"h":{"2":{"t":"list","i":["4","12"]}}},{"l":5,"o":3}],"out":"12\\n"},"pw2hwj36":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["text","'7/11/26'"]]}],"o":0},{"l":2,"f":[{"n":"main","v":[["text","'7/11/26'"],["d",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"datetime","s":"datetime.datetime(2026, 11, 7, …"}}},{"l":4,"o":11}],"out":"2026-11-07\\n"},"rj37lk2s":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["out",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"date","s":"datetime.date(2026, 2, 26)"}}},{"l":2,"f":[{"n":"main","v":[["out",{"r":"1"}],["back",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"date","s":"datetime.date(2026, 3, 1)"}}},{"l":3,"o":2}],"out":"3\\n"},"v047u55z":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"o":0},{"l":2,"f":[{"n":"main","v":[["find_day",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"find_day"}}}],"out":""}}`);export{f as default,u as traces};
