  // ============ CODEX II — IRON CITADEL: Walls of Logic ============
  {
    id: 11, div: 2, emoji: "🔗", title: "Forging the Chain",
    intro: "Sentinel Maral stands at the iron gates, two chain links in hand. \"Words can be joined, recruit. Watch.\"",
    steps: [
      { type: 'concept', title: 'String concatenation with +', body: 'The <code>+</code> operator joins two strings into one. It does not add a space for you — you must include spaces yourself. Both sides must be strings; mixing a string and a number will raise a <code>TypeError</code>.' },
      { type: 'code', code: 'first = "Iron"\nsecond = "Citadel"\nfull = first + " " + second\nprint(full)' },
      { type: 'concept', title: 'Numbers vs. strings', body: 'Quotes change everything. <code>"5" + "3"</code> joins text and gives <code>"53"</code>. Without quotes, <code>5 + 3</code> adds numbers and gives <code>8</code>. Always check whether your value is a string or a number before joining.' }
    ],
    quiz: [
      { q: 'What does this print?\nprint("Iron" + "Gate")', opts: ['Iron Gate', 'IronGate', 'Iron+Gate', 'Error'], a: 1 },
      { q: 'What does this print?\nprint("5" + "3")', opts: ['8', '53', '"53"', 'Error'], a: 1 },
      { q: 'Which line joins name and a greeting correctly?', opts: ['greet = "Hi " + name', 'greet = "Hi " name', 'greet = "Hi ", name', 'greet = "Hi " and name'], a: 0 }
    ]
  },
  {
    id: 12, div: 2, emoji: "🗝", title: "The Marked Key",
    intro: "Maral hefts a key etched with runes. \"Each slot in the f-string is a keyhole. Drop a value in, and the lock turns.\"",
    steps: [
      { type: 'concept', title: 'f-strings build text from values', body: 'Prefix a string with <code>f</code> and put any variable inside <code>{ }</code>. Python replaces the braces with the value. Cleaner than using <code>+</code>, and it works with numbers without conversion: <code>f"x = {x}"</code>.' },
      { type: 'code', code: 'name = "Xavier"\nage = 18\nprint(f"Recruit {name} is {age}.")' }
    ],
    quiz: [
      { q: 'What does this print?\nx = 7\nprint(f"x = {x}")', opts: ['x = 7', 'x = {x}', 'x = "7"', 'Error'], a: 0 },
      { q: 'Which prefix marks an f-string?', opts: ['s', 'f', 'p', 'str'], a: 1 },
      { q: 'What does this print?\nname = "Iron"\nprint(f"{name}{name}")', opts: ['Iron Iron', 'IronIron', '{name}{name}', 'Iron + Iron'], a: 1 }
    ]
  },
  {
    id: 13, div: 2, emoji: "🛡", title: "Polish the Shield",
    intro: "A row of dented shields lines the drill yard. Maral hands you a cloth. \"Strings have tools to clean and shape them. Learn the four basics.\"",
    steps: [
      { type: 'concept', title: 'Four string tools', body: 'Use <code>.upper()</code> to make all caps, <code>.lower()</code> to make all small, and <code>.strip()</code> to trim spaces from both ends. <code>len(s)</code> returns how many characters are in the string. Originals are not changed — these return new strings.' },
      { type: 'code', code: 'shout = "halt".upper()\nquiet = "RUN".lower()\nclean = "  iron  ".strip()\nprint(shout, quiet, clean)\nprint(len("citadel"))' }
    ],
    quiz: [
      { q: 'What does "iron".upper() return?', opts: ['iron', 'IRON', 'Iron', 'Error'], a: 1 },
      { q: 'What does len("guard") return?', opts: ['4', '5', '6', '"5"'], a: 1 },
      { q: 'What does "  hi  ".strip() return?', opts: ['"  hi  "', '"hi  "', '"  hi"', '"hi"'], a: 3 }
    ]
  },
  {
    id: 14, div: 2, emoji: "⚖️", title: "Weight of Truth",
    intro: "Sentinel Maral gestures to the great brass scales in the citadel hall. \"Every comparison gives one of two answers: True, or False. Nothing else.\"",
    steps: [
      { type: 'concept', title: 'Comparisons return booleans', body: 'The operators <code>==</code> (equal), <code>!=</code> (not equal), <code>&lt;</code>, <code>&gt;</code>, <code>&lt;=</code>, and <code>&gt;=</code> compare two values and return <code>True</code> or <code>False</code>. Note: <code>=</code> assigns, but <code>==</code> compares. Mixing them is a common rookie error.' },
      { type: 'code', code: 'print(5 > 3)\nprint(7 == 7)\nprint("a" != "b")\nprint(4 <= 4)' }
    ],
    quiz: [
      { q: 'What does this print?\nprint(10 > 4)', opts: ['10', '4', 'True', 'False'], a: 2 },
      { q: 'Which operator means "not equal"?', opts: ['!=', '<>', '=/=', '~='], a: 0 },
      { q: 'What does this print?\nprint(3 == 3.0)', opts: ['True', 'False', 'Error', '3'], a: 0 }
    ]
  },
  {
    id: 15, div: 2, emoji: "🚪", title: "The First Gate",
    intro: "A single iron door. Maral places a torch in your hand. \"If the path is clear, step through. If not, the door stays shut. That is all an <code>if</code> does.\"",
    steps: [
      { type: 'concept', title: 'if runs code only when True', body: 'An <code>if</code> statement runs its indented block only when the condition is <code>True</code>. End the line with a colon, then indent the body by 4 spaces. If the condition is <code>False</code>, Python skips the block entirely and moves on.' },
      { type: 'code', code: 'age = 19\nif age >= 18:\n    print("Pass through.")\nprint("Done.")' }
    ],
    quiz: [
      { q: 'What does this print?\nx = 5\nif x > 3:\n    print("yes")', opts: ['yes', 'no', 'nothing', 'Error'], a: 0 },
      { q: 'What ends the if-line?', opts: ['Semicolon ;', 'Colon :', 'Period .', 'Nothing'], a: 1 },
      { q: 'What does this print?\nx = 2\nif x > 10:\n    print("big")\nprint("end")', opts: ['big', 'end', 'big\\nend', 'nothing'], a: 1 }
    ]
  },
  {
    id: 16, div: 2, emoji: "⛓", title: "Two Paths, One Choice",
    intro: "Maral plants two banners — one black, one white. \"Every guard must answer yes or no. <code>else</code> is the path you take when the <code>if</code> says no.\"",
    steps: [
      { type: 'concept', title: 'if / else picks one of two branches', body: 'Pair an <code>if</code> with an <code>else</code> to handle both outcomes. Exactly one branch will run — never both, never neither. Indent each block by 4 spaces. The <code>else</code> line takes no condition, just a colon.' },
      { type: 'code', code: 'pw = "iron"\nif pw == "iron":\n    print("Welcome.")\nelse:\n    print("Halt.")' }
    ],
    quiz: [
      { q: 'What does this print?\nx = 3\nif x > 5:\n    print("big")\nelse:\n    print("small")', opts: ['big', 'small', 'big\\nsmall', 'nothing'], a: 1 },
      { q: 'In an if/else, how many branches run?', opts: ['Always both', 'Exactly one', 'Zero or one', 'Depends on input'], a: 1 },
      { q: 'Does else take a condition?', opts: ['Yes, always', 'Yes, optional', 'No, just a colon', 'Only with =='], a: 2 }
    ]
  },
  {
    id: 17, div: 2, emoji: "🏰", title: "The Three-Tower Sort",
    intro: "Three towers rise from the wall: north, east, south. Maral points at each. \"Sort each recruit to one tower. Use <code>elif</code> to add more paths between <code>if</code> and <code>else</code>.\"",
    steps: [
      { type: 'concept', title: 'if / elif / else — first match wins', body: 'Add as many <code>elif</code> branches as you need between <code>if</code> and <code>else</code>. Python checks each condition top-down and runs the first one that is <code>True</code> — the rest are skipped, even if they would also be true. The <code>else</code> at the end is optional.' },
      { type: 'code', code: 'score = 75\nif score >= 90:\n    print("Gold")\nelif score >= 70:\n    print("Silver")\nelse:\n    print("Bronze")' }
    ],
    quiz: [
      { q: 'What does this print?\nn = 50\nif n > 100:\n    print("A")\nelif n > 10:\n    print("B")\nelse:\n    print("C")', opts: ['A', 'B', 'C', 'B\\nC'], a: 1 },
      { q: 'If two elif conditions are True, which runs?', opts: ['Both', 'The last one', 'The first one', 'Neither'], a: 2 },
      { q: 'Is the final else required?', opts: ['Yes, always', 'No, optional', 'Only with elif', 'Only with =='], a: 1 }
    ]
  },
  {
    id: 18, div: 2, emoji: "⚔️", title: "Twin Blades of Logic",
    intro: "Maral lifts two short blades. \"<code>and</code> needs both true. <code>or</code> needs only one. <code>not</code> flips the answer. Drill them until they are reflex.\"",
    steps: [
      { type: 'concept', title: 'and, or, not combine booleans', body: '<code>and</code> returns <code>True</code> only if both sides are true. <code>or</code> returns <code>True</code> if at least one side is true. <code>not</code> flips a bool: <code>not True</code> is <code>False</code>. Python uses these words — never <code>&amp;&amp;</code> or <code>||</code>.' },
      { type: 'code', code: 'age = 20\nhas_pass = True\nif age >= 18 and has_pass:\n    print("Enter.")\nprint(not False)' }
    ],
    quiz: [
      { q: 'What does this print?\nprint(True and False)', opts: ['True', 'False', 'Error', 'None'], a: 1 },
      { q: 'What does this print?\nprint(True or False)', opts: ['True', 'False', 'Error', 'None'], a: 0 },
      { q: 'What does this print?\nprint(not True)', opts: ['True', 'False', '0', 'Error'], a: 1 }
    ]
  },
  {
    id: 19, div: 2, emoji: "🪨", title: "Gate Within a Gate",
    intro: "An outer wall. Then a second wall behind it. Maral nods. \"Sometimes one check leads to another. Place an <code>if</code> inside an <code>if</code> — but keep it shallow. Depth breeds bugs.\"",
    steps: [
      { type: 'concept', title: 'Nested if — one level deep', body: 'You can place an <code>if</code> block inside another <code>if</code> block. The inner check only runs when the outer one is <code>True</code>. Indent the inner block by another 4 spaces (8 total). Keep nesting shallow — one level is plenty for now.' },
      { type: 'code', code: 'age = 19\npass_ok = True\nif age >= 18:\n    if pass_ok:\n        print("Enter.")\n    else:\n        print("No pass.")' }
    ],
    quiz: [
      { q: 'What does this print?\nage = 15\nif age >= 18:\n    if age >= 21:\n        print("adult")\n    else:\n        print("teen")\nprint("done")', opts: ['adult', 'teen', 'done', 'teen\\ndone'], a: 2 },
      { q: 'How many spaces of indent does the inner block use?', opts: ['2', '4', '8', '0'], a: 2 },
      { q: 'When does the inner if run?', opts: ['Always', 'Only when outer if is True', 'Only when outer if is False', 'Never'], a: 1 }
    ]
  },
  {
    id: 20, div: 2, emoji: "🎯", title: "BOSS — The Citadel Trial",
    intro: "The drill yard goes silent. Maral stands at the final gate. \"One trial, recruit. A guard-check. Take an age and a password. Decide who passes, who waits, who turns back. Use everything.\"",
    steps: [
      { type: 'concept', title: 'Synthesis: input + comparison + branching + logic', body: 'Combine <code>input()</code>, <code>int()</code>, comparison operators, <code>if</code>/<code>elif</code>/<code>else</code>, and <code>and</code>/<code>or</code> to build a guard check. Read inputs, compare against rules, print the verdict. Indent every branch by 4 spaces. First matching branch wins.' },
      { type: 'code', code: 'age = int(input("Age? "))\npw = input("Password? ").strip().lower()\nif age >= 18 and pw == "iron":\n    print("Pass through, recruit.")\nelif age >= 18:\n    print("Wrong password. Wait.")\nelse:\n    print("Too young. Turn back.")' },
      { type: 'concept', title: "Maral's verdict", body: 'You wired together inputs, cleaned a string with <code>.strip().lower()</code>, compared values, combined two conditions with <code>and</code>, and routed three outcomes through <code>if</code>/<code>elif</code>/<code>else</code>. The Iron Citadel stands behind you. Onward to the next codex.' }
    ],
    quiz: [
      { q: 'In the boss code, what runs if age=20 and pw="iron"?', opts: ['Pass through, recruit.', 'Wrong password. Wait.', 'Too young. Turn back.', 'Nothing'], a: 0 },
      { q: 'What runs if age=25 and pw="bronze"?', opts: ['Pass through, recruit.', 'Wrong password. Wait.', 'Too young. Turn back.', 'Error'], a: 1 },
      { q: 'What runs if age=15 and pw="iron"?', opts: ['Pass through, recruit.', 'Wrong password. Wait.', 'Too young. Turn back.', 'All three'], a: 2 }
    ]
  },
