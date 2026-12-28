import{l as i,a as t,t as l,v as s,c as o,f as d,B as h,E as u,m as c,i as y,z as n,d as p}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const m=e=>s(e,{lang:"text"}),a=(e,r={})=>s(e,{lang:"pyx",...r}),w=i("py9-u4-l2-pydantic","Check the Data That Comes In","pydantic: BaseModel, Field, 422 and response_model.","P9.4",[t("",'The days come as a text, `"12"`. That happens often. What does this print?',["`13`",["`121`","Text plus text would give that. But here it is a text plus a number."],["`TypeError`","With a dataclass, that’s right. But `BaseModel` checks the values."]],'`Loan` read its own hints, saw `int`, and turned `"12"` into `12`. This is ==pydantic==. FastAPI uses it to check all data.',"Is the hint `: int` used here or ignored?",{v:a(`from pydantic import BaseModel

class Loan(BaseModel):
    title: str
    days: int

loan = Loan(title="Fog",
            days="12")
print(loan.days + 1)`,{out:"13"})}),l("py5.5-dataclass py8.1-hints-not-checked","This is the same with a dataclass. What does it print?","1212",'A dataclass doesn’t check anything: `days` is still the text `"12"`, and times 2 repeats the text. You get no error, only a wrong result.',"Does a dataclass check its hints?",{v:s(`from dataclasses import dataclass
@dataclass
class Loan:
    title: str
    days: int
loan = Loan("Fog", "12")
print(loan.days * 2)`,{out:"1212"})}),o("py9.4-basemodel py9.4-parse-convert","They look almost the same. But only one of them checks the values.",d(["py-value","`@dataclass`",["accepts every value","for data that you made yourself","part of Python"]],["shield","`BaseModel`",["converts the value or refuses it","for data from outside","a package, installed with FastAPI"]]),"A dataclass trusts you. BaseModel checks."),h("py9.4-parse-convert","A `BaseModel` has `days: int`. Does it accept this value?",["Yes","No"],[['“"12"”',0],['“"ten"”',1],["“2.5”",1,"It never removes a part of your number."],['“"-3"”',0,"This is a whole number. There is no rule against minus yet."],["“None”",1],["“2.0”",0,"Nothing is lost, so it becomes 2."],['“""”',1,"An empty text isn’t a number."]],"It converts a value if nothing is lost. For everything else, you get a `ValidationError`."),o("py9.4-field-rules",'`"-3"` days has the right type, but the value makes no sense. With `Field` you can set limits.',u([["days","the field","Its name. It is the same in the JSON."],[": int","the type","First, the value must be a whole number."],[" = Field(","the rules","`Field` is imported from `pydantic`."],["ge=0","at least 0","`ge` means “greater or equal”. `gt` means “greater than”."],[", "],["le=365","at most 365","`le` means “less or equal”. For texts, there are `min_length` and `max_length`."],")"].map(e=>e.length===1?e[0]:e)),"Write the rules next to the name.",{gate:!0}),c("py9.4-field-rules","Which rule in `Field(…)` stops which wrong value?",{"a loan for −3 days":"`ge=0`","a book from the year 3000":"`le=2026`","a title without a letter":"`min_length=1`","a title with 5,000 letters":"`max_length=200`"},"Numbers have a smallest and a biggest value. Texts have a smallest and a biggest length.","Is it a number or a text? Is it too small or too big?"),t("py9.4-422",'If a parameter of a route is a model, its data comes from the **body**. A request sends `{"title": "Fog", "days": -1}`. What does `add` do?',["Nothing, because it is never called",["It answers with `201`","That is only for a loan that was accepted."],["It gets `loan.days == -1`","No, the rule is checked **before** the function runs."]],"FastAPI answers with `422` itself. So inside `add` you can be sure: there is a title, and days is a number that isn’t below 0.","Who checks the body first?",{v:a(`class Loan(BaseModel):
    title: str
    days: int = Field(ge=0)

@app.post("/loans",
          status_code=201)
def add(loan: Loan):
    return {"got": loan.title}`),sure:!0}),t("py9.4-422","Bo’s app sends a loan and gets this answer with a `422`. What must Bo change?",["Also send `days`",["Send a number for `days`","There is no `days` at all. If the value were wrong, you would see it in `input`."],["Rename `title`","`loc` shows where the problem is: `days`."]],"`loc` says where: in the body, in the field `days`. `msg` says what: it is required. So Bo can repair it without asking you.","`loc` is short for location.",{v:m(`{"detail": [{
  "type": "missing",
  "loc": ["body", "days"],
  "msg": "Field required",
  "input": {"title": "Fog"}
}]}`)}),t("py9.4-response-model","Now look at the data that you send. The function returns the title **and** Ida’s phone number. What does the visitor get?",['`{"title": "Fog"}`',['`{"title": "Fog", "phone": …}`',"That is right without `response_model`. But here, the answer is checked too."],["A `500`, because there is one field too many","Extra fields aren’t an error. They are only not sent."]],"`response_model=LoanOut` sends only the fields of `LoanOut`. So you list what may be sent, and private data can’t go out by accident. (If a route returns the model itself, `-> LoanOut` after the brackets does the same.)","Which fields does `LoanOut` have?",{v:a(`class LoanOut(BaseModel):
    title: str

@app.get("/loans/1",
         response_model=LoanOut)
def show():
    return {"title": "Fog",
            "phone": "555-0141"}`)}),y("py9.4-basemodel py9.4-parse-convert","Where is a `BaseModel` useful?",["JSON from a request","A settings file that users can edit"],["A point `(x, y)` in your own game","A counter in a loop"],"Use it when the data comes from other people or other programs. For your own data, a dataclass is enough, and it is faster.","Which of these could contain mistakes from other people?"),n("py9.4-parse-convert py4.2-raise","Write the check for `days` yourself. `to_days(value)` turns the value into an `int`, raises a `ValueError` if it is below 0, and otherwise returns it.",`
def to_days(value):
    days = int(value)
    if days < 0:
        raise ValueError(value)
    return days`,"Convert, check, return. (`int(2.5)` would cut off the half. pydantic is stricter: it refuses 2.5.)",'First convert. `int("ten")` already raises a `ValueError`.',{given:`def refused(value):
    try:
        to_days(value)
    except ValueError:
        return True
    return False`,starter:"def to_days(value):",tests:{'to_days("12")':"12","to_days(0)":"0",'refused("-1")':"True",'refused("ten")':"True"},keys:["int(","value","days","if","< 0:","raise ValueError","return"]}),n("py9.4-basemodel py9.4-field-rules","Now with **real** pydantic. Write the model `Loan`: `title` is a text, and `days` is a whole number of at least 0. The route below uses it.",`class Loan(BaseModel):
    title: str
    days: int = Field(ge=0)`,"You wrote only what is right. pydantic does the checking, and FastAPI answers with 422 for everything else.","`ge=0` means “greater than or equal to 0”.",{given:`from fastapi import FastAPI
from fastapi.testclient import TestClient
from pydantic import BaseModel, Field
app = FastAPI()`,then:`@app.post("/loans", status_code=201)
def add(loan: Loan):
    return {"got": loan.title}
client = TestClient(app)
def send(**data):
    a = client.post("/loans", json=data)
    return a.status_code`,tests:{'send(title="Fog", days=3)':"201",'send(title="Fog", days=-1)':"422","send(days=3)":"422"},keys:["class","Loan(BaseModel):","title: str","days: int","=","Field(ge=0)"]}),p(["`class Loan(BaseModel)` converts the values or refuses them","`Field(ge=0)`, `min_length=1`: limits","For a wrong body, you get `422` with `loc` and `msg`. The route never runs","With `response_model`, only these fields are sent","For your own data, a dataclass is enough"],"Always check data that comes from outside.")]),b=JSON.parse(`{"a0rdb3n":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Loan",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Loan"}}},{"l":5,"f":[{"n":"main","v":[["Loan",{"r":"1"}],["loan",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"Loan","k":[["title","'Fog'"],["days","'12'"]]}}},{"l":6,"o":5}],"out":"1212\\n"},"r86uy462":{"steps":[{"l":0,"f":[{"n":"main","v":[["refused",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"function","s":"refused"}}},{"l":6,"f":[{"n":"main","v":[["refused",{"r":"1"}],["to_days",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"function","s":"to_days"}}}],"out":""}}`);export{w as default,b as traces};
