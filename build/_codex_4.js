  // ============ CODEX IV — CRYSTAL SANCTUM: Architecture of Code ============
  {
    id: 31, div: 4, emoji: "🔧", title: "The First Blueprint",
    intro: "Architect Selene unrolls a clean blueprint: a tool you can summon by name, again and again.",
    steps: [
      { type: 'concept', title: 'A function is a reusable block of code', body: 'Use <code>def name():</code> to define a function. The indented body runs only when you <em>call</em> it with <code>name()</code>. A function with no <code>return</code> hands back <code>None</code>. Defining is drawing the blueprint; calling is constructing the room.' },
      { type: 'code', code: 'def greet():\n    print("Welcome, traveler")\n\ngreet()\ngreet()' }
    ],
    quiz: [
      { q: 'How many times does "Welcome, traveler" print?\ndef greet():\n    print("Welcome, traveler")\n\ngreet()\ngreet()', opts: ['0', '1', '2', 'Error'], a: 2 },
      { q: 'What does this print?\ndef ping():\n    print("ping")\n\nx = ping()\nprint(x)', opts: ['ping then ping', 'ping then None', 'None then ping', 'Error'], a: 1 },
      { q: 'Which line DEFINES a function (without calling it)?', opts: ['greet()', 'def greet():', 'print(greet)', 'return greet'], a: 1 }
    ]
  },
  {
    id: 32, div: 4, emoji: "🧩", title: "Tools That Take Inputs",
    intro: "Selene labels parameters at the door of the blueprint — every tool needs intake slots.",
    steps: [
      { type: 'concept', title: 'Parameters carry inputs in; return carries a result out', body: 'Names listed inside <code>def add(a, b):</code> are <em>parameters</em>. The values you pass at call time are <em>arguments</em>. <code>return</code> sends a value back to the caller — the function ends there. Without <code>return</code>, the function gives back <code>None</code>.' },
      { type: 'code', code: 'def add(a, b):\n    return a + b\n\ntotal = add(3, 5)\nprint(total)' }
    ],
    quiz: [
      { q: 'What does this print?\ndef double(x):\n    return x * 2\n\nprint(double(7))', opts: ['7', '14', '2', 'None'], a: 1 },
      { q: 'A function with no return statement gives back…', opts: ['0', '""', 'None', 'Error'], a: 2 },
      { q: 'What does this print?\ndef sub(a, b):\n    return a - b\n\nprint(sub(10, 3))', opts: ['13', '7', '-7', 'None'], a: 1 }
    ]
  },
  {
    id: 33, div: 4, emoji: "🗝", title: "Defaults and Named Inputs",
    intro: "A blueprint with sensible defaults still works when callers leave slots empty.",
    steps: [
      { type: 'concept', title: 'Default values + keyword arguments', body: 'A default value like <code>def greet(name="friend"):</code> is used when the caller omits that argument. Keyword arguments such as <code>greet(name="Xavier")</code> name the slot explicitly, so order does not matter. Defaults make tools forgiving; keywords make calls readable.' },
      { type: 'code', code: 'def greet(name="friend"):\n    return "Hello, " + name\n\nprint(greet())\nprint(greet("Xavier"))\nprint(greet(name="Selene"))' }
    ],
    quiz: [
      { q: 'In def greet(name="friend"), what is "friend"?', opts: ['the function name', 'the parameter name', 'the default value', 'a global variable'], a: 2 },
      { q: 'What does this print?\ndef greet(name="friend"):\n    return "Hi " + name\n\nprint(greet())', opts: ['Hi', 'Hi friend', 'Hi name', 'Error'], a: 1 },
      { q: 'What does this print?\ndef power(base, exp=2):\n    return base ** exp\n\nprint(power(3))', opts: ['3', '6', '9', '27'], a: 2 }
    ]
  },
  {
    id: 34, div: 4, emoji: "💎", title: "Rooms and Their Walls",
    intro: "Architect Selene marks each room: variables drawn inside stay inside.",
    steps: [
      { type: 'concept', title: 'Local variables live only inside their function', body: 'A variable created inside a function is <em>local</em> — it exists only while the function runs. A variable defined at the top of the file is <em>module-level</em>. Assigning a name inside a function builds a new local; it does not change a same-named variable outside.' },
      { type: 'code', code: 'count = 10\n\ndef bump():\n    count = 99\n    print("inside:", count)\n\nbump()\nprint("outside:", count)' }
    ],
    quiz: [
      { q: 'What does this print?\ncount = 10\n\ndef bump():\n    count = 99\n    print(count)\n\nbump()\nprint(count)', opts: ['99 then 99', '10 then 10', '99 then 10', '10 then 99'], a: 2 },
      { q: 'A variable created inside a function is…', opts: ['module-level', 'local to that function', 'shared with all functions', 'always None'], a: 1 },
      { q: 'What happens?\ndef show():\n    print(msg)\n\nshow()', opts: ['prints nothing', 'prints None', 'NameError', 'prints "msg"'], a: 2 }
    ]
  },
  {
    id: 35, div: 4, emoji: "🔮", title: "The Crystal Map",
    intro: "Selene reveals the Crystal Map — every facet a key, every glow a value.",
    steps: [
      { type: 'concept', title: 'Dictionaries map keys to values', body: 'A dict is written with braces: <code>{"key": value}</code>. Look up a value with <code>d["key"]</code>. Keys are usually strings or numbers; values can be anything. Asking for a key that does not exist raises <code>KeyError</code>. Use <code>d.get("k")</code> to get <code>None</code> instead of an error.' },
      { type: 'code', code: 'pilot = {"name": "Xavier", "rank": 3}\nprint(pilot["name"])\nprint(pilot["rank"])' }
    ],
    quiz: [
      { q: 'What does this print?\nd = {"a": 1, "b": 2}\nprint(d["a"])', opts: ['a', '1', '2', 'KeyError'], a: 1 },
      { q: 'What happens?\nd = {"a": 1}\nprint(d["missing"])', opts: ['None', '""', '0', 'KeyError'], a: 3 },
      { q: 'What does this print?\nd = {"a": 1}\nprint(d.get("missing"))', opts: ['None', '0', '""', 'KeyError'], a: 0 }
    ]
  },
  {
    id: 36, div: 4, emoji: "📐", title: "Reading the Map",
    intro: "Every dict offers three readings: its keys, its values, and the pairs that bind them.",
    steps: [
      { type: 'concept', title: 'Keys, values, items, membership, updates', body: '<code>d.keys()</code> lists keys, <code>d.values()</code> lists values, <code>d.items()</code> yields key/value pairs. <code>"k" in d</code> tests membership against keys. Assign with <code>d["k"] = v</code> — adds a new pair if the key is new, or replaces the value if it already exists.' },
      { type: 'code', code: 'd = {"a": 1, "b": 2}\nd["c"] = 3\nd["a"] = 99\nprint(d)\nprint("b" in d)\nprint(len(d))' }
    ],
    quiz: [
      { q: 'What does this print?\nd = {"a": 1, "b": 2}\nd["c"] = 3\nprint(len(d))', opts: ['1', '2', '3', '4'], a: 2 },
      { q: 'What does this print?\nd = {"a": 1}\nd["a"] = 99\nprint(d["a"])', opts: ['1', '99', 'None', 'KeyError'], a: 1 },
      { q: 'What does this print?\nd = {"a": 1, "b": 2}\nprint("a" in d)', opts: ['True', 'False', '1', 'Error'], a: 0 }
    ]
  },
  {
    id: 37, div: 4, emoji: "🪞", title: "Locked Crystal: Tuples",
    intro: "Some crystals are sealed: their facets are fixed at the moment they are cut.",
    steps: [
      { type: 'concept', title: 'Tuples are like lists, but immutable', body: 'A tuple uses parentheses: <code>(1, 2, 3)</code>. You can index it with <code>t[0]</code>, but you cannot reassign items — <code>t[0] = 9</code> raises <code>TypeError</code>. Tuples are useful for fixed records (coordinates, RGB, paired returns) where the shape must not change.' },
      { type: 'code', code: 'point = (3, 5)\nprint(point[0])\nprint(point[1])\nprint(len(point))' }
    ],
    quiz: [
      { q: 'What does this print?\nt = (10, 20, 30)\nprint(t[1])', opts: ['10', '20', '30', 'Error'], a: 1 },
      { q: 'What happens?\nt = (1, 2, 3)\nt[0] = 9', opts: ['t becomes (9,2,3)', 'TypeError', 'IndexError', 'NameError'], a: 1 },
      { q: 'Which is a TUPLE?', opts: ['[1, 2, 3]', '{1, 2, 3}', '(1, 2, 3)', '{"a": 1}'], a: 2 }
    ]
  },
  {
    id: 38, div: 4, emoji: "🧊", title: "The Set Vault",
    intro: "Selene racks unique crystals in the vault — duplicates are quietly discarded.",
    steps: [
      { type: 'concept', title: 'Sets hold unique items', body: 'A set is written with braces but no key/value pairs: <code>{1, 2, 3}</code>. Duplicates are removed automatically. Use <code>.add(x)</code> to insert and <code>a.union(b)</code> to combine two sets without changing either — it returns a new set. Sets are unordered, so do not rely on insertion order.' },
      { type: 'code', code: 'nums = {1, 2, 2, 3, 3, 3}\nprint(len(nums))\nnums.add(4)\nprint(len(nums))\ncombined = {1, 2}.union({2, 3})\nprint(len(combined))' }
    ],
    quiz: [
      { q: 'What does this print?\ns = {1, 2, 2, 3, 3, 3}\nprint(len(s))', opts: ['1', '3', '6', 'Error'], a: 1 },
      { q: 'What does this print?\na = {1, 2}\nb = a.union({2, 3})\nprint(len(b))', opts: ['2', '3', '4', '5'], a: 1 },
      { q: 'What does this print?\ns = {1, 2}\ns.add(2)\nprint(len(s))', opts: ['1', '2', '3', 'Error'], a: 1 }
    ]
  },
  {
    id: 39, div: 4, emoji: "🛠", title: "Catching Cracks",
    intro: "A sound blueprint plans for the cracks: when the crystal fails, the workshop keeps running.",
    steps: [
      { type: 'concept', title: 'try / except handles errors gracefully', body: 'Wrap risky code in <code>try:</code>. If an exception fires, Python jumps to the matching <code>except:</code> block instead of crashing. The lines after the failing line in <code>try</code> are skipped. Use this for parsing input, missing keys, or anything outside your control.' },
      { type: 'code', code: 'try:\n    n = int("abc")\n    print("parsed:", n)\nexcept ValueError:\n    print("bad input")\n\nprint("workshop continues")' }
    ],
    quiz: [
      { q: 'What does this print?\ntry:\n    n = int("abc")\n    print("ok")\nexcept ValueError:\n    print("bad")', opts: ['ok', 'bad', 'ok then bad', 'Error'], a: 1 },
      { q: 'What does this print?\ntry:\n    n = int("5")\n    print(n)\nexcept ValueError:\n    print("bad")', opts: ['5', 'bad', '5 then bad', 'None'], a: 0 },
      { q: 'When the try block raises an exception, Python…', opts: ['stops the program', 'ignores it silently', 'jumps to the except block', 'restarts the try block'], a: 2 }
    ]
  },
  {
    id: 40, div: 4, emoji: "🏛", title: "BOSS — The Sanctum Trial",
    intro: "Architect Selene seals the sanctum doors. Synthesize: a function that loops, builds a dictionary, and survives bad input.",
    steps: [
      { type: 'concept', title: 'The full blueprint: function + loop + dict + try/except', body: 'A real tool combines every Codex so far. This trial defines a function that walks a list, parses each entry, counts the valid ones into a dict, and shrugs off the broken ones. Lists give order, loops give repetition, dicts give lookup, functions give reuse, and try/except gives resilience.' },
      { type: 'code', code: 'def tally(words):\n    counts = {}\n    for w in words:\n        try:\n            key = w.lower()\n            counts[key] = counts.get(key, 0) + 1\n        except AttributeError:\n            pass\n    return counts\n\nprint(tally(["A", "b", "a", "B", "a"]))' },
      { type: 'concept', title: 'Read the result', body: 'The function returns a dict like <code>{"a": 3, "b": 2}</code>. Each key is a lowercased word; each value is its count. <code>counts.get(key, 0)</code> returns <code>0</code> when the key is new, so the increment always works. Because the result is returned, the caller can use it freely.' }
    ],
    quiz: [
      { q: 'What does this print?\ndef tally(items):\n    d = {}\n    for x in items:\n        d[x] = d.get(x, 0) + 1\n    return d\n\nprint(tally(["a","b","a"]))', opts: ['{"a": 1, "b": 1}', '{"a": 2, "b": 1}', '{"a": 3}', '["a","b","a"]'], a: 1 },
      { q: 'In counts.get(key, 0), what does the 0 do?', opts: ['raises an error if missing', 'replaces the value with 0', 'is returned when key is missing', 'deletes the key'], a: 2 },
      { q: 'What does this print?\ndef safe_int(s):\n    try:\n        return int(s)\n    except ValueError:\n        return -1\n\nprint(safe_int("7") + safe_int("oops"))', opts: ['7', '6', '-1', 'Error'], a: 1 }
    ]
  },
