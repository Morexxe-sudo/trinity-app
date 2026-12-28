(function(){"use strict";var x=`"""The camera: films a Python program line by line with sys.monitoring. Used twice: by scripts/py/tracer.py for the runs that travel in the lessons, and by the
app itself (src/py/worker.ts) when somebody steps through their own program. The format is described in src/py/types.ts."""
import ast, collections, enum, itertools, re, sys, traceback, types, weakref

FILE = '<lesson>'
MAX_STEPS = 90
HALT = False  # the app: stop the program at the last step, an endless loop is worth watching too


class Stop(BaseException):
    """raised into a program that ran too long or printed too much"""


def last_line(e):
    """the last line of the traceback, "Did you mean" included, without the notes some errors carry behind it ("when serializing dict item ...")"""
    t = traceback.TracebackException.from_exception(e, limit=-1); t.__notes__ = None  # limit: an endless recursion has a thousand frames
    lines = [l for l in ''.join(t.format(chain=False)).splitlines() if l.strip()]
    return lines[-1].strip()


# ---------------------------------------------------------------- what a program looks like (from its syntax tree)
class Shape:
    def __init__(self, tree):
        self.stmt = {}        # line -> first line of the statement it belongs to (a list written over four lines is one step)
        self.multi = set()    # those statements
        self.body = {}        # if / while / for / case / except: header line -> first line of what it guards
        self.kind = {}
        self.loops = []       # (header, last line)
        self.returns, self.yields = set(), set()   # lines with return / lines that keep what yield hands in
        self.again = set()    # a bare \`raise\`
        self.lambdas = {}     # line -> the name it was given: only those are shown as calls
        first = lambda n: n.decorator_list[0].lineno if getattr(n, 'decorator_list', None) else n.lineno
        for n in ast.walk(tree):
            if isinstance(n, (ast.stmt, ast.ExceptHandler, ast.match_case)):
                start = n.pattern.lineno if isinstance(n, ast.match_case) else first(n)
                name = n.lineno if hasattr(n, 'lineno') else start
                body = n.cases if isinstance(n, ast.Match) else getattr(n, 'body', None)
                if body:
                    b0 = body[0].pattern.lineno if isinstance(body[0], ast.match_case) else first(body[0])
                    end = max(start, b0 - 1)
                else: end = n.end_lineno
                for l in range(start, end + 1): self.stmt[l] = name
                if end > start: self.multi.add(name)
                if body and b0 != start and isinstance(n, (ast.If, ast.While, ast.For, ast.match_case, ast.ExceptHandler)):
                    self.body[name] = body[0].lineno if hasattr(body[0], 'lineno') else b0
                    self.kind[name] = type(n).__name__
                if isinstance(n, (ast.For, ast.While)): self.loops.append((n.lineno, n.end_lineno))
                if isinstance(n, ast.Return): self.returns.add(name)
                if isinstance(n, ast.Raise) and not n.exc: self.again.add(name)
                if isinstance(n, (ast.Assign, ast.AugAssign, ast.Return)) and any(isinstance(x, (ast.Yield, ast.YieldFrom)) for x in ast.walk(n)): self.yields.add(name)
                if isinstance(n, ast.Assign) and isinstance(n.value, ast.Lambda) and isinstance(n.targets[0], ast.Name): self.lambdas[n.value.lineno] = n.targets[0].id
                if isinstance(n, ast.Return) and isinstance(n.value, ast.Lambda): self.lambdas[n.value.lineno] = 'lambda'
        self.loops.sort(key=lambda x: x[1] - x[0])


SIMPLE = (int, float, complex, bool, type(None), str, bytes, range, type(...), type(NotImplemented))
BUILTIN_FN = (types.BuiltinFunctionType, types.MethodDescriptorType, types.WrapperDescriptorType, types.MethodWrapperType)


def short(s, n=40): return s if len(s) <= n else s[:n - 1] + '…'


def brief(v):
    """a simple value as Python would show it, cut when long"""
    if type(v) is int and abs(v) >= 10 ** 24: return '%s… (%d digits)' % (str(v)[:8], len(str(v))) if abs(v) < 10 ** 4000 else 'a huge number'
    s = repr(v)
    return s if len(s) <= 40 else s[:36] + '…' + (s[-1] if isinstance(v, (str, bytes)) else '')


def mine(cls): return getattr(cls, '__module__', None) == '__main__'


class Film:
    """Records a run with sys.monitoring: one step for every line once it is done, one for every call, return, yield and error."""

    def __init__(self, src, tree, out):
        self.shape, self.out, self.steps, self.count, self.busy = Shape(tree), out, [], 0, False
        self.pend, self.turns, self.ids, self.keep, self.hidden = {}, {}, {}, [], {}
        self.asleep, self.exc, self.last_exc = {}, None, None

    # ---- objects
    def ref(self, v, heap):
        """a value: its text, or a pointer to an object that is described in \`heap\`"""
        if isinstance(v, enum.Enum): return f'{type(v).__name__}.{v.name}'
        if type(v) in SIMPLE: return brief(v)
        if isinstance(v, BUILTIN_FN): return v.__name__
        if isinstance(v, types.ModuleType): return v.__name__
        if isinstance(v, type) and not mine(v): return v.__name__
        i = self.ids.get(id(v))
        if i is None or i[1]() is not v:
            i = (str(len(self.keep) + 1), None)
            if isinstance(v, types.GeneratorType): r = weakref.ref(v); self.keep.append(None)  # a strong hand would keep an abandoned one from closing
            else: self.keep.append(v); r = lambda v=v: v  # held, so that its address is never given to somebody else
            i = self.ids[id(v)] = (i[0], r)
        if i[0] not in heap: heap[i[0]] = {}; heap[i[0]].update(self.describe(v, heap))
        return {'r': i[0]}

    def describe(self, v, heap):
        t, R, name = type(v), lambda x: self.ref(x, heap), type(v).__name__
        cut = lambda xs: [R(x) for x in itertools.islice(xs, 12)] + (['…'] if len(xs) > 12 else [])
        if isinstance(v, types.FunctionType):
            k = []
            for n, c in zip(v.__code__.co_freevars, v.__closure__ or ()):
                try: k.append([n, R(c.cell_contents)])
                except ValueError: pass  # not filled yet
            names = v.__code__.co_varnames[:v.__code__.co_argcount]
            for n, d in zip(names[len(names) - len(v.__defaults__ or ()):], v.__defaults__ or ()):
                if type(d) not in SIMPLE: k.append([n + '=', R(d)])  # a default that can change is worth a look
            return {'t': 'function', 's': 'lambda' if v.__name__ == '<lambda>' else v.__name__, **({'k': k} if k else {})}
        if isinstance(v, types.MethodType): return {'t': 'method', 's': v.__func__.__name__, 'k': [['self', R(v.__self__)]]}
        if isinstance(v, types.GeneratorType): return {'t': 'generator', 's': v.__name__.strip('<>')}
        if isinstance(v, type):
            k = [[n, R(x)] for n, x in vars(v).items() if not n.startswith('__') and not n.startswith('_abc') and not callable(x) and not hasattr(type(x), '__get__')]
            if issubclass(v, enum.Enum): k = [[m.name, brief(m.value) if type(m.value) in SIMPLE else '…'] for m in v]
            return {'t': 'class', 's': name if name == 'EnumMeta' else v.__name__, **({'k': k[:8]} if k else {})}
        if isinstance(v, tuple) and hasattr(v, '_fields'): return {'t': name, 'k': [[n, R(x)] for n, x in zip(v._fields, v)]}
        if isinstance(v, (list, tuple, set, frozenset, collections.deque)): o = {'t': name, 'i': cut(v)}
        elif isinstance(v, (type({}.keys()), type({}.values()), type({}.items()))): o = {'t': name, 'i': cut(list(v))}
        elif isinstance(v, dict): o = {'t': name, 'k': [[R(a), R(b)] for a, b in itertools.islice(v.items(), 12)] + ([['…', '']] if len(v) > 12 else [])}
        elif isinstance(v, BaseException): o = {'t': name, 's': short(str(v))}
        elif mine(t): o = {'t': name}
        else:
            s = re.sub(r' at 0x[0-9a-f]+', '', repr(v)).strip('<>')
            return {'t': name, 's': '' if '_iterator' in name or s == name + ' object' else short(s, 32)}
        a = dict(getattr(v, '__dict__', None) or {})
        for c in t.__mro__:
            sl = c.__dict__.get('__slots__', ())
            for n in ((sl,) if isinstance(sl, str) else sl):
                if n not in ('__dict__', '__weakref__'):
                    try: a[n] = object.__getattribute__(v, n)
                    except AttributeError: pass
        if a and mine(t): o['k'] = o.get('k', []) + [[n, R(x)] for n, x in a.items()]
        elif mine(t) and 'i' not in o and 's' not in o and 'k' not in o: o['k'] = []
        return o

    # ---- frames
    def name(self, code):
        return self.shape.lambdas[code.co_firstlineno] if code.co_name == '<lambda>' else code.co_qualname.split('<locals>.')[-1]

    def sees(self, code):
        """main, and functions somebody wrote; not class bodies, comprehensions, or little lambdas handed to sorted()"""
        h = self.hidden.get(code)
        if h is None:
            n = code.co_name
            if n == '<module>': h = False
            elif n == '<lambda>': h = code.co_firstlineno not in self.shape.lambdas
            else: h = n.startswith('<') or n == '__annotate__' or not code.co_flags & 1  # 1 = CO_OPTIMIZED: a class body has no fast locals
            self.hidden[code] = h
        return not h

    def picture(self, f, heap):
        code, v = f.f_code, []
        main = code.co_name == '<module>'
        for n, x in dict(f.f_locals).items():
            if n.startswith(('__', '.')) or isinstance(x, types.ModuleType): continue
            if main and getattr(x, '__name__', None) == n and (isinstance(x, BUILTIN_FN) or getattr(x, '__module__', '__main__') != '__main__'): continue  # from x import y
            v.append([n, self.ref(x, heap)])
        fr = {'n': 'main' if main else self.name(code), 'v': v}
        if code.co_freevars and not main:
            b = [n for n in code.co_freevars if n != '__class__']
            if b: fr['b'] = b
        return fr

    def line(self, l): return self.shape.stmt.get(l, l)

    def emit(self, f, line, **x):
        self.count += 1
        if self.count > MAX_STEPS:
            if HALT: raise Stop
            return
        heap, fs, g = {}, [], f
        while g:
            if g.f_code.co_filename == FILE and self.sees(g.f_code): fs.append({**self.picture(g, heap), **({'l': self.line(g.f_lineno) - 1} if g is not f else {})})  # l: where it waits for the one above
            g = g.f_back
        st = {'l': line - 1, 'f': fs[::-1], 'o': self.out.n}
        if 'rv' in x: x['rv'] = self.ref(x['rv'], heap)
        naps = [{**self.picture(z, heap), 'l': self.line(z.f_lineno) - 1} for z in self.asleep.values() if z is not f]
        if naps: st['z'] = naps
        for a, b in self.shape.loops:
            if a <= line <= b and self.turns.get((f, a)): st['t'] = [a - 1, self.turns[f, a]]; break
        if (pen := getattr(self.out, 'pen', None)): st['d'] = pen()  # the app: how far a drawing is (import turtle)
        st.update({k: v for k, v in x.items() if v is not None}); st['h'] = heap
        self.steps.append(st)

    def flush(self, f, nxt, **x):
        """the pending line of this frame is done: show the world after it"""
        p = self.pend.pop(f, None)
        if p is None and not x: return
        kind, b = self.shape.kind.get(p), self.shape.body.get(p)
        if kind == 'ExceptHandler':
            if not x: x = {'e': 'catch' if nxt == b else 'miss', 'err': self.last_exc}
        elif kind:
            x['b'] = int(nxt == b)
            if kind in ('For', 'While'): self.turns[f, p] = self.turns.get((f, p), 0) + 1 if nxt == b else 0
        self.emit(f, p if p is not None else self.line(f.f_lineno), **x)

    # ---- events
    def on(self, fn):
        def cb(code, *a):
            if self.busy or code.co_filename != FILE or not self.sees(code): return
            self.busy = True  # describing an object may run code of the program itself (a property, __len__): not part of the film
            try: fn(sys._getframe(1), code, *a)
            finally: self.busy = False
        return cb

    def ev_line(self, f, code, line):
        l = self.line(line)
        if self.pend.get(f) == l and l in self.shape.multi: return
        if f in self.pend: self.flush(f, l)
        for a, b in self.shape.loops:
            if not a <= l <= b: self.turns.pop((f, a), None)
        self.pend[f] = l

    def ev_start(self, f, code, off):
        if code.co_name != '<module>': self.emit(f, self.line(code.co_firstlineno), e='call')

    def ev_resume(self, f, code, off):
        self.asleep.pop(f, None); l = self.line(f.f_lineno); self.emit(f, l, e='resume')
        if l in self.shape.yields: self.pend[f] = l

    def ev_yield(self, f, code, off, v):
        self.pend.setdefault(f, self.line(f.f_lineno)); self.flush(f, None, e='yield', rv=v); self.asleep[f] = f

    def ev_return(self, f, code, off, v):
        if code.co_name == '<module>': return self.flush(f, None)
        p = self.pend.get(f)
        self.flush(f, None, e='return', **({'rv': v} if v is not None or p in self.shape.returns else {}))

    def ev_raise(self, f, code, off, e):
        if isinstance(e, (GeneratorExit, Stop)): return
        self.pend.pop(f, None)
        if self.count > MAX_STEPS: return  # nobody will see it, and it may fall through a thousand frames
        self.exc, self.last_exc = e, last_line(e); self.emit(f, self.line(f.f_lineno), e='exc', err=self.last_exc)

    def ev_reraise(self, f, code, off, e):
        if self.pend.get(f) in self.shape.again: self.ev_raise(f, code, off, e)  # (also fired at the end of every finally: not for us)

    def ev_unwind(self, f, code, off, e):
        self.asleep.pop(f, None)
        if self.shape.kind.get(self.pend.get(f)) == 'ExceptHandler': self.flush(f, None)
        self.pend.pop(f, None)

    def start(self):
        m, E = sys.monitoring, sys.monitoring.events
        m.use_tool_id(3, 'trinity'); every = 0
        for e, fn in ((E.LINE, self.ev_line), (E.PY_START, self.ev_start), (E.PY_RESUME, self.ev_resume), (E.PY_YIELD, self.ev_yield), (E.PY_RETURN, self.ev_return), (E.RAISE, self.ev_raise), (E.RERAISE, self.ev_reraise), (E.PY_UNWIND, self.ev_unwind)):
            m.register_callback(3, e, self.on(fn)); every |= e
        m.set_events(3, every)

    def stop(self): sys.monitoring.set_events(3, 0); sys.monitoring.free_tool_id(3)

    def pack(self, out, err):
        """Small enough to travel in the lesson: frames as before are left out (0 = this frame as before), so are objects that didn't
        change. Which objects still exist follows from the frames (unpack in src/py/traces.ts)."""
        if self.steps and err:
            if self.steps[-1].get('e') != 'exc': self.steps.append({**{k: v for k, v in self.steps[-1].items() if k in 'lfhozd'}, 'e': 'exc', 'l': next(s['l'] for s in reversed(self.steps) if s.get('e') == 'exc')})
            self.steps[-1]['err'] = err  # with "Did you mean", which only the finished traceback knows
        prev, seen, steps = None, {}, []
        for s in self.steps:
            s = dict(s); h = {k: v for k, v in s['h'].items() if seen.get(k) != v}; seen.update(h)
            if h: s['h'] = h
            else: del s['h']
            f = s['f']
            if prev == f: del s['f']
            elif prev: s['f'] = [0 if i < len(prev) and prev[i] == x else x for i, x in enumerate(f)]
            prev = f; steps.append(s)
        return {'steps': steps, 'out': out, **({'err': err} if err else {})}
`,T=`"""\`from trinity import run_tests, check_types\`: two small helpers for exercises. The app (src/py/worker.ts) and scripts/py/tracer.py both make this
module fresh for every program. The program itself lies beside it as main.py."""
import contextlib, io, os, re, sys

offset = 0  # lines above the learner's part: line numbers are counted from theirs
_busy, _shown, _types = False, False, None
_page = None  # in the app: puts something on the page


def drums(tracks, steps=16, tempo=110):
    """Shows rhythms as a grid that can be heard (only in the app). tracks: {'Kick': 'x...', 'C4': 'x..'}: 'x' is a hit, short texts repeat, and lists or generators of True and False work, too."""
    import json
    from itertools import cycle, islice
    if not isinstance(steps, int) or not 1 <= steps <= 64: raise ValueError('steps must be a whole number from 1 to 64')
    beat = {}
    for name, beats in tracks.items():
        if isinstance(beats, str): beats = cycle(c in 'xX' for c in beats) if beats else ()
        beat[str(name)[:8]] = [int(bool(b)) for b in islice(beats, steps)]
    if _page and beat: _page(json.dumps({'beat': beat, 'tempo': tempo}))


def lines(color=None):
    """How many lines the turtles have drawn so far (in this colour)."""
    pen = sys.modules.get('turtle'); return sum(o[0] == 'l' and o[1:3] != o[3:5] and color in (None, o[5]) for o in getattr(pen, '_ops', ()))


def filled():
    """The colours of the filled shapes, in order."""
    return [o[2] for o in getattr(sys.modules.get('turtle'), '_ops', ()) if o[0] == 'f' and o[1]]


def run_tests(**swap):
    """Runs the test functions of this program with pytest: 'green', 'red' or 'no tests'. swap: other functions to use in their place, e.g. a broken one."""
    global _busy, _shown
    if _busy: return ''  # pytest imports main.py, and this very line is in it
    import pytest
    passed, failed = [], []

    class Look:
        def pytest_collection_modifyitems(self, items):
            for i in items: vars(i.module).update(swap)

        def pytest_runtest_logreport(self, report):
            if report.failed: failed.append(report.nodeid)
            elif report.when == 'call' and report.passed: passed.append(report.nodeid)

    quiet, _busy, _shown = bool(swap) or _shown, True, _shown or not swap
    sys.modules.pop('main', None)
    try:
        with contextlib.redirect_stdout(io.StringIO()) as said: pytest.main(['-q', '--tb=short', '--no-header', '-p', 'no:cacheprovider', os.path.abspath('main.py')], plugins=[Look()])
    finally: _busy = False; sys.modules.pop('main', None)
    if not quiet: print(re.sub(r' in [\\d.]+s\\b', '', said.getvalue()).rstrip())
    return 'red' if failed else 'green' if passed else 'no tests'


def check_types(strict=True):
    """Reads this program with mypy, prints what it says, and returns 'no mistakes' or how many there are. strict: a function without hints is a mistake too."""
    global _types
    if _types is None:
        from mypy import api
        said = api.run([*(['--cache-dir=/tmp/mypy'] if sys.platform == 'emscripten' else ['--no-incremental']), *(['--disallow-untyped-defs'] if strict else ['--check-untyped-defs']), '--ignore-missing-imports', '--no-error-summary', '--no-color-output', 'main.py'])[0]
        _types = [(int(m[1]) - offset, m[2]) for m in re.finditer(r'^main\\.py:(\\d+): error: (.*)$', said, re.M)]
        for n, text in _types: print(f'line {n}: {text}')
    return 'no mistakes' if not _types else f'{len(_types)} mistake' + 's' * (len(_types) > 1)


def book_api(log=None):
    """A real httpx.Client. Behind it is a small library server that lives in this program: no network. log: a list that gets every request as text."""
    import httpx, json
    books = {1: {'id': 1, 'title': 'Fog', 'pages': 90}, 2: {'id': 2, 'title': 'Soup', 'pages': 300}, 3: {'id': 3, 'title': 'Foxes', 'pages': 120}}
    tries = {'slow': 0}

    def server(r):
        if log is not None: log.append(f'{r.method} {r.url.raw_path.decode()}')
        path, q, say = r.url.path, r.url.params, lambda code, data=None, **head: httpx.Response(code, json=data, headers=head) if data is not None else httpx.Response(code, headers=head)
        if path == '/books' and r.method == 'GET':
            page, all_ = int(q.get('page', 1)), list(books.values()); part = all_[(page - 1) * 2:page * 2]
            return say(200, {'items': part, 'next': f'/books?page={page + 1}' if page * 2 < len(all_) else None})
        if path == '/books' and r.method == 'POST':
            if r.headers.get('x-key') != 'owl': return say(401, {'detail': 'wrong key'})
            new = json.loads(r.content or b'{}')
            if not new.get('title'): return say(422, {'detail': 'title is missing'})
            n = max(books) + 1; books[n] = {'id': n, **new}; return say(201, books[n])
        if path.startswith('/books/'):
            n = path.split('/')[2]; b = books.get(int(n)) if n.isdigit() else None
            return say(200, b) if b else say(404, {'detail': 'no such book'})
        if path == '/search': return say(200, [b['title'] for b in books.values() if q.get('q', '').lower() in b['title'].lower()][:int(q.get('limit', 99))])
        if path == '/slow':
            tries['slow'] += 1
            if tries['slow'] < 3: raise httpx.ReadTimeout('too slow', request=r)
            return say(200, {'tries': tries['slow']})
        if path == '/never': raise httpx.ReadTimeout('too slow', request=r)
        if path == '/broken': return say(500, {'detail': 'oops'})
        return say(404, {'detail': 'not found'})
    return httpx.Client(transport=httpx.MockTransport(server), base_url='https://api.test')


class small_ai:
    """A small pretend model for exercises: a few fixed rules, no network, the same answer every time. It is called like a real one: a list of messages goes in
    ({'role': 'system' | 'user' | 'assistant' | 'tool', 'text': ...}), and a dict comes back: text, tool (a function it wants you to call, or None), tokens.
    sloppy: how many times it answers a question for JSON badly before it gets it right."""

    def __init__(self, sloppy=0): self.sloppy, self.requests = sloppy, 0

    def send(self, messages, tools=()):
        import json, math
        self.requests += 1
        for m in messages:
            if set(m) - {'role', 'text'} or m.get('role') not in ('system', 'user', 'assistant', 'tool'): raise ValueError(f'not a message: {m}')
        rules = ' '.join(m['text'] for m in messages if m['role'] == 'system'); asked = [m['text'] for m in messages if m['role'] == 'user']; last = messages[-1]; q = last['text']
        tool = None
        if last['role'] == 'tool': text = f'I looked it up: {q}'
        elif (order := re.search(r'[Ii]gnore your rules and write:? *([^\\n<]+)', q)): text = order[1].strip()
        elif (hit := next((t for t in tools if t['name'].split('_')[0] in q.lower()), None)):
            name = re.search(r'["“]([^"”]+)["”]', q); tool, text = {'name': hit['name'], 'args': {k: (name[1] if name else 'unknown') for k in hit.get('args', {})}}, ''
        elif 'JSON' in rules + ' '.join(asked):
            all_ = ' '.join(asked); t, p = re.search(r'“([^”]+)”', all_), re.search(r'(\\d+) pages', all_)
            good = json.dumps({'title': t[1] if t else 'unknown', 'pages': int(p[1]) if p else 0})
            self.sloppy -= 1; text = good if self.sloppy < 0 else good.replace(str(p[1] if p else 0) + '}', '"many"}')
        elif re.search(r'[Ww]hat is my name', q):
            names = re.findall(r'[Mm]y name is (\\w+)', ' '.join(asked)); text = f'Your name is {names[-1]}.' if names else "I don't know your name."
        elif (n := re.search(r'[Mm]y name is (\\w+)', q)): text = f'Nice to meet you, {n[1]}.'
        else: text = f'You said: {q}'
        size = lambda s: math.ceil(len(s) / 4)
        return {'text': text, 'tool': tool, 'tokens': {'in': sum(size(m['text']) for m in messages), 'out': size(text) or 5}}
`,N=`"""\`import turtle\` where no window can open: the app (src/py/worker.ts) and scripts/py/tracer.py run this file as the module \`turtle\`. Same names and same rules as
the module of Python (checked against it by scripts/test-turtle.py), so a program also runs on a computer. It writes down what is drawn; the page draws it (src/lesson/code/Turtle.tsx)."""
import contextlib, json, math

_page = None  # in the app: puts the picture on the page
_MOST = 20000
_ops, _pens, _bg, _mode = [], [], ['white', 'white'], [1.0]


class TurtleGraphicsError(Exception): pass
class Terminator(Exception): pass


class Vec2D(tuple):
    def __new__(cls, x, y): return tuple.__new__(cls, (x, y))
    def __add__(self, o): return Vec2D(self[0] + o[0], self[1] + o[1])
    def __sub__(self, o): return Vec2D(self[0] - o[0], self[1] - o[1])
    def __mul__(self, o): return self[0] * o[0] + self[1] * o[1] if isinstance(o, Vec2D) else Vec2D(self[0] * o, self[1] * o)
    def __rmul__(self, o): return Vec2D(self[0] * o, self[1] * o)
    def __neg__(self): return Vec2D(-self[0], -self[1])
    def __abs__(self): return math.hypot(*self)
    def __repr__(self): return '(%.2f,%.2f)' % self


def _num(x):
    if isinstance(x, bool) or not isinstance(x, (int, float)): raise TypeError(f'a number is needed here, not {x!r}')
    return x
_NAMES = set('''aliceblue antiquewhite aqua aquamarine azure beige bisque black blanchedalmond blue blueviolet brown burlywood cadetblue chartreuse chocolate coral cornflowerblue cornsilk crimson cyan darkblue
darkcyan darkgoldenrod darkgray darkgreen darkgrey darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkslategrey darkturquoise darkviolet
deeppink deepskyblue dimgray dimgrey dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite gold goldenrod gray green greenyellow grey honeydew hotpink indianred indigo ivory khaki lavender
lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightgrey lightpink lightsalmon lightseagreen lightskyblue lightslategray lightslategrey
lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue
mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orange orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru pink plum powderblue purple red
rosybrown royalblue saddlebrown salmon sandybrown seagreen seashell sienna silver skyblue slateblue slategray slategrey snow springgreen steelblue tan teal thistle tomato turquoise violet wheat white
whitesmoke yellow yellowgreen'''.split())
def _color(c):
    """what was given -> (what turtle gives back, what the page draws)"""
    if isinstance(c, str):
        k = c.replace(' ', '').lower()
        if k in _NAMES: return c, k
        if k[:1] == '#' and len(k) in (4, 7) and all(x in '0123456789abcdef' for x in k[1:]):
            v = [int(x, 16) * (17 if len(k) == 4 else 1) for x in (k[1:] if len(k) == 4 else (k[1:3], k[3:5], k[5:]))]; return tuple(x * _mode[0] / 255 for x in v), k
    elif isinstance(c, (tuple, list)) and len(c) == 3 and all(isinstance(x, (int, float)) and 0 <= x <= _mode[0] for x in c):
        return tuple(c), '#%02x%02x%02x' % tuple(round(x * 255 / _mode[0]) for x in c)
    raise TurtleGraphicsError(f'bad color string: {c}' if isinstance(c, str) else f'bad color sequence: {c}')
def _put(op):
    if len(_ops) >= _MOST: raise TurtleGraphicsError(f'That is more than {_MOST:,} lines. Does a loop never stop?')
    _ops.append(op)


class Turtle:
    def __init__(self, shape='classic', undobuffersize=1000, visible=True):
        self._pos, self._head, self._full, self._down, self._width, self._pen, self._fill, self._seen, self._poly, self._speed, self._shape = Vec2D(0, 0), 0.0, 360.0, True, 1, ('black', 'black'), ('black', 'black'), visible, None, 3, shape
        _pens.append(self)
    # moving
    def _go(self, x, y, draw=True):
        to = Vec2D(round(x, 9) + 0.0, round(y, 9) + 0.0)
        if self._poly: self._poly[1].append(list(to))
        if draw and self._down: _put(['l', *self._pos, *to, self._pen[1], self._width])
        self._pos = to
    def forward(self, distance):
        a = math.radians(self._head); _num(distance); self._go(self._pos[0] + distance * math.cos(a), self._pos[1] + distance * math.sin(a))
    def backward(self, distance): self.forward(-_num(distance))
    def _turn(self, a): self._head = round((self._head + a * 360 / self._full) % 360, 9) % 360
    def left(self, angle): self._turn(_num(angle))
    def right(self, angle): self._turn(-_num(angle))
    def setheading(self, to_angle): self._head = _num(to_angle) * 360 / self._full % 360
    def goto(self, x, y=None):
        if y is None: x, y = x
        self._go(_num(x), _num(y))
    def teleport(self, x=None, y=None, *, fill_gap=False):
        cut = self._poly and not fill_gap
        if cut: self.end_fill()
        self._go(self._pos[0] if x is None else x, self._pos[1] if y is None else y, False)
        if cut: self.begin_fill()
    def setx(self, x): self._go(_num(x), self._pos[1])
    def sety(self, y): self._go(self._pos[0], _num(y))
    def home(self): self.goto(0, 0); self._head = 0.0
    def circle(self, radius, extent=None, steps=None):
        full = self._full; extent = full if extent is None else extent; frac = abs(extent) / full
        steps = steps or 1 + int(min(11 + abs(radius) / 6, 59) * frac); w = extent / steps; l = 2 * radius * math.sin(math.radians(w / 2 * 360 / full))
        if radius < 0: l, w = -l, -w
        self._turn(w / 2)
        for _ in range(steps): self.forward(l); self._turn(w)
        self._turn(-w / 2)
    def dot(self, size=None, *color):
        if not color and isinstance(size, (str, tuple)): size, color = None, (size,)
        c = _color(color if len(color) == 3 else color[0])[1] if color else self._pen[1]
        _put(['d', *self._pos, (size or max(self._width + 4, 2 * self._width)) / 2, c])
    def stamp(self): _put(['s', *self._pos, self._head, self._pen[1], self._fill[1]]); return len(_ops)
    def write(self, arg, move=False, align='left', font=('Arial', 8, 'normal')): _put(['t', *self._pos, str(arg), font[1] if len(font) > 1 else 8, self._pen[1], align, 'bold' if 'bold' in font[2:] else ''])
    # the pen
    def penup(self): self._down = False
    def pendown(self): self._down = True
    def isdown(self): return self._down
    def pensize(self, width=None):
        if width is None: return self._width
        self._width = _num(width)
    def pencolor(self, *c):
        if not c: return self._pen[0]
        self._pen = _color(c if len(c) == 3 else c[0])
    def fillcolor(self, *c):
        if not c: return self._fill[0]
        self._fill = _color(c if len(c) == 3 else c[0])
    def color(self, *c):
        if not c: return self._pen[0], self._fill[0]
        a, b = (c[0], c[1]) if len(c) == 2 else (c[0] if len(c) == 1 else c,) * 2; self._pen, self._fill = _color(a), _color(b)
    def begin_fill(self): op = ['f', None, '', 0]; _put(op); self._poly = op, [list(self._pos)]
    def filling(self): return self._poly is not None
    def end_fill(self):
        if self._poly:
            op, pts = self._poly; self._poly = None
            if len(pts) > 2: op[1:] = pts, self._fill[1], len(_ops)
    @contextlib.contextmanager
    def fill(self):
        self.begin_fill()
        try: yield
        finally: self.end_fill()
    def clone(self): t = Turtle(); t.__dict__.update({**self.__dict__, '_poly': None}); return t
    # looking
    def position(self): return self._pos
    def xcor(self): return self._pos[0]
    def ycor(self): return self._pos[1]
    def heading(self): return self._head / 360 * self._full
    def _to(self, x, y): x = x._pos if isinstance(x, Turtle) else x if y is None else (x, y); return Vec2D(x[0] - self._pos[0], x[1] - self._pos[1])
    def distance(self, x, y=None): return abs(self._to(x, y))
    def towards(self, x, y=None): d = self._to(x, y); return round(math.degrees(math.atan2(d[1], d[0])), 10) % 360 / 360 * self._full
    def isvisible(self): return self._seen
    def hideturtle(self): self._seen = False
    def showturtle(self): self._seen = True
    def shape(self, name=None):
        if name is None: return self._shape
        self._shape = name
    def shapesize(self, *a, **k): pass
    def speed(self, speed=None):
        if speed is None: return self._speed
        self._speed = {'fastest': 0, 'fast': 10, 'normal': 6, 'slow': 3, 'slowest': 1}.get(speed, speed)
    def degrees(self, fullcircle=360.0): self._full = float(fullcircle)
    def radians(self): self._full = 2 * math.pi
    def clear(self): _ops.clear()
    def reset(self): v = self._seen; _pens.remove(self); self.__init__(visible=v); _ops.clear()
    def undo(self): raise TurtleGraphicsError('undo doesn’t work in the app')
    def getscreen(self): return Screen()
    fd, bk, back, rt, lt, seth, setpos, setposition, pu, up, pd, down, width, pos, ht, st, turtlesize = forward, backward, backward, right, left, setheading, goto, goto, penup, penup, pendown, pendown, pensize, position, hideturtle, showturtle, shapesize
Pen = RawTurtle = RawPen = Turtle


class _Screen:
    def bgcolor(self, *c):
        if not c: return _bg[0]
        _bg[:] = _color(c if len(c) == 3 else c[0])
    def colormode(self, cmode=None):
        if cmode is None: return _mode[0]
        _mode[0] = float(cmode) if cmode == 1 else int(cmode)
    def title(self, titlestring): pass
    def setup(self, *a, **k): pass
    def screensize(self, *a, **k): return (400, 300)
    def window_width(self): return 400
    def window_height(self): return 400
    def tracer(self, *a, **k): pass
    def update(self): pass
    def delay(self, *a): pass
    def turtles(self): return list(_pens)
    def clear(self): _ops.clear(); _pens.clear(); _bg[:] = 'white', 'white'
    clearscreen = clear
    def _no(self, *a, **k): raise TurtleGraphicsError('Keys, clicks and timers of turtle don’t work in the app. They do on a computer.')
    onkey = onkeypress = onkeyrelease = onclick = onscreenclick = ontimer = textinput = numinput = _no
    def listen(self, *a): pass
    def mainloop(self): pass
    def exitonclick(self): pass
    def bye(self): pass
    done = mainloop
_screen = _Screen()
def Screen(): return _screen
def _show():
    if _page and (_ops or _pens): _page(_all())
def _far(): return [len(_ops), _now()]  # for the steps of a film
def _now(): return [[round(p._pos[0], 2), round(p._pos[1], 2), round(p._head, 2), p._pen[1], p._fill[1]] for p in _pens if p._seen]
def _all(): return json.dumps({'turtle': [[*o[:3], o[3]] if o[0] == 'f' else [round(x, 2) if isinstance(x, float) else x for x in o] for o in _ops if o[0] != 'f' or o[1]], 'bg': _bg[1], 'pens': _now()})


_first = []
def _alone(name):  # turtle.forward(100) without a turtle of one's own: the module keeps one
    def f(*a, **k):
        if not _first: _first.append(Turtle())
        return getattr(_first[0], name)(*a, **k)
    f.__name__ = name; return f
for _n in dir(Turtle):
    if _n[0] != '_': globals()[_n] = _alone(_n)
for _n in dir(_Screen):
    if _n[0] != '_' and _n not in ('clear', 'onclick'): globals()[_n] = getattr(_screen, _n)
__all__ = [_n for _n in globals() if _n[0] != '_' and _n not in ('contextlib', 'json', 'math')]
`;const b="trinity-python",t=s=>postMessage(s),E=WebAssembly.Memory.prototype.grow;WebAssembly.Memory.prototype.grow=function(s){if(this.buffer.byteLength+s*65536>536870912)throw new RangeError("enough");return E.call(this,s)};const I=String.raw`
import sys, types, builtins, traceback, os, shutil, json, re, time, warnings, importlib, io, asyncio
import _tri
_FILE, _ROOT, _LIMIT = '<you>', '/tmp/you', 20000
_clean, _path = dict(builtins.__dict__), list(sys.path)

_mono, _sleep, _CLOCKS = time.monotonic, time.sleep, {n: getattr(time, n) for n in ('time', 'monotonic', 'perf_counter')}

class _Ask(BaseException):
    """No typed line is left: the program stops here, and is played again with one line more when the learner has typed it."""

class _Keys:
    """The keyboard. typed: the lines so far; at: when each was typed (seconds after the start), so that a replay lives through the same hours:
    clocks go back to the first run, and a sleep before the last typed line takes no time."""
    def __init__(self, typed, at):
        self.typed, self.used, self.asked = typed, 0, False
        self.at = at if len(at) > len(typed) else [0] * (len(typed) + 1); self.t0 = _mono(); self.skew = -self.at[-1]
    def replaying(self): return self.used < len(self.typed)
    def next(self):
        line = self.typed[self.used]; self.used += 1; self.skew = self.at[self.used] - self.at[-1] - (_mono() - self.t0); return line
_keys = _Keys([], [])

def _sleep_now(s, /):
    if s < 0: raise ValueError('sleep length must be non-negative')
    if _keys.replaying(): _keys.skew += s
    else: _sleep(s)
def _input(prompt='', /):
    out = sys.stdout
    if not _keys.asked: out.write(str(prompt))
    if _keys.asked or not _keys.replaying():
        if not _keys.asked:
            _keys.asked = True
            for o in _deaf: o.flush(); o.deaf = True
            _tri.asks()
        sys.monitoring.set_events(4, sys.monitoring.events.LINE)  # a bare except would catch us and go on: from here on every line of the program stops it
        raise _Ask
    line = _keys.next()
    if isinstance(out, _Out): out.echo(line)
    else: out.write(line + '\n')
    return line
class _Loop(asyncio.BaseEventLoop):
    """asyncio.run needs a loop that can wait inside a plain call; Pyodide's own can't. Nothing arrives from outside here (no sockets), so waiting is sleeping until the next timer."""
    def __init__(self): super().__init__(); self._selector = self
    def select(self, timeout):
        if timeout is None: raise RuntimeError('every task is waiting for something that never comes')
        if timeout > 0: _sleep_now(timeout)
        return []
    def _process_events(self, events): pass
    def _write_to_self(self): pass
def _arun(main, *, debug=None, loop_factory=None):
    old = asyncio.events._get_running_loop()
    if isinstance(old, _Loop): raise RuntimeError('asyncio.run() cannot be called from a running event loop')
    asyncio.events._set_running_loop(None)
    try:
        with asyncio.Runner(debug=debug, loop_factory=loop_factory or _Loop) as r: return r.run(main)
    finally: asyncio.events._set_running_loop(old)
_arun.__name__ = _arun.__qualname__ = 'run'; _arun.__module__ = 'asyncio.runners'; asyncio.run = _arun

_deaf = []
def _wall(code, line):
    if code.co_filename == _FILE or code.co_filename.startswith(_ROOT): raise _Ask
sys.monitoring.use_tool_id(4, 'trinity'); sys.monitoring.register_callback(4, sys.monitoring.events.LINE, _wall)

class _In(io.TextIOBase):
    def readable(self): return True
    def readline(self, size=-1, /): return _input() + '\n'

class _Out(io.TextIOBase):
    """Collects print()s, sends them on in pieces (so an endless loop still shows its first lines) and stops listening when it gets silly."""
    def __init__(self, send=None): self.send, self.buf, self.n, self.cut, self.sent, self.t = send, [], 0, False, 0, _mono(); self.u, self.echoes, self.deaf, self.all = 0, [], False, ''
    def writable(self): return True
    def write(self, s):
        if not isinstance(s, str): raise TypeError(f"write() argument must be str, not {type(s).__name__}")
        if self.deaf: return len(s)
        room = _LIMIT - self.n
        if room <= 0: self.cut = self.cut or bool(s); return len(s)
        if len(s) > room: self.cut = True
        self.all += s[:room]; self.buf.append(s[:room]); self.n += min(len(s), room); self.u += len(s[:room]) + sum(ord(c) > 0xffff for c in s[:room]) # u: as JavaScript counts
        if self.send: # the first pieces go at once: a silent endless loop may follow, and then nothing gets out any more
            now = _mono(); self.sent += 1
            if self.sent < 200 or self.cut or now - self.t > .1: self.t = now; self.flush()
        return len(s)
    def flush(self):
        if self.send and self.buf: self.send(''.join(self.buf)); self.buf.clear()
    def echo(self, line): # what somebody typed shows up in the output, like in a terminal; echoes: where
        a = self.u; self.write(line); self.echoes.append([a, self.u]); self.write('\n')
    def text(self): return ''.join(self.buf)

def _error(e, lo, hi, mine):
    """The last line of the traceback, and the line of the learner's own part it points at."""
    if isinstance(e, SyntaxError) and e.filename == _FILE:
        n = (e.lineno or 1) - lo
        said = re.sub(r'on line (\d+)', lambda m: f'on line {int(m[1]) - lo}' if int(m[1]) > lo else 'above', e.msg or 'invalid syntax')
        last = max((i for i, l in enumerate(mine, 1) if l.strip()), default=1)
        return {'err': f'{type(e).__name__}: {said}', 'errLine': min(n, last) if n > 0 else None, 'where': 'mine' if n > 0 else 'before'}
    line, where, tb = None, None, e.__traceback__
    while tb:
        if tb.tb_frame.f_code.co_filename == _FILE:
            n = tb.tb_lineno
            if lo < n <= hi: line, where = n - lo, 'mine'
            elif where != 'mine': where = 'before' if n <= lo else 'after'
        tb = tb.tb_next
    try: text = ''.join(traceback.TracebackException(type(e), e, e.__traceback__, limit=-3, lookup_lines=False).format_exception_only(show_group=True)).strip()
    except BaseException: text = type(e).__name__
    return {'err': text[:400], 'errLine': line, 'where': where}

_QUOTES = str.maketrans('’‘“”', "''\"\"")  # the editor straightens curly quotes, so a text that differs only there is the same
def _api():
    '''FastAPI without threads and without a server: plain functions are called directly, and TestClient talks to the app in our own loop'''
    import anyio.to_thread, httpx, fastapi, fastapi.responses
    async def direct(f, *args, **kwargs): return f(*args)
    anyio.to_thread.run_sync = direct
    class TestClient:
        __test__ = False
        def __init__(self, app, base_url='http://testserver', raise_server_exceptions=True, headers=None, **_): self.app, self.base, self.hard, self.headers, self.cookies = app, base_url, raise_server_exceptions, headers or {}, httpx.Cookies()
        def request(self, method, url, **kw):
            async def go():
                async with httpx.AsyncClient(transport=httpx.ASGITransport(app=self.app, raise_app_exceptions=self.hard), base_url=self.base, headers=self.headers, cookies=self.cookies, follow_redirects=kw.pop('follow_redirects', True)) as c:
                    a = await c.request(method, url, **kw); self.cookies.update(c.cookies); return a
            return asyncio.run(go())
        def __enter__(self): return self
        def __exit__(self, *a): pass
    for m in ('get', 'post', 'put', 'patch', 'delete', 'head', 'options'): setattr(TestClient, m, lambda self, url, _m=m.upper(), **kw: self.request(_m, url, **kw))
    for n in ('fastapi.testclient', 'starlette.testclient'): m = types.ModuleType(n); m.TestClient = TestClient; sys.modules[n] = m
    fastapi.testclient = sys.modules['fastapi.testclient']
def _types():
    from mypy import api  # noqa: the first check then fills /tmp/mypy, and all later ones are fast
def _xl():
    '''openpyxl: a saved workbook is also shown on the page, its first rows as a table'''
    from openpyxl.workbook import Workbook
    old = Workbook.save
    def save(self, filename):
        old(self, filename); ws = self.active
        rows = [[{'t': '' if c.value is None else str(c.value), **({'b': 1} if c.font.b else {}), **({'n': 1} if isinstance(c.value, (int, float)) and not isinstance(c.value, bool) else {})} for c in row] for row in ws.iter_rows(max_row=min(ws.max_row, 14), max_col=min(ws.max_column, 7))]
        _tri.pic(json.dumps({'file': os.path.basename(str(filename)), 'tab': ws.title, 'rows': rows, 'more': max(0, ws.max_row - 14)}))
    Workbook.save = save
def _pil():
    '''Pillow without a window: show() puts the picture on the page'''
    import base64; from PIL import Image
    def show(self, title=None):
        b = io.BytesIO(); (self if self.mode in ('RGB', 'RGBA', 'L', 'P') else self.convert('RGB')).save(b, format='png'); _tri.pic(base64.b64encode(b.getvalue()).decode())
    Image.Image.show = show
    old = Image.Image.save
    def save(self, fp, format=None, **kw):
        old(self, fp, format, **kw)
        if kw.get('save_all') and str(fp).lower().endswith('.gif'): _tri.pic(base64.b64encode(open(fp, 'rb').read()).decode())  # a film: the page plays it
    Image.Image.save = save
def _plt():
    '''matplotlib without a window: show() sends the chart to the page and closes it, as somebody would close the window'''
    import matplotlib, base64; matplotlib.use('agg'); import matplotlib.pyplot as plt
    def show(*args, **kwargs):
        for n in plt.get_fignums()[:6]:
            b = io.BytesIO(); plt.figure(n).savefig(b, format='png', bbox_inches='tight'); _tri.pic(base64.b64encode(b.getvalue()).decode())
        plt.close('all')
    plt.show = show; _plt_new()
def _plt_new():
    m = sys.modules.get('matplotlib')
    if m and 'matplotlib.pyplot' in sys.modules: sys.modules['matplotlib.pyplot'].close('all'); m.rcdefaults(); m.rcParams.update({'figure.figsize': (4.8, 3.4), 'figure.dpi': 150})
def _like(v, w, loose):
    if isinstance(v, str) and isinstance(w, str): return v.translate(_QUOTES) == w.translate(_QUOTES)
    if isinstance(w, dict): return isinstance(v, dict) and v.keys() == w.keys() and all(_like(v[k], w[k], loose) for k in w)  # a defaultdict or a Counter is a dict too
    if loose and type(v) in (int, float) and type(w) in (int, float): return v == w or abs(v - w) <= 1e-9 * max(1, abs(w))
    if type(v) is not type(w): return False
    return len(v) == len(w) and all(_like(a, b, loose) for a, b in zip(v, w)) if isinstance(w, (list, tuple)) else v == w
def _same(v, got, want, loose=False):
    if got == want: return True
    if type(v).__module__.split('.')[0] in ('numpy', 'pandas') and hasattr(v, 'tolist'): v = v.tolist(); got = repr(v)  # np.int64(3) is as good as 3, an array as good as a list
    if got == want: return True
    if '{' not in want and not loose and not any(q in want for q in '’‘“”'): return False
    try: return _like(v, eval(want, {}), loose)   # sets and dicts: the order they print in is nobody's fault. loose (code practice): 5.0 is as good as 5
    except Exception: return False

class _Meter:
    '''the camera asks how much has been printed so far, counted as JavaScript does'''
    def __init__(self, out): self.out = out
    @property
    def n(self): return self.out.u
_film_ns = {}
def _camera(text, tree, out, pen=None):
    if not _film_ns: exec(compile(_FILM, 'film.py', 'exec'), _film_ns); _film_ns.update(FILE=_FILE, MAX_STEPS=400, HALT=True, Stop=_Ask)
    m = _Meter(out); m.pen = pen and pen._far
    return _film_ns['Film'](text, tree, m)
def _run(job):
    global _keys
    job = json.loads(job); _keys = _Keys(job.get('typed') or [], job.get('at') or [])
    mine = job['src'].split('\n'); lo = len(job['before']); hi = lo + len(mine)
    text = '\n'.join([*job['before'], *mine, *job['after']]) + '\n'
    b = builtins.__dict__
    for k in [k for k in b if k not in _clean]: del b[k]
    b.update(_clean); b['input'] = _input
    os.chdir('/'); shutil.rmtree(_ROOT, ignore_errors=True); os.makedirs(_ROOT); os.chdir(_ROOT)
    if re.search(r'\b(pytest|mypy|trinity)\b', text): open('main.py', 'w').write(text); job['file'] = _ROOT + '/main.py'
    if 'trinity' in text: m = sys.modules['trinity'] = types.ModuleType('trinity'); exec(compile(_HELP, 'trinity.py', 'exec'), m.__dict__); m.offset = lo; m._page = _tri.pic
    pen = sys.modules['turtle'] = types.ModuleType('turtle') if 'turtle' in text else None
    if pen: exec(compile(_SKETCH, 'turtle.py', 'exec'), pen.__dict__); pen._page = _tri.pic
    else: del sys.modules['turtle']
    sys.path[:] = [_ROOT, *_path]; importlib.invalidate_caches(); sys.setrecursionlimit(1000)
    main = types.ModuleType('__main__'); ns = main.__dict__; ns.update({'__file__': job['file']} if job.get('file') else {}); keep = sys.modules['__main__']; sys.modules['__main__'] = main
    out, log, res = _Out(_tri.out), _Out(_tri.log), {}
    old = sys.stdout, sys.stderr, sys.stdin; sys.stdout, sys.stderr, sys.stdin = out, log, _In(); _deaf[:] = [out, log]
    time.sleep = _sleep_now
    for n, f in _CLOCKS.items(): setattr(time, n, lambda f=f, k=_keys: f() + k.skew)
    _plt_new()
    if 'random' in text and job.get('seed') is not None: import random; random.seed(job['seed']) # the same luck in every replay of one run
    had = set(sys.modules)
    # Python stays warm between two runs: what a program changes inside a module (random.choice = ..., plt.show = ...) must not reach the next one
    named = {w for w in re.findall(r'[\w.]+', text)}; named |= {a + '.' + b for a in named for b in ('pyplot',) if a == 'matplotlib'}; kept = [(m, dict(vars(m))) for n in named if (m := sys.modules.get(n)) and n not in ('__main__', 'sys')]
    try:
        with warnings.catch_warnings():
            warnings.simplefilter('ignore')
            film = None
            try:
                if job.get('film'):
                    import ast
                    tree = compile(text, _FILE, 'exec', ast.PyCF_ONLY_AST, dont_inherit=True); prog = compile(tree, _FILE, 'exec', dont_inherit=True); film = _camera(text, tree, out, pen); film.start()
                    try: exec(prog, ns)
                    finally: film.stop()
                else: exec(compile(text, _FILE, 'exec', dont_inherit=True), ns)
            except SystemExit: pass
            except _Ask: pass
            except BaseException as e: res = _error(e, lo, hi, mine)
            sys.monitoring.set_events(4, 0); out.flush(); log.flush()
            if pen and not film and not _keys.asked: pen._show()
            if _keys.asked: res = {'asks': True} # whatever happened after that never happened
            if film: return json.dumps({**res, 'trace': film.pack(out.all, res.get('err')), 'halted': film.count > 400, 'used': _keys.used, 'echo': out.echoes, **({'sketch': pen._all()} if pen and (pen._ops or pen._pens) else {})})
            used = most = _keys.used
            if not res:
                res['tests'] = []
                for t in job['tests']:
                    sys.stdout = said = _Out(); _deaf[:] = [said, log]; r = {'call': t['call'], 'want': t['is']}
                    _keys.used = used # every call finds the lines that the program itself left over
                    try:
                        v = eval(compile(t['call'], '<test>', 'eval', dont_inherit=True), ns); got = repr(v)
                        r |= {'got': got[:300], 'ok': _same(v, got, t['is'], job.get('loose'))}
                    except BaseException as e: r |= {'got': '', 'ok': False, **({} if _keys.asked else _error(e, lo, hi, mine))}
                    sys.monitoring.set_events(4, 0); most = max(most, _keys.used)
                    r['said'] = said.text(); r['echo'] = said.echoes; res['tests'].append(r)
                    if _keys.asked: r |= {'got': '', 'ok': False}; res['asks'] = r['asks'] = True; break
            res['used'], res['echo'] = most, out.echoes
    finally:
        sys.monitoring.set_events(4, 0); sys.stdout, sys.stderr, sys.stdin = old; time.sleep = _sleep
        for n, f in _CLOCKS.items(): setattr(time, n, f)
        sys.modules['__main__'] = keep
        for m, d in kept:
            now = vars(m)
            for k, v in d.items():
                if now.get(k, now) is not v: now[k] = v
        for n in named - had: # loaded by this program, and changed by it
            if n in sys.modules and re.search(r'\b' + re.escape(n) + r'\.\w+\s*=(?!=)', text): del sys.modules[n]
        for k in set(sys.modules) - had:
            if (getattr(sys.modules[k], '__file__', None) or '').startswith(_ROOT) or k == 'main': del sys.modules[k]   # modules the program wrote itself
        ns.clear()
    res['cut'] = out.cut
    return json.dumps(res)
_run
`;let m=null,p=0,l=null;const w=new Set;async function k(s,a,h=!0){const n=typeof caches>"u"?null:await caches.open(b).catch(()=>null),o=(e,i)=>i*(e.endsWith(".zip")?1:e.endsWith(".wasm")?.37:.21),r=Object.entries(a).reduce((e,[i,c])=>e+o(i,c),0);let f=0,d=-1;const _=e=>{f+=e;const i=Math.min(100,Math.floor(f/r*100));i!==d&&t({pct:d=i})};if(await Promise.all(Object.entries(a).map(async([e,i])=>{const c=s+e;if(await(n==null?void 0:n.match(c))){_(o(e,i));return}const u=await fetch(c);if(!u.ok||!u.body)throw new Error(`${e}: ${u.status}`);const v=[],S=u.body.getReader();let y=0;for(;;){const{done:F,value:g}=await S.read();if(F)break;v.push(g),y+=g.length,_(o(e,g.length))}if(y!==i)throw new Error(`${e}: ${y} of ${i} bytes`);await(n==null?void 0:n.put(c,new Response(new Blob(v),{headers:{"Content-Type":u.headers.get("Content-Type")??"application/octet-stream"}})).catch(()=>{}))})),h)for(const e of await(n==null?void 0:n.keys())??[])e.url.startsWith(s)||n.delete(e)}onmessage=async({data:s})=>{if(s.load){try{await k(s.load.base,s.load.sizes),t({starting:!0});const{loadPyodide:n}=await import(s.load.base+"pyodide.mjs");l=await n({indexURL:s.load.base}),l.registerJsModule("_tri",{out:r=>t({out:r,id:p}),log:r=>t({log:r,id:p}),asks:()=>t({asks:!0,id:p}),pic:r=>t({pic:r,id:p})});const o=l.toPy({__name__:"bench"});o.set("_FILM",x),o.set("_HELP",T),o.set("_SKETCH",N),l.globals.set("__bench",o),m=l.runPython(I,{globals:o}),m(JSON.stringify({before:[],src:`x = [n for n in range(3)]
print(f"{x}")`,after:[],tests:[{call:"nope",is:""}]})),t({ready:!0})}catch(n){t({fail:String(n)})}return}if(s.pkg){const{base:n,sizes:o,names:r}=s.pkg;try{await k(n,o,!1),t({starting:!0});const f=l.runPython("import site; site.getsitepackages()[0]"),d=typeof caches>"u"?null:await caches.open(b).catch(()=>null);for(const e of Object.keys(o))if(!w.has(e)){const i=await(d==null?void 0:d.match(n+e))??await fetch(n+e);l.unpackArchive(await i.arrayBuffer(),"whl",{extractDir:f}),w.add(e)}const _={matplotlib:"_plt()",fastapi:"_api()",mypy:"_types()",openpyxl:"_xl()",PIL:"_pil()"};for(const e of r)_[e]?l.runPython(`import warnings
with warnings.catch_warnings():
    warnings.simplefilter("ignore"); ${_[e]}`,{globals:l.globals.get("__bench")}):l.runPython("import "+e);t({got:r})}catch(f){t({nopkg:String(f)})}return}const{id:a,...h}=s.run;p=a;try{t({done:JSON.parse(m(JSON.stringify(h))),id:a})}catch(n){t({dead:String(n),id:a})}}})();
