import{l as a,a as e,v as t,c as s,E as o,x as r,t as n,w as i,m as l,z as h,d as c}from"../make-Kd3lsVqR.js";import"../grade-CjTmqU_K.js";import"../index-B1vrO8jr.js";const f=a("py5-u3-l3-abc","Abstract Classes","abc.ABC and @abstractmethod: methods a child must have.","P5.3",[e("","Every `Gadget` must have a method `alert`. `Lamp` doesn’t have one. When do you get an error?",["In line 8, when the lamp is made",["In line 7, when the class `Lamp` is defined","The class itself is allowed. It could still be a parent for another class."],["Never, it prints `Lamp is ready.`","That would be true for a normal class. But `abc.ABC` checks it."]],"`Gadget` says that every child must have an `alert`. `Lamp` doesn’t have it, so you can’t make a `Lamp` object. So you find the mistake early, not only when somebody calls `alert`.","Defining a class and making an object are two different steps.",{v:t(`
      import abc

      class Gadget(abc.ABC):
          @abc.abstractmethod
          def alert(self): ...

      class Lamp(Gadget): pass
      lamp = Lamp()
      print("Lamp is ready.")
    `,{err:"TypeError: Can't instantiate abstract class Lamp without an implementation for abstract method 'alert'"})}),s("py5.3-abc py5.3-abstractmethod","You need three things for this. What does each part do?",o([["class Gadget(","the parent","It is a normal class and can also have finished methods."],["abc.ABC","checks the children","This means “abstract base class”. Without it, Python doesn’t check anything."],`):
    `,["@abc.abstractmethod","marks a required method","Every child must have this method. Otherwise you can’t make an object."],`
    `,["def alert(self):","its name","Python checks only the name, not what the method does."]," ",["...","no code yet","`...` is valid Python. It means that the code comes later, in the child."]]),"The parent demands it, the child writes it.",{gate:!0}),r("py5.3-abc py5.3-abstractmethod","`Tool` is only a base for other classes. Making a `Tool` object should give an error.",`
      import abc

      class Tool(⟦abc.ABC⟧):
          ⟦@abc.abstractmethod⟧
          def use(self): ...
      try:
          Tool()
      except TypeError:
          print("Just an idea.")
    `,["object","@property","@staticmethod"],"You need both. `@abc.abstractmethod` alone does nothing. Only `abc.ABC` checks it.","One chip does the checking. The other marks the method.",{out:"Just an idea."}),n("py5.3-abc py5.3-self-dispatch","The parent can already use the required method. What does this print?",["BeepBeep","beepbeep"],"`night` is finished, and it calls `alert`. The parent doesn’t have the code for `alert`, but every child must have it.","`self` is a `Bot`. What does its `alert` return?",{text:!0,v:t(`
      import abc
      class Gadget(abc.ABC):
          @abc.abstractmethod
          def alert(self): ...
          def night(self):
              return self.alert() * 2
      class Bot(Gadget):
          def alert(self): return "Beep"
      print(Bot().night())
    `,{out:"BeepBeep"})}),e("py5.3-abstractmethod","Two methods are required, but `Lamp` has only one of them. Which one does the error message name?",["`off`",["None, one method is enough","Every required method must be there."],["`on` and `off`","`Lamp` has an `on`. Python names only the missing ones."]],"The message lists the methods that are still missing. A child of `Lamp` that adds `off` would be complete.","Which of the two methods does `Lamp` have?",{v:t(`
      import abc
      class Gadget(abc.ABC):
          @abc.abstractmethod
          def on(self): ...
          @abc.abstractmethod
          def off(self): ...
      class Lamp(Gadget):
          def on(self): return "bright"
      Lamp()
    `,{err:"TypeError: Can't instantiate abstract class Lamp without an implementation for abstract method 'off'"}),sure:!0,role:"miscon",grid:!0}),i("py5.3-abstractmethod py5.3-override","`Mopping` should be a `Job`, but Python can’t make the object. Which line is wrong?",`
      import abc
      class Job(abc.ABC):
          @abc.abstractmethod
          def run(self): ...
      class Mopping(Job):
          def start(self):
              return "wet floor"
      print(Mopping().run())
    `,6,"    def run(self):","The required name is `run`, and `start` is another name. Because of the ABC, you see this mistake immediately.","Which method is required? Which one does the class have?",{err:"TypeError: Can't instantiate abstract class Mopping without an implementation for abstract method 'run'",out:"wet floor"}),l("py5.3-abc py5.3-attribute-error py5.3-override-mark","A method is missing. When do you notice it?",{"normal duck typing":"when this line runs","`abc.ABC`":"when you make an object","a type checker":"before the program starts"},"The earlier you find a mistake, the easier it is to repair. But you also have to write more in advance.","Start with duck typing, which you already know."),e("py5.3-abc-when","For which of these is an ABC useful?",["Other people write plug-ins for your robot, and each one needs `start` and `stop`",["Three small classes of your own, all in one file","You can easily see whether a method is missing, so you don’t need it."],["One function that calls `out.write()`","Every object with a `write` works here. Duck typing is enough."]],"An ABC is useful if **other people** write the child classes: they see immediately which method is missing. For your own small classes, duck typing is usually enough.","Who could forget a method: you, or people you don’t know?"),e("py5.1-repr py5.3-inherit","The parent has one method for all its children. What does the list show?",["`[Fan, Lamp]`",["`[Gadget, Gadget]`","That is the class where the method was **written**. But `type(self)` gives the class of the object."],["`[<Fan object>, <Lamp object>]`","Both inherit a `__repr__`, and a list uses it."]],"`self` is the real object, so `type(self).__name__` gives the name of the child class. One `__repr__` in the parent is enough for all children.","What is `self` when the list shows the fan?",{v:t(`
      class Gadget:
          def __repr__(self):
              return type(self).__name__
      class Lamp(Gadget): pass
      class Fan(Gadget): pass

      print([Fan(), Lamp()])
    `,{out:"[Fan, Lamp]"})}),h("py5.3-abstractmethod py5.3-inherit",'Write the class `Kettle`. It is a `Gadget`, and its `alert()` returns `"bubble"`.',`
      class Kettle(Gadget):
          def alert(self):
              return "bubble"
    `,"It has the required method, so you can make a kettle. It also gets `night()` from the parent.","Inherit from `Gadget`. Then write the method with exactly the required name.",{given:["import abc","class Gadget(abc.ABC):","    @abc.abstractmethod","    def alert(self): ...","    def night(self):","        return self.alert() * 2"],tests:{"Kettle().alert()":"'bubble'","Kettle().night()":"'bubblebubble'","isinstance(Kettle(), Gadget)":"True"},keys:["class","(Gadget):","def","(self):","return"]}),c(["`class Gadget(abc.ABC)` with `@abc.abstractmethod` marks a method that every child needs","If one is missing, you get a `TypeError` when you **make** an object","The parent can have finished methods that call the required ones","It is useful when other people write the children. Otherwise, duck typing is enough"],"A missing method? You see it at once.")]),u=JSON.parse(`{"1ggl00w4m":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Job",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Job"}}},{"l":4,"f":[{"n":"main","v":[["Job",{"r":"1"}],["Mopping",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Mopping"}}},{"l":5,"f":[{"n":"main","v":[["Job",{"r":"1"}],["Mopping",{"r":"2"}]],"l":7},{"n":"Mopping.run","v":[["self",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"Mopping","k":[]}}},{"l":6,"o":0,"e":"return","rv":"'wet floor'"},{"l":7,"f":[{"n":"main","v":[["Job",{"r":"1"}],["Mopping",{"r":"2"}]]}],"o":10}],"out":"wet floor\\n"},"1v0t80g57":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Gadget",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Gadget"}}},{"l":6,"f":[{"n":"main","v":[["Gadget",{"r":"1"}],["Lamp",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Lamp"}}},{"l":8,"o":0,"e":"exc","err":"TypeError: Can't instantiate abstract class Lamp without an implementation for abstract method 'off'"}],"out":"","err":"TypeError: Can't instantiate abstract class Lamp without an implementation for abstract method 'off'"},"asxa5l4o":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Job",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Job"}}},{"l":4,"f":[{"n":"main","v":[["Job",{"r":"1"}],["Mopping",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Mopping"}}},{"l":7,"o":0,"e":"exc","err":"TypeError: Can't instantiate abstract class Mopping without an implementation for abstract method 'run'"}],"out":"","err":"TypeError: Can't instantiate abstract class Mopping without an implementation for abstract method 'run'"},"ik2hdq3w":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Tool",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Tool"}}},{"l":5,"o":0},{"l":6,"o":0,"e":"exc","err":"TypeError: Can't instantiate abstract class Tool without an implementation for abstract method 'use'"},{"l":7,"o":0,"e":"catch","err":"TypeError: Can't instantiate abstract class Tool without an implementation for abstract method 'use'"},{"l":8,"o":14}],"out":"Just an idea.\\n"},"jevhvt5m":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Gadget",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Gadget"}}},{"l":6,"f":[{"n":"main","v":[["Gadget",{"r":"1"}],["Kettle",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Kettle"}}}],"out":""},"ljrged43":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":2,"f":[{"n":"main","v":[["Gadget",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Gadget"}}},{"l":6,"f":[{"n":"main","v":[["Gadget",{"r":"1"}],["Lamp",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Lamp"}}},{"l":7,"o":0,"e":"exc","err":"TypeError: Can't instantiate abstract class Lamp without an implementation for abstract method 'alert'"}],"out":"","err":"TypeError: Can't instantiate abstract class Lamp without an implementation for abstract method 'alert'"},"r39y8c41":{"steps":[{"l":0,"f":[{"n":"main","v":[["Gadget",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Gadget"}}},{"l":3,"f":[{"n":"main","v":[["Gadget",{"r":"1"}],["Lamp",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Lamp"}}},{"l":4,"f":[{"n":"main","v":[["Gadget",{"r":"1"}],["Lamp",{"r":"2"}],["Fan",{"r":"3"}]]}],"o":0,"h":{"3":{"t":"class","s":"Fan"}}},{"l":1,"f":[{"n":"main","v":[["Gadget",{"r":"1"}],["Lamp",{"r":"2"}],["Fan",{"r":"3"}]],"l":6},{"n":"Gadget.__repr__","v":[["self",{"r":"4"}]]}],"o":0,"e":"call","h":{"4":{"t":"Fan","k":[]}}},{"l":2,"o":0,"e":"return","rv":"'Fan'"},{"l":1,"f":[0,{"n":"Gadget.__repr__","v":[["self",{"r":"5"}]]}],"o":0,"e":"call","h":{"5":{"t":"Lamp","k":[]}}},{"l":2,"o":0,"e":"return","rv":"'Lamp'"},{"l":6,"f":[{"n":"main","v":[["Gadget",{"r":"1"}],["Lamp",{"r":"2"}],["Fan",{"r":"3"}]]}],"o":12}],"out":"[Fan, Lamp]\\n"},"vma0v45u":{"steps":[{"l":0,"f":[{"n":"main","v":[]}],"o":0},{"l":1,"f":[{"n":"main","v":[["Gadget",{"r":"1"}]]}],"o":0,"h":{"1":{"t":"class","s":"Gadget"}}},{"l":6,"f":[{"n":"main","v":[["Gadget",{"r":"1"}],["Bot",{"r":"2"}]]}],"o":0,"h":{"2":{"t":"class","s":"Bot"}}},{"l":4,"f":[{"n":"main","v":[["Gadget",{"r":"1"}],["Bot",{"r":"2"}]],"l":8},{"n":"Gadget.night","v":[["self",{"r":"3"}]]}],"o":0,"e":"call","h":{"3":{"t":"Bot","k":[]}}},{"l":7,"f":[0,{"n":"Gadget.night","v":[["self",{"r":"3"}]],"l":5},{"n":"Bot.alert","v":[["self",{"r":"3"}]]}],"o":0,"e":"call"},{"l":7,"o":0,"e":"return","rv":"'Beep'"},{"l":5,"f":[0,{"n":"Gadget.night","v":[["self",{"r":"3"}]]}],"o":0,"e":"return","rv":"'BeepBeep'"},{"l":8,"f":[{"n":"main","v":[["Gadget",{"r":"1"}],["Bot",{"r":"2"}]]}],"o":9}],"out":"BeepBeep\\n"}}`);export{f as default,u as traces};
