import{l as o,a as t,v as e,c as a,x as n,t as s,n as r,o as i,z as h,d as l}from"../make-B3NwVEBQ.js";import"../grade-MwJCTwmX.js";import"../index-BL-_oYNG.js";const g=o("py9-u6-l3-json","Answers Your Program Can Use","JSON, checks with pydantic, and a second try.","P9.6",[t("","You ask a model for the number of pages, and your program wants to calculate with it. What happens in line 2?",["`ValueError`",["`pages` is 90","`int` can’t find a number inside a sentence."],['`pages` is `"90"`',"`int` never gives you a text. And it can’t read this sentence."]],"A sentence is good for people. Your program needs a form that it can read without guessing.","What does `int` need?",{v:e(`answer = "The book has 90 pages."
pages = int(answer)`,{err:"ValueError: invalid literal for int() with base 10: 'The book has 90 pages.'"})}),a("py9.6-json-answer","So ask for ==JSON==, and show exactly which form you want. Then `json.loads` makes a dict from the answer.",e(`import json
from trinity import small_ai
q = """Answer only with JSON:
{"title": text, "pages": number}
The book “Fog” has 90 pages."""
a = small_ai().send(
    [{"role": "user", "text": q}])
t = a["text"]
print(t)
print(json.loads(t)["pages"])`,{out:`{"title": "Fog", "pages": 90}
90`}),"Show the form that you want."),t("py9.6-json-answer","Another time, the model answers with this text. What does `json.loads` do?",['It works, and `pages` is the text `"many"`',["It raises an error, because `many` isn’t a number","`json.loads` checks only whether it is JSON. It doesn’t know which types you want."],["It changes `many` into 0","`json.loads` never invents values."]],"The JSON is right, but the content isn’t what you need. The program would crash much later, when it calculates with `pages`. So check the answer at once, where it comes in.","Is this valid JSON?",{v:e('{"title": "Fog", "pages": "many"}',{lang:"text"})}),n("py9.6-validate py9.4-basemodel","You know the right tool from the last unit: pydantic. `model_validate_json` reads the JSON **and** checks the types.",`from pydantic import ⟦BaseModel⟧
class Book(BaseModel):
    title: str
    pages: ⟦int⟧
text = '{"title":"Fog","pages":90}'
b = Book.⟦model_validate_json⟧(text)
print(b.pages + 10)`,["json.loads","str","Field"],"If something is missing or has the wrong type, you get a `ValidationError`, and it says exactly which field is wrong.","Which class does every pydantic model inherit from? And what type is `pages`?",{out:"100"}),s("py9.6-json-answer py1.3-find","Models often write something around the JSON, although you said “only JSON”. This program cuts it out. What does it print?","90","`index` finds the first `{`, and `rindex` finds the last `}`. Everything around them is cut off. The `+ 1` is there because the end of a slice isn’t included.","What is left if you cut from the first `{` to the last `}`?",{v:e(`import json
t = """Sure! Here it is:
{"pages": 90}
Anything else?"""
a = t.index("{")
b = t.rindex("}") + 1
print(json.loads(t[a:b])["pages"])`,{out:"90"})}),a("py9.6-repair","And if the answer is wrong? Send it back together with the error message. Models are good at repairing their own answer.",r(3,1,{p:["laptop",0,0,"your program"],m:["robot",2,0,"the model"]},["p-m"],[["p m","“Answer with JSON: title, pages.”"],["m p",'`{"title": "Fog", "pages": "many"}`',"red"],["p m","“pages: must be a whole number. Try again.”"],["m p",'`{"title": "Fog", "pages": 90}`',"green"]]),"Show the model its mistake."),i("py9.6-repair","What does your program do if the first answer is wrong? Put the steps in order.",["Send the question","Check the answer with pydantic","Add the wrong answer and the error to the talk","Send the whole talk again","Check the second answer, too"],"The model remembers nothing, so it must see its own wrong answer again. And the second answer can be wrong as well, so you check it, too.","What must be in the talk before you send it the second time?",{art:"jsondoc"}),s("py9.6-repair","This pretend model is `sloppy`: its first two answers are wrong. How many requests does the program need?","3","Two wrong answers, then the right one. Each request costs tokens, and every time the talk is longer.","The first two answers are wrong. When does the loop end?",{v:e(`from trinity import small_ai
ai = small_ai(sloppy=2)
q = "As JSON: “Fog” has 90 pages."
m = [{"role": "user", "text": q}]
a = ai.send(m)["text"]
while "90" not in a:
    a = ai.send(m)["text"]
print(ai.requests)`,{out:"3"})}),t("py9.6-repair py9.3-retry","What is dangerous about the `while` loop in the last program?",["If the answer is never right, it never ends and costs more and more",["It is too slow for a computer","The loop itself is fast. The problem is how often it runs."],["A model may be asked only once","You can ask as often as you like. You only pay for it."]],"So always set a limit, for example three tries. After that, return `None`, use a simple standard answer, or ask a person.","What if the model never gives the right answer?",{art:"treadmill"}),t("py9.6-validate py9.6-not-same","Many services can guarantee the form: you send a description of the JSON, and the answer always fits. Do you still have to check the **values**?",["Yes, the form can be right and the number still wrong",["No, then everything is right","The service guarantees that `pages` is a number. It doesn’t guarantee that it is the right one."],["No, pydantic isn’t allowed there","You can always use pydantic."]],"A rule like `Field(ge=1, le=5000)` finds impossible numbers. And if you have the real number in your database, use that one and not the answer of the model.",'Is `{"pages": 9000000}` valid JSON with the right types?',{sure:!0,role:"miscon",art:"rubberstamp"}),h("py9.6-validate py9.6-repair","Write `get_book(ai, question)`. It asks the model at most **three** times. If the answer fits the model `Book`, return the book. After a `ValidationError`, add the answer (`assistant`) and the text `Try again.` (`user`) to the talk. After three wrong answers, return `None`.",`def get_book(ai, question):
    talk = [{"role": "user", "text": question}]
    for _ in range(3):
        a = ai.send(talk)["text"]
        try:
            return Book.model_validate_json(a)
        except ValidationError:
            talk.append({"role": "assistant", "text": a})
            talk.append({"role": "user", "text": "Try again."})
    return None`,"This is the heart of many real programs: ask, check, and try again, but not for ever. In a real program, you would send the text of the error, too.","A `for` loop with three rounds. `return` in the `try` ends everything as soon as an answer is right.",{given:`from pydantic import (BaseModel,
    ValidationError)
from trinity import small_ai
class Book(BaseModel):
    title: str
    pages: int`,then:`q = "As JSON: “Fog” has 90 pages."
lazy = small_ai(sloppy=9)`,tests:{"get_book(small_ai(), q)":"Book(title='Fog', pages=90)","get_book(small_ai(sloppy=2), q)":"Book(title='Fog', pages=90)","get_book(lazy, q), lazy.requests":"(None, 3)"},keys:["def","get_book(ai, question):","talk",'{"role": "user", "text": question}',"for _ in range(3):","a",'ai.send(talk)["text"]',"try:","return","Book.model_validate_json(a)","except","ValidationError:","talk.append(",'{"role": "assistant", "text": a}','{"role": "user", "text": "Try again."}',"None"]}),l(["Ask for JSON, and show the exact form","`json.loads` checks only the form. pydantic also checks the types","After a wrong answer, send the answer and the error back","Set a limit for the tries, and have a plan if all of them fail","The right form doesn’t mean that the content is true"],"Check every answer before you use it.")]),u=JSON.parse(`{"1w9somr3y":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["t","'Sure! Here it is:\\\\n{\\"pages\\": 90}\\\\nA…'"]]}],"o":0},{"l":4,"f":[{"n":"main","v":[["t","'Sure! Here it is:\\\\n{\\"pages\\": 90}\\\\nA…'"],["a","18"]]}],"o":0},{"l":5,"f":[{"n":"main","v":[["t","'Sure! Here it is:\\\\n{\\"pages\\": 90}\\\\nA…'"],["a","18"],["b","31"]]}],"o":0},{"l":6,"o":3}],"out":"90\\n"},"8jc4j41h":{"steps":[{"l":0,"f":[{"n":"main","v":[["answer","'The book has 90 pages.'"]]}],"o":0},{"l":1,"o":0,"e":"exc","err":"ValueError: invalid literal for int() with base 10: 'The book has 90 pages.'"}],"out":"","err":"ValueError: invalid literal for int() with base 10: 'The book has 90 pages.'"}}`);export{g as default,u as traces};
