// Codex Mythica — 60-stage Python codex, true beginner → quant-ready
// Inlined into the PWA. No module exports.

const COACHES = [
  { div: 1, name: "Acolyte Vey",          emoji: "🕯",  color: "#94a3b8", tagline: "Light a candle. Read the rune. Begin." },
  { div: 2, name: "Sentinel Maral",       emoji: "🛡",  color: "#cbd5e1", tagline: "Logic is a wall. Every brick a truth or a lie." },
  { div: 3, name: "Loop Magus Therion",   emoji: "🌀", color: "#fbbf24", tagline: "Once is luck. Ten thousand times is mastery." },
  { div: 4, name: "Architect Selene",     emoji: "📐", color: "#22d3ee", tagline: "Design once. Reuse forever. Crash never." },
  { div: 5, name: "Astral Sage Numa",     emoji: "🪐", color: "#38bdf8", tagline: "The stars compute their orbits. Now you compute yours." },
  { div: 6, name: "Mythic Oracle Eira",   emoji: "👁", color: "#a855f7", tagline: "I have seen what you become. Walk through, Acolyte." }
];

const DIVISIONS = [
  { id: 1, name: "Hollow Spire",     subtitle: "First Light",            color: "#94a3b8", crest: "🕯",  coachIdx: 0 },
  { id: 2, name: "Iron Citadel",     subtitle: "Walls of Logic",         color: "#cbd5e1", crest: "🛡",  coachIdx: 1 },
  { id: 3, name: "Gilded Vault",     subtitle: "The Repeating Glyph",    color: "#fbbf24", crest: "🌀", coachIdx: 2 },
  { id: 4, name: "Crystal Sanctum",  subtitle: "Architecture of Code",   color: "#22d3ee", crest: "📐", coachIdx: 3 },
  { id: 5, name: "Astral Bastion",   subtitle: "Numerical Mastery",      color: "#38bdf8", crest: "🪐", coachIdx: 4 },
  { id: 6, name: "Mythic Archive",   subtitle: "The Quant Awakening",    color: "#a855f7", crest: "👁", coachIdx: 5 }
];

const STAGES = [
  // ============ CODEX I — HOLLOW SPIRE: First Light ============
  {
    id: 1, div: 1, emoji: "📜", title: "First Incantation",
    intro: "Acolyte Vey lights a candle and turns to you. \"Every mage begins by speaking. In Python, we speak through print.\"",
    steps: [
      { type: 'concept', title: 'print speaks aloud', body: '<code>print()</code> shows things on the screen. Whatever you place inside the parentheses appears as output. Text must be wrapped in quotes, like <code>"Hello"</code>. Without quotes, Python will hunt for a name and find nothing.' },
      { type: 'code', code: 'print("Hello, Codex.")\nprint("The spire awakens.")' }
    ],
    quiz: [
      { q: 'Which line prints HI to the screen?', opts: ['print(HI)', 'print("HI")', 'say("HI")', 'show HI'], a: 1 },
      { q: 'What appears?\nprint("Glow")', opts: ['Glow', '"Glow"', 'print Glow', 'nothing'], a: 0 },
      { q: 'Where does the text you want shown go?', opts: ['outside the brackets', 'inside the parentheses', 'after print', 'before print'], a: 1 }
    ]
  },
  {
    id: 2, div: 1, emoji: "🕯", title: "Many Voices, One Breath",
    intro: "Two candles flicker side by side, their flames leaning toward each other.",
    steps: [
      { type: 'concept', title: 'commas join arguments', body: 'You can pass several things to <code>print()</code> by separating them with commas. Python places one space between each item automatically. This is gentler than gluing strings together.' },
      { type: 'code', code: 'print("spire", "of", "stone")\nprint("dust", 7, "tomes")' }
    ],
    quiz: [
      { q: 'What does this print?\nprint("a", "b")', opts: ['ab', 'a b', 'a,b', '"a" "b"'], a: 1 },
      { q: 'What does this print?\nprint("rune", 3)', opts: ['rune3', 'rune 3', '"rune" 3', 'Error'], a: 1 },
      { q: 'What separates items inside print()?', opts: ['semicolon ;', 'comma ,', 'period .', 'plus +'], a: 1 }
    ]
  },
  {
    id: 3, div: 1, emoji: "✨", title: "Whispers in the Margin",
    intro: "Acolyte Vey points to faded notes scribbled in the margin of an open tome. \"These were never read aloud.\"",
    steps: [
      { type: 'concept', title: 'comments are silent', body: 'A line that begins with <code>#</code> is a comment. Python ignores it. Use comments to leave notes for yourself or other mages who read your spell. They never appear in the output.' },
      { type: 'code', code: '# This line is a quiet whisper\nprint("loud")\nprint("clear") # also a whisper here' }
    ],
    quiz: [
      { q: 'What does this print?\n# print("ghost")\nprint("real")', opts: ['ghost', 'real', 'ghost\\nreal', 'nothing'], a: 1 },
      { q: 'Which symbol begins a comment?', opts: ['//', '/*', '#', '--'], a: 2 },
      { q: 'Why use comments?', opts: ['to slow code', 'to leave notes', 'to print extra', 'to fix errors'], a: 1 }
    ]
  },
  {
    id: 4, div: 1, emoji: "🔮", title: "Twin Quotes",
    intro: "A pair of crystal sigils hover above the page — one curled, one straight. Both bind text the same way.",
    steps: [
      { type: 'concept', title: 'single or double', body: 'Python accepts both <code>\'single\'</code> and <code>"double"</code> quotes for strings. They behave the same. The trick: if your text contains an apostrophe, wrap it in double quotes — and the other way around.' },
      { type: 'code', code: 'print(\'candle\')\nprint("candle")\nprint("Vey\'s tome")' }
    ],
    quiz: [
      { q: 'Which line runs without error?', opts: ['print(\'it\'s\')', 'print("it\'s")', 'print(it\'s)', 'print(it"s)'], a: 1 },
      { q: 'Are \'hi\' and "hi" different strings in Python?', opts: ['yes, very', 'no, identical', 'only on Mondays', 'only with numbers'], a: 1 },
      { q: 'What does this print?\nprint("spire")', opts: ['"spire"', 'spire', '\'spire\'', 'Error'], a: 1 }
    ]
  },
  {
    id: 5, div: 1, emoji: "📖", title: "Whole and Half Numbers",
    intro: "Vey traces two glyphs in the dust: a clean ring, and a ring split by a tiny dot.",
    steps: [
      { type: 'concept', title: 'int vs float', body: 'An <code>int</code> is a whole number like <code>7</code> or <code>-3</code>. A <code>float</code> carries a decimal point, like <code>3.14</code> or <code>2.0</code>. Even <code>2.0</code> is a float, not an int. Math between them produces a float.' },
      { type: 'code', code: 'print(4 + 3)\nprint(4 + 3.0)\nprint(10 / 2)' }
    ],
    quiz: [
      { q: 'What does this print?\nprint(4 + 3)', opts: ['7', '7.0', '"7"', '43'], a: 0 },
      { q: 'What does this print?\nprint(4 + 3.0)', opts: ['7', '7.0', '"7"', 'Error'], a: 1 },
      { q: 'What does this print?\nprint(10 / 2)', opts: ['5', '5.0', '"5"', '2'], a: 1 }
    ]
  },
  {
    id: 6, div: 1, emoji: "🌟", title: "Yes, No, and Nothing Else",
    intro: "Two runes glow on the wall — one bright, one dim. There is no third.",
    steps: [
      { type: 'concept', title: 'True and False', body: 'A <code>bool</code> holds one of two values: <code>True</code> or <code>False</code>. Capital first letter — Python is strict. Comparisons like <code>3 > 1</code> produce a bool. Booleans are the seed of every decision a program will ever make.' },
      { type: 'code', code: 'print(True)\nprint(False)\nprint(3 > 1)\nprint(2 == 5)' }
    ],
    quiz: [
      { q: 'What does this print?\nprint(3 > 1)', opts: ['True', 'False', '1', 'yes'], a: 0 },
      { q: 'What does this print?\nprint(2 == 5)', opts: ['True', 'False', '0', 'Error'], a: 1 },
      { q: 'Which is a valid boolean in Python?', opts: ['true', 'TRUE', 'True', '"True"'], a: 2 }
    ]
  },
  {
    id: 7, div: 1, emoji: "⚡", title: "Naming the Flame",
    intro: "Acolyte Vey hands you a small lantern. \"Give it a name. From now on, when you call that name, the lantern answers.\"",
    steps: [
      { type: 'concept', title: 'the equals sign binds', body: 'A variable stores a value under a name. Use <code>=</code> to bind: <code>name = value</code>. The name on the left, the value on the right. After binding, the name can be used anywhere the value would go.' },
      { type: 'code', code: 'spire = "Hollow"\nfloors = 10\nprint(spire)\nprint(floors)' }
    ],
    quiz: [
      { q: 'What does this print?\nx = 5\nprint(x)', opts: ['x', '5', '"5"', 'Error'], a: 1 },
      { q: 'Which side of = holds the name?', opts: ['left', 'right', 'either', 'neither'], a: 0 },
      { q: 'What does this print?\na = 2\nb = 3\nprint(a + b)', opts: ['23', '5', 'a+b', '"5"'], a: 1 }
    ]
  },
  {
    id: 8, div: 1, emoji: "🪶", title: "Lawful Sigils",
    intro: "A worn scroll lists the rules of naming. Break them and the candle gutters out.",
    steps: [
      { type: 'concept', title: 'naming rules', body: 'Variable names use letters, digits, and underscores — but never start with a digit. <code>snake_case</code> is the Python custom: lowercase words joined by underscores. Reserved words like <code>if</code>, <code>for</code>, or <code>print</code> should not be used as names.' },
      { type: 'code', code: 'candle_count = 3\nspire_name = "Hollow"\nprint(candle_count, spire_name)' }
    ],
    quiz: [
      { q: 'Which name is INVALID?', opts: ['candle_count', '_vey', 'spire2', '2spire'], a: 3 },
      { q: 'Which follows Python custom?', opts: ['CandleCount', 'candle_count', 'candlecount', 'CANDLE-COUNT'], a: 1 },
      { q: 'Which name should you AVOID?', opts: ['runes', 'tome', 'for', 'spire1'], a: 2 }
    ]
  },
  {
    id: 9, div: 1, emoji: "🗝", title: "The Listening Door",
    intro: "Acolyte Vey opens a small wooden door. \"Through this, the world speaks back. Whatever they say comes to you as text.\"",
    steps: [
      { type: 'concept', title: 'input reads a line', body: '<code>input()</code> pauses the program and waits for the user to type a line and press Enter. Whatever they typed is returned as a string — always a string, even if they typed digits. You usually save it into a variable.' },
      { type: 'code', code: 'name = input("Your name? ")\nprint("Welcome,", name)' }
    ],
    quiz: [
      { q: 'What type does input() always return?', opts: ['int', 'float', 'str', 'bool'], a: 2 },
      { q: 'After input(), the program...', opts: ['skips ahead', 'pauses for typing', 'crashes', 'prints "input"'], a: 1 },
      { q: 'If the user types 7, what is stored?\nx = input()', opts: ['the int 7', 'the float 7.0', 'the string "7"', 'True'], a: 2 }
    ]
  },
  {
    id: 10, div: 1, emoji: "🏛", title: "The Spire Trial",
    intro: "Acolyte Vey kneels and lights a circle of ten candles. \"This is your first trial. Everything you have learned must speak together now. Step into the ring.\"",
    steps: [
      { type: 'concept', title: 'changing the shape', body: 'Use <code>int()</code>, <code>float()</code>, and <code>str()</code> to convert between types. Since <code>input()</code> always hands you a string, you must convert before doing math. <code>int("7")</code> becomes <code>7</code>. <code>str(7)</code> becomes <code>"7"</code>. The wrong shape, and the spell fails.' },
      { type: 'code', code: 'age_text = input("Age? ")\nage = int(age_text)\nnext_year = age + 1\nprint("Next year:", next_year)' },
      { type: 'concept', title: 'the trial', body: 'In this trial you will face mixed glyphs — variables, prints, types, and conversions woven together. Read each line carefully. The spire rewards calm sight, not speed.' }
    ],
    quiz: [
      { q: 'What does this print?\nx = "5"\ny = int(x) + 2\nprint(y)', opts: ['7', '"7"', '52', 'Error'], a: 0 },
      { q: 'What does this print?\nn = 4\nprint("count: " + str(n))', opts: ['count: 4', 'count: "4"', 'Error', 'count:4'], a: 0 },
      { q: 'What does this print?\na = float("2.5")\nb = int(3)\nprint(a + b)', opts: ['5', '5.5', '"5.5"', 'Error'], a: 1 }
    ]
  },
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
  // ============ CODEX III — GILDED VAULT: The Repeating Glyph ============
  {
    id: 21, div: 3, emoji: "📜", title: "The Scroll of Many",
    intro: "Loop Magus Therion unfurls a velvet scroll. Upon it, a row of names — bound together as one.",
    steps: [
      { type: 'concept', title: 'A list holds many values', body: 'A <code>list</code> is an ordered collection written with square brackets <code>[ ]</code> and commas. One name binds many values: <code>treasures = ["gold", "silver", "jade"]</code>. Lists may hold numbers, strings, or a mix. Print the whole list and Python shows it back, brackets and all.' },
      { type: 'code', code: 'treasures = ["gold", "silver", "jade"]\nprint(treasures)\nnumbers = [10, 20, 30]\nprint(numbers)' }
    ],
    quiz: [
      { q: 'What does this print?\nstuff = [1, 2, 3]\nprint(stuff)', opts: ['1 2 3', '[1, 2, 3]', '1, 2, 3', '(1, 2, 3)'], a: 1 },
      { q: 'Which is a valid list of strings?', opts: ['("a", "b", "c")', '{a, b, c}', '["a", "b", "c"]', '<a, b, c>'], a: 2 },
      { q: 'What is the type of <code>x = [42]</code>?', opts: ['int', 'list', 'tuple', 'str'], a: 1 }
    ]
  },
  {
    id: 22, div: 3, emoji: "💰", title: "Index of the Vault",
    intro: "Each chest in the vault wears a number. The first chest? Zero. The Magus smiles — counting, he says, begins where most beginnings end.",
    steps: [
      { type: 'concept', title: 'Indexing reaches into a list', body: 'Use <code>my_list[i]</code> to grab one item. Python indexes from <code>0</code>, so the first item is <code>[0]</code>, the second <code>[1]</code>, and so on. A negative index counts from the end: <code>[-1]</code> is the last item, <code>[-2]</code> the second-to-last.' },
      { type: 'code', code: 'gems = ["ruby", "sapphire", "topaz", "opal"]\nprint(gems[0])\nprint(gems[2])\nprint(gems[-1])' }
    ],
    quiz: [
      { q: 'What does this print?\nx = ["a", "b", "c"]\nprint(x[1])', opts: ['a', 'b', 'c', 'error'], a: 1 },
      { q: 'What does <code>nums[-1]</code> return when <code>nums = [10, 20, 30, 40]</code>?', opts: ['10', '20', '30', '40'], a: 3 },
      { q: 'Which index gives the FIRST element of a list?', opts: ['-1', '0', '1', 'first'], a: 1 }
    ]
  },
  {
    id: 23, div: 3, emoji: "⛓", title: "Forging the Chain",
    intro: "The Magus chains links into a longer chain. Add, remove, measure — the vault grows and shrinks at his command.",
    steps: [
      { type: 'concept', title: 'Lists can grow, shrink, and join', body: '<code>len(my_list)</code> reports how many items are inside. <code>my_list.append(x)</code> adds <code>x</code> to the end. <code>my_list.pop()</code> removes AND returns the last item. The <code>+</code> operator joins two lists into one new list. Each tool reshapes the chain.' },
      { type: 'code', code: 'coins = [1, 2, 3]\ncoins.append(4)\nprint(coins)\nprint(len(coins))\nmore = coins + [5, 6]\nprint(more)' }
    ],
    quiz: [
      { q: 'What does <code>len([10, 20, 30])</code> return?', opts: ['2', '3', '30', '60'], a: 1 },
      { q: 'After this code, what is <code>x</code>?\nx = [1, 2, 3]\nx.append(4)', opts: ['[1, 2, 3]', '[4, 1, 2, 3]', '[1, 2, 3, 4]', '4'], a: 2 },
      { q: 'What does <code>[1, 2] + [3, 4]</code> evaluate to?', opts: ['[4, 6]', '[1, 2, 3, 4]', '10', '[[1,2],[3,4]]'], a: 1 }
    ]
  },
  {
    id: 24, div: 3, emoji: "🗂", title: "Slicing the Hoard",
    intro: "A glyph cleaves the scroll. Therion lifts only a section — a slice of the whole, untouched yet apart.",
    steps: [
      { type: 'concept', title: 'Slices take a sub-list', body: '<code>my_list[a:b]</code> returns items from index <code>a</code> up to (but NOT including) <code>b</code>. Leave <code>a</code> blank for the start: <code>[:2]</code>. Leave <code>b</code> blank for the end: <code>[2:]</code>. Slicing makes a new list — the original is unchanged.' },
      { type: 'code', code: 'nums = [10, 20, 30, 40, 50]\nprint(nums[1:3])\nprint(nums[:2])\nprint(nums[2:])' }
    ],
    quiz: [
      { q: 'What does <code>[1, 2, 3, 4, 5][1:3]</code> return?', opts: ['[1, 2]', '[2, 3]', '[2, 3, 4]', '[1, 2, 3]'], a: 1 },
      { q: 'What does <code>[10, 20, 30, 40][:2]</code> return?', opts: ['[10, 20]', '[20, 30]', '[10, 20, 30]', '[30, 40]'], a: 0 },
      { q: 'What does <code>["a", "b", "c", "d"][2:]</code> return?', opts: ['["a", "b"]', '["b", "c"]', '["c", "d"]', '["a", "b", "c"]'], a: 2 }
    ]
  },
  {
    id: 25, div: 3, emoji: "🔁", title: "Walking the Vault",
    intro: "Loop Magus Therion conjures a row of glowing stones. One by one, he names them — and one by one, the loop obeys.",
    steps: [
      { type: 'concept', title: 'for loops walk every item', body: 'A <code>for</code> loop visits each item in a list, one at a time. Inside <code>for x in stuff:</code>, the variable <code>x</code> takes the value of each element on each pass. The indented block runs once per item — same code, fresh value, again and again.' },
      { type: 'code', code: 'gems = ["ruby", "sapphire", "topaz"]\nfor g in gems:\n    print(g)' }
    ],
    quiz: [
      { q: 'How many lines does this print?\nfor n in [1, 2, 3]:\n    print(n)', opts: ['1', '2', '3', '4'], a: 2 },
      { q: 'What is <code>x</code> after the loop?\nfor x in [10, 20, 30]:\n    pass', opts: ['10', '20', '30', 'undefined'], a: 2 },
      { q: 'Which line MUST be indented?', opts: ['the for line', 'the line inside the loop body', 'the print after the loop', 'no indentation needed'], a: 1 }
    ]
  },
  {
    id: 26, div: 3, emoji: "🔂", title: "The Range Glyph",
    intro: "A glyph spirals from zero outward. Therion taps it — numbers tumble forth, a sequence summoned without a list.",
    steps: [
      { type: 'concept', title: 'range() generates numbers', body: '<code>range(n)</code> produces the integers <code>0, 1, 2, ..., n-1</code> — that is, <code>n</code> numbers, starting at zero. <code>range(a, b)</code> goes from <code>a</code> up to (but NOT including) <code>b</code>. Use it with <code>for</code> when you need to repeat a fixed number of times.' },
      { type: 'code', code: 'for i in range(3):\n    print(i)\nfor j in range(2, 5):\n    print(j)' }
    ],
    quiz: [
      { q: 'What does <code>range(5)</code> generate?', opts: ['1, 2, 3, 4, 5', '0, 1, 2, 3, 4', '0, 1, 2, 3, 4, 5', '5 only'], a: 1 },
      { q: 'How many times does this loop run?\nfor i in range(4):\n    print(i)', opts: ['3', '4', '5', '0'], a: 1 },
      { q: 'What does <code>range(2, 5)</code> produce?', opts: ['2, 3, 4, 5', '2, 3, 4', '3, 4, 5', '0, 1, 2, 3, 4'], a: 1 }
    ]
  },
  {
    id: 27, div: 3, emoji: "⏳", title: "The Hourglass Echo",
    intro: "Sand falls. While it falls, the spell repeats. The Magus warns: forget to advance the counter, and the spell echoes forever.",
    steps: [
      { type: 'concept', title: 'while loops repeat by condition', body: 'A <code>while</code> loop runs as long as its condition is <code>True</code>. You must change something inside the loop — usually a counter — or it loops forever. The pattern <code>x = 0</code> then <code>while x &lt; 5: x += 1</code> runs the body 5 times before the condition turns False.' },
      { type: 'code', code: 'x = 0\nwhile x < 3:\n    print(x)\n    x += 1' }
    ],
    quiz: [
      { q: 'How many times does the body run?\nx = 0\nwhile x < 5:\n    x += 1', opts: ['4', '5', '6', 'forever'], a: 1 },
      { q: 'What happens if you forget <code>x += 1</code> inside <code>while x &lt; 3:</code>?', opts: ['runs once', 'runs 3 times', 'runs forever', 'syntax error'], a: 2 },
      { q: 'What is <code>x</code> after?\nx = 0\nwhile x < 4:\n    x += 1', opts: ['3', '4', '5', '0'], a: 1 }
    ]
  },
  {
    id: 28, div: 3, emoji: "🌀", title: "Break and Continue",
    intro: "Two runes glow in Therion's palm. One halts the spell; the other skips a beat. Mastery, he says, lies in knowing which to cast.",
    steps: [
      { type: 'concept', title: 'break exits, continue skips', body: '<code>break</code> exits the entire loop immediately — no more iterations. <code>continue</code> skips the rest of the current pass and jumps to the next iteration. Pair them with <code>if</code> to control flow: stop on a match, or skip values you do not want.' },
      { type: 'code', code: 'for n in [1, 2, 3, 4, 5]:\n    if n == 3:\n        break\n    print(n)' }
    ],
    quiz: [
      { q: 'What does this print?\nfor n in [1, 2, 3, 4]:\n    if n == 3:\n        break\n    print(n)', opts: ['1 2', '1 2 3', '1 2 3 4', '3'], a: 0 },
      { q: 'What does this print?\nfor n in [1, 2, 3, 4]:\n    if n == 2:\n        continue\n    print(n)', opts: ['1 2 3 4', '1 3 4', '2', '1 2 4'], a: 1 },
      { q: 'Which keyword EXITS the loop entirely?', opts: ['continue', 'pass', 'break', 'exit'], a: 2 }
    ]
  },
  {
    id: 29, div: 3, emoji: "🪙", title: "The Spiral Within",
    intro: "A loop within a loop — the inner spell completes in full for every turn of the outer. Therion calls it the spiral within the spiral.",
    steps: [
      { type: 'concept', title: 'Nested loops multiply work', body: 'A <code>for</code> loop inside another <code>for</code> loop runs the inner block fully on each pass of the outer. Two <code>range(3)</code> loops nested produce 3 × 3 = 9 total inner runs. Indent twice: outer body once, inner body twice.' },
      { type: 'code', code: 'for i in range(3):\n    for j in range(3):\n        print(i, j)' }
    ],
    quiz: [
      { q: 'How many lines does this print?\nfor i in range(3):\n    for j in range(3):\n        print(i, j)', opts: ['3', '6', '9', '12'], a: 2 },
      { q: 'What prints FIRST?\nfor i in range(2):\n    for j in range(2):\n        print(i, j)', opts: ['0 0', '0 1', '1 0', '1 1'], a: 0 },
      { q: 'How many lines does this print?\nfor i in range(2):\n    for j in range(4):\n        print(i, j)', opts: ['6', '8', '4', '2'], a: 1 }
    ]
  },
  {
    id: 30, div: 3, emoji: "🏆", title: "BOSS: The Vault Trial",
    intro: "The vault door rumbles open. Loop Magus Therion steps aside. Walk the list, weigh each coin, sum only those worthy — and the gold is yours.",
    steps: [
      { type: 'concept', title: 'Synthesis: loop + condition + accumulator', body: 'To sum certain items, start an accumulator at <code>0</code>, loop through the list, and use <code>if</code> to decide whether to add. <code>n % 2 == 0</code> is True for even numbers. Combine list, <code>for</code>, <code>if</code>, and <code>+=</code> to build a counter or filter.' },
      { type: 'code', code: 'total = 0\nfor n in [1, 2, 3, 4, 5, 6]:\n    if n % 2 == 0:\n        total += n\nprint(total)' },
      { type: 'concept', title: 'The same with range', body: 'The same shape works with <code>range()</code>. <code>range(1, 11)</code> gives <code>1..10</code>. Loop, test with <code>if</code>, accumulate. The Vault yields its gold to those who can echo a pattern with precision.' }
    ],
    quiz: [
      { q: 'What does this print?\ntotal = 0\nfor n in [1, 2, 3, 4, 5, 6]:\n    if n % 2 == 0:\n        total += n\nprint(total)', opts: ['9', '12', '21', '6'], a: 1 },
      { q: 'What does this print? (sum of 1..5)\ns = 0\nfor i in range(1, 6):\n    s += i\nprint(s)', opts: ['10', '15', '21', '6'], a: 1 },
      { q: 'How many odd numbers are in <code>range(1, 11)</code>?', opts: ['4', '5', '6', '10'], a: 1 }
    ]
  },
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
  // ============ CODEX V — ASTRAL BASTION: Numerical Mastery ============
  {
    id: 41, div: 5, emoji: "📂", title: "Opening The Star Logs",
    intro: "Astral Sage Numa lifts a leather-bound ledger from the observatory shelf. \"Every observation we ever made,\" she says, \"lives in files. Today you learn to open them — and to close them properly, so the page never tears.\"",
    steps: [
      { type: 'concept', title: 'with open() — the safe way to read a file', body: 'A file on disk is just text waiting to be read. Python opens it with <code>open("name.txt")</code>, but the safe pattern is <code>with open("name.txt") as f:</code> — the <code>with</code> block auto-closes the file when you leave it, even if something crashes. Inside the block, <code>f.read()</code> returns the whole file as one string, and <code>f.readlines()</code> returns a list of lines.' },
      { type: 'code', code: '# imagine prices.txt contains:\n# 100\n# 102\n# 101\n\nwith open("prices.txt") as f:\n    text = f.read()\nprint(text)\n\nwith open("prices.txt") as f:\n    lines = f.readlines()\nprint(lines)' }
    ],
    quiz: [
      { q: 'Why use <code>with open(...) as f:</code> instead of plain <code>open(...)</code>?', opts: ['It runs faster', 'It auto-closes the file when the block ends', 'It deletes the file after', 'It opens the file in write mode'], a: 1 },
      { q: 'What does <code>f.readlines()</code> return?', opts: ['A single string of the whole file', 'A list of lines from the file', 'The number of lines', 'Nothing — it just prints'], a: 1 },
      { q: 'After the <code>with</code> block ends, the file is…', opts: ['still open', 'automatically closed', 'deleted', 'renamed'], a: 1 }
    ]
  },
  {
    id: 42, div: 5, emoji: "✍️", title: "Inscribing The Ledger",
    intro: "The sage hands you a quill. \"Reading is half the craft. The other half is writing — committing your numbers to the page so tomorrow's you can read them back.\"",
    steps: [
      { type: 'concept', title: 'Writing files with mode "w"', body: 'To write, pass <code>"w"</code> as the second argument: <code>open("out.txt", "w")</code>. Mode <code>"w"</code> overwrites the file if it exists. Use <code>f.write("text")</code> to write a string. Note: <code>write</code> does NOT add a newline — you must include <code>\\n</code> yourself. Mode <code>"a"</code> appends instead of overwriting.' },
      { type: 'code', code: 'returns = [0.01, -0.02, 0.03]\n\nwith open("returns.txt", "w") as f:\n    for r in returns:\n        f.write(str(r) + "\\n")\n\n# now returns.txt contains three lines' }
    ],
    quiz: [
      { q: 'What does mode <code>"w"</code> do to an existing file?', opts: ['Appends to the end', 'Overwrites it from the start', 'Throws an error', 'Reads it'], a: 1 },
      { q: 'After <code>f.write("hello")</code> twice in a row with no \\n, the file contains:', opts: ['hello\\nhello', 'hellohello', 'hello hello', 'hello'], a: 1 },
      { q: 'Which mode appends to a file instead of overwriting?', opts: ['"r"', '"w"', '"a"', '"x"'], a: 2 }
    ]
  },
  {
    id: 43, div: 5, emoji: "🪐", title: "JSON — Dicts You Can Save",
    intro: "Numa unfurls a scroll covered in braces and colons. \"This is JSON,\" she whispers. \"A string shaped like a dict. Save your portfolio today, reload it tomorrow, share it across the void with any other language.\"",
    steps: [
      { type: 'concept', title: 'JSON = strings shaped like dicts', body: 'JSON is a text format that looks almost identical to a Python dict. Use <code>import json</code>. Then <code>json.dumps(obj)</code> turns a dict into a JSON string. <code>json.loads(text)</code> turns a JSON string back into a dict. Pair these with file I/O and you can persist any portfolio, config, or dataset.' },
      { type: 'code', code: 'import json\n\nportfolio = {"AAPL": 10, "TSLA": 5}\ntext = json.dumps(portfolio)\nprint(text)        # \'{"AAPL": 10, "TSLA": 5}\'\n\nback = json.loads(text)\nprint(back["AAPL"]) # 10' },
      { type: 'code', code: 'import json\n\ndata = {"price": 100, "ticker": "AAPL"}\nwith open("data.json", "w") as f:\n    f.write(json.dumps(data))' }
    ],
    quiz: [
      { q: '<code>json.dumps({"a": 1})</code> returns:', opts: ['the dict {"a": 1}', 'the string \'{"a": 1}\'', 'the number 1', 'an error'], a: 1 },
      { q: '<code>json.loads(\'{"a": 1}\')</code> returns:', opts: ['the string \'{"a": 1}\'', 'the dict {"a": 1}', 'the list [1]', 'None'], a: 1 },
      { q: 'Which is the right mental model for JSON?', opts: ['A binary file format', 'A string that looks like a dict, portable across languages', 'A type of numpy array', 'A Python-only data structure'], a: 1 }
    ]
  },
  {
    id: 44, div: 5, emoji: "🌌", title: "Borrowing Power From The Library",
    intro: "\"You do not have to forge every tool yourself,\" Numa says, gesturing to a wall of glowing tomes. \"Each <code>import</code> is borrowing power from the library. The standard library alone holds more than you will ever need.\"",
    steps: [
      { type: 'concept', title: 'import vs from x import y', body: '<code>import math</code> brings in the whole module — call its functions with the prefix: <code>math.sqrt(16)</code>. <code>from math import sqrt</code> brings in just <code>sqrt</code> — no prefix needed: <code>sqrt(16)</code>. Use <code>import x as y</code> to rename, like <code>import numpy as np</code>. Avoid <code>from x import *</code> — it pollutes your namespace.' },
      { type: 'code', code: 'import math\nfrom random import randint\n\nprint(math.sqrt(16))   # 4.0\nprint(math.pi)          # 3.14159...\nprint(randint(1, 10))   # random int 1-10' }
    ],
    quiz: [
      { q: 'After <code>import math</code>, how do you call sqrt?', opts: ['sqrt(16)', 'math.sqrt(16)', 'math(sqrt, 16)', 'import.sqrt(16)'], a: 1 },
      { q: '<code>math.sqrt(16)</code> returns:', opts: ['4', '4.0', '"4"', '16'], a: 1 },
      { q: 'Which import lets you call <code>randint(1, 10)</code> directly with no prefix?', opts: ['import random', 'import random as r', 'from random import randint', 'import randint'], a: 2 }
    ]
  },
  {
    id: 45, div: 5, emoji: "⭐", title: "Lists With Superpowers",
    intro: "Astral Sage Numa unrolls a star chart. \"Lists were one number at a time. This,\" she taps the chart, \"is every star at once. <code>numpy</code> is lists with superpowers — they all do math together.\"",
    steps: [
      { type: 'concept', title: 'numpy arrays — math-aware lists', body: 'A regular list needs a loop to do math on every item. A <code>numpy</code> array applies the math to all items at once. The convention is <code>import numpy as np</code>, then <code>np.array([1, 2, 3])</code>. The result looks like a list but behaves like a math object: faster, cleaner, vectorized. This is the foundation of every quant pipeline you will build.' },
      { type: 'code', code: 'import numpy as np\n\nprices = np.array([100, 102, 101, 105])\nprint(prices)\nprint(type(prices))   # <class \'numpy.ndarray\'>\nprint(prices.sum())   # 408' }
    ],
    quiz: [
      { q: 'What does this print?\n<code>import numpy as np\nprint(np.array([1,2,3]) * 2)</code>', opts: ['[2, 4, 6]', '[1, 2, 3, 1, 2, 3]', '6', 'Error'], a: 0 },
      { q: 'What does this print?\n<code>print([1,2,3] * 2)</code>', opts: ['[2, 4, 6]', '[1, 2, 3, 1, 2, 3]', '6', 'Error'], a: 1 },
      { q: 'Which import is the standard convention?', opts: ['import numpy', 'import numpy as np', 'from numpy import *', 'use numpy'], a: 1 }
    ]
  },
  {
    id: 46, div: 5, emoji: "🔭", title: "Vectorized Math",
    intro: "\"Watch,\" Numa says, lifting two arrays into the air. They ripple, then merge — every element added to its twin in a single breath. \"No loops. The math happens to all of them at once. This is vectorization.\"",
    steps: [
      { type: 'concept', title: 'Element-wise ops and broadcasting', body: 'When you do <code>arr * 2</code>, every element is multiplied by 2. When you do <code>arr1 + arr2</code> (same shape), elements pair up. When shapes differ but are compatible, numpy <em>broadcasts</em> the smaller across the larger — e.g. <code>arr + 10</code> adds 10 to every element. No loops needed. This is the soul of fast quant code.' },
      { type: 'code', code: 'import numpy as np\n\nprices = np.array([100, 200, 300])\nshares = np.array([2, 1, 3])\n\nvalue = prices * shares\nprint(value)         # [200 200 900]\nprint(value.sum())   # 1300' }
    ],
    quiz: [
      { q: '<code>np.array([1, 2, 3]) + np.array([10, 20, 30])</code> returns:', opts: ['[11, 22, 33]', '[1, 2, 3, 10, 20, 30]', '66', '[10, 40, 90]'], a: 0 },
      { q: '<code>np.array([1, 2, 3]) + 10</code> returns:', opts: ['[10, 20, 30]', '[11, 12, 13]', '[1, 2, 3, 10]', 'Error — shapes differ'], a: 1 },
      { q: 'Vectorized ops in numpy are mainly faster because…', opts: ['Python loops are skipped — math runs in compiled C', 'Arrays are smaller than lists', 'They use less memory than ints', 'They are run on the GPU automatically'], a: 0 }
    ]
  },
  {
    id: 47, div: 5, emoji: "📈", title: "The Sage's Statistics",
    intro: "Numa traces a slow arc across the sky. \"Mean is where the data lives. Standard deviation is how far it wanders. With these two numbers, you can describe a thousand stars — or a thousand returns.\"",
    steps: [
      { type: 'concept', title: 'mean, std, sum, max, min', body: 'Every numpy array has built-in statistics as methods. <code>arr.mean()</code> = average. <code>arr.std()</code> = standard deviation (how spread out). <code>arr.sum()</code> = total. <code>arr.max()</code> and <code>arr.min()</code> = extremes. These five power ~80% of early quant analysis: mean return, volatility (std of returns), total PnL, best day, worst day.' },
      { type: 'code', code: 'import numpy as np\n\nreturns = np.array([0.01, -0.02, 0.03, 0.005, -0.01])\n\nprint(returns.mean())   # average return\nprint(returns.std())    # volatility\nprint(returns.max())    # best day\nprint(returns.min())    # worst day' }
    ],
    quiz: [
      { q: '<code>np.array([1, 2, 3]).mean()</code> returns:', opts: ['2', '2.0', '6', '1.0'], a: 1 },
      { q: '<code>np.array([1, 2, 3, 4]).sum()</code> returns:', opts: ['4', '10', '2.5', '24'], a: 1 },
      { q: 'In a returns series, what does <code>.std()</code> measure?', opts: ['The total profit', 'The average return', 'How spread out the returns are (volatility)', 'The number of trades'], a: 2 }
    ]
  },
  {
    id: 48, div: 5, emoji: "📊", title: "Slicing The Star Grid",
    intro: "The sage points to a grid of glowing dots. \"One row is a day. One column is a stock. Two dimensions. The same brackets you used for lists — but now with a comma.\"",
    steps: [
      { type: 'concept', title: '2D arrays and the comma index', body: 'A 2D array is a grid: <code>np.array([[1, 2], [3, 4]])</code>. To grab one cell: <code>arr[row, col]</code>. To grab a whole row: <code>arr[0]</code> or <code>arr[0, :]</code>. To grab a whole column: <code>arr[:, 0]</code>. The colon means "everything along this axis." This is how every price matrix, every covariance matrix, every dataset will look.' },
      { type: 'code', code: 'import numpy as np\n\ngrid = np.array([[1, 2, 3],\n                 [4, 5, 6],\n                 [7, 8, 9]])\n\nprint(grid[0, 1])    # 2  (row 0, col 1)\nprint(grid[:, 0])    # [1 4 7]  (whole col 0)\nprint(grid[1])       # [4 5 6]  (whole row 1)' }
    ],
    quiz: [
      { q: '<code>np.array([[1,2],[3,4]])[0, 1]</code> returns:', opts: ['1', '2', '3', '4'], a: 1 },
      { q: '<code>np.array([[1,2],[3,4]])[:, 0]</code> returns:', opts: ['[1, 2]', '[3, 4]', '[1, 3]', '[2, 4]'], a: 2 },
      { q: 'In <code>arr[:, 0]</code>, what does the colon mean?', opts: ['Stop here', 'All rows along that axis', 'Skip this index', 'Reverse the array'], a: 1 }
    ]
  },
  {
    id: 49, div: 5, emoji: "🧮", title: "The Scrying Glass — matplotlib",
    intro: "Numa lifts a polished disc. Numbers reflect off its surface and resolve into a curve. \"Numbers tell you what. A chart tells you why. <code>plt.plot</code> is your scrying glass.\"",
    steps: [
      { type: 'concept', title: 'plt.plot — the simplest chart', body: 'The convention is <code>import matplotlib.pyplot as plt</code>. Then <code>plt.plot(x, y)</code> draws a line. <code>plt.show()</code> displays the window (or inlines it in a notebook). Add <code>plt.title("...")</code>, <code>plt.xlabel("...")</code>, <code>plt.ylabel("...")</code> for context. One line, one call — instant feedback on your data.' },
      { type: 'code', code: 'import matplotlib.pyplot as plt\nimport numpy as np\n\ndays = np.array([1, 2, 3, 4, 5])\nprices = np.array([100, 102, 101, 105, 107])\n\nplt.plot(days, prices)\nplt.title("AAPL")\nplt.xlabel("Day")\nplt.ylabel("Price")\nplt.show()' }
    ],
    quiz: [
      { q: 'Which is the standard matplotlib import convention?', opts: ['import matplotlib', 'import matplotlib as plt', 'import matplotlib.pyplot as plt', 'from matplotlib import *'], a: 2 },
      { q: 'What does <code>plt.show()</code> do?', opts: ['Saves the chart to disk', 'Displays the figure (or inlines it in a notebook)', 'Clears the chart', 'Returns the data as a list'], a: 1 },
      { q: 'To draw a line of y vs x, you call:', opts: ['plt.line(x, y)', 'plt.plot(x, y)', 'plt.draw(x, y)', 'plt.chart(x, y)'], a: 1 }
    ]
  },
  {
    id: 50, div: 5, emoji: "🛰", title: "BOSS — The Bastion Trial",
    intro: "Astral Sage Numa places a scroll, an array, and a scrying glass before you. \"The Bastion stands or falls on synthesis. Read the file. Build the array. Compute the truth. Show the chart. One pipeline, end to end. The stars are watching.\"",
    steps: [
      { type: 'concept', title: 'The full quant mini-pipeline', body: 'You will combine every tool from Codex V: <strong>open</strong> a file of prices, <strong>parse</strong> the lines, build a <strong>numpy</strong> array, <strong>compute</strong> returns and their mean + std, then <strong>plot</strong> the price series. This is the skeleton of every backtest, every signal study, every risk report you will ever write. Memorize the shape — the details will fill themselves in.' },
      { type: 'code', code: 'import numpy as np\nimport matplotlib.pyplot as plt\n\n# 1. read prices from file\nwith open("prices.txt") as f:\n    lines = f.readlines()\n\n# 2. parse into a numpy array\nprices = np.array([float(x) for x in lines])\n\n# 3. compute returns: (today - yesterday) / yesterday\nreturns = (prices[1:] - prices[:-1]) / prices[:-1]\n\n# 4. stats\nprint("mean return:", returns.mean())\nprint("volatility:", returns.std())\n\n# 5. plot\nplt.plot(prices)\nplt.title("Price series")\nplt.show()' }
    ],
    quiz: [
      { q: 'In the pipeline, what does <code>returns.std()</code> measure?', opts: ['Total profit', 'Average return', 'How spread out the returns are (volatility)', 'Number of days'], a: 2 },
      { q: 'Why wrap file reading in <code>with open(...) as f:</code>?', opts: ['It runs the file', 'It auto-closes the file when done', 'It converts text to numbers', 'It plots the file'], a: 1 },
      { q: 'Why is <code>np.array(...)</code> better than a plain list for this pipeline?', opts: ['Lists cannot store floats', 'numpy lets you do mean, std, and vectorized math without loops', 'Lists do not work with matplotlib', 'numpy uses less disk space'], a: 1 }
    ]
  },
  // ============ CODEX VI — MYTHIC ARCHIVE: The Quant Awakening ============
  {
    id: 51, div: 6, emoji: "🌟", title: "The Labelled Array",
    intro: "Mythic Oracle Eira opens the archive. \"You learned numpy. Now meet its cousin who remembers names.\"",
    steps: [
      { type: 'concept', title: 'pandas Series — a numpy array with labels', body: 'A <code>pandas Series</code> is a 1D array where every value has an index label. You import it as <code>import pandas as pd</code> — that <code>pd</code> alias is universal across every quant desk. A Series feels like a numpy array but it knows what each value <em>means</em>. When the data is prices, returns, or anything indexed by date or ticker, you reach for pandas instead of raw numpy.' },
      { type: 'code', code: 'import pandas as pd\n\nprices = pd.Series([100, 101, 99, 102])\nprint(prices)\nprint(prices.mean())\n# Output mean: 100.5' }
    ],
    quiz: [
      { q: 'The standard alias for pandas is…', opts: ['pa', 'pd', 'pds', 'panda'], a: 1 },
      { q: 'pd.Series([1, 2, 3]).mean() returns…', opts: ['1.0', '2.0', '3.0', '6.0'], a: 1 },
      { q: 'A pandas Series is best described as…', opts: ['a 2D table', 'a labelled 1D array', 'a plotting library', 'a database'], a: 1 }
    ]
  },
  {
    id: 52, div: 6, emoji: "📊", title: "The Ledger Awakens",
    intro: "The archive scrolls unfurl into rows and columns. A DataFrame is a spreadsheet that obeys Python.",
    steps: [
      { type: 'concept', title: 'DataFrame — a 2D table of named columns', body: 'A <code>DataFrame</code> is what every quant lives in. You build one from a dict where each key becomes a column. <code>df.head()</code> shows the first 5 rows — your first instinct on every dataset. <code>df["price"]</code> pulls one column out as a Series. Note the difference: <code>df["price"]</code> gives a Series, but <code>df[["price"]]</code> (double brackets) gives back a DataFrame with one column. Small detail, important later.' },
      { type: 'code', code: 'import pandas as pd\n\ndf = pd.DataFrame({"price": [100, 101, 99], "vol": [10, 12, 8]})\nprint(df.head())\nprint(df["price"])\nprint(df.shape)\n# (3, 2)' }
    ],
    quiz: [
      { q: 'df.shape for a DataFrame with 3 rows and 2 columns returns…', opts: ['(2, 3)', '(3, 2)', '5', '(3,)'], a: 1 },
      { q: 'df["price"] returns a…', opts: ['DataFrame', 'Series', 'list', 'dict'], a: 1 },
      { q: 'df.head() by default shows…', opts: ['the first 5 rows', 'the last 5 rows', 'all rows', 'just column names'], a: 0 }
    ]
  },
  {
    id: 53, div: 6, emoji: "🌪", title: "Returns from the Storm",
    intro: "Eira whispers: \"Prices lie. Returns tell the truth. Learn to compute them in one line.\"",
    steps: [
      { type: 'concept', title: 'Describe, filter, and compute returns', body: 'A return is the percentage change from one price to the next. pandas gives you <code>.pct_change()</code> which does exactly that — but the first value is always <code>NaN</code> because there is no prior price to compare against. <code>.describe()</code> dumps count, mean, std, min, max in one shot. Boolean masks like <code>df[df["price"] > 100]</code> filter rows. These three moves — describe, pct_change, mask — are 80% of exploratory quant work.' },
      { type: 'code', code: 'import pandas as pd\n\ndf = pd.DataFrame({"price": [100, 110, 121]})\ndf["return"] = df["price"].pct_change()\nprint(df)\n# return column: NaN, 0.10, 0.10\nprint(df["price"].mean())   # 110.333...\nprint(df[df["price"] > 100])' }
    ],
    quiz: [
      { q: 'For prices [100, 110, 121], df["price"].pct_change() gives…', opts: ['[0, 0.10, 0.10]', '[NaN, 0.10, 0.10]', '[0.10, 0.10, NaN]', '[100, 10, 11]'], a: 1 },
      { q: '.describe() on a numeric column does NOT directly give you…', opts: ['mean', 'std', 'median absolute deviation', 'min'], a: 2 },
      { q: 'df[df["price"] > 100] returns…', opts: ['only rows where price > 100', 'the number of rows above 100', 'a boolean True/False', 'an error'], a: 0 }
    ]
  },
  {
    id: 54, div: 6, emoji: "🪞", title: "The Mirror of CSV",
    intro: "Every dataset in finance starts as a CSV. The mirror reflects raw market history into your DataFrame.",
    steps: [
      { type: 'concept', title: 'pd.read_csv and positional vs label access', body: 'Real data lives in CSV files. <code>pd.read_csv("file.csv")</code> reads it straight into a DataFrame — one line, done. To grab specific rows or cells you have two tools. <code>.iloc</code> uses integer positions: <code>df.iloc[0]</code> is the first row. <code>.loc</code> uses labels: <code>df.loc[0, "price"]</code> is the value in row label 0, column "price". Quants use both. Rule of thumb: <code>iloc</code> for "the third row", <code>loc</code> for "the row labelled AAPL".' },
      { type: 'code', code: 'import pandas as pd\n\ndf = pd.read_csv("prices.csv")\nprint(df.head())\nprint(df.iloc[0])           # first row by position\nprint(df.loc[0, "price"])   # by label\nprint(df.iloc[0:5])         # first 5 rows' }
    ],
    quiz: [
      { q: 'pd.read_csv("file.csv") returns a…', opts: ['list of strings', 'DataFrame', 'numpy array', 'dict'], a: 1 },
      { q: 'To grab the first row by position you use…', opts: ['df.loc[0]', 'df.iloc[0]', 'df.first()', 'df[0]'], a: 1 },
      { q: 'The difference between .loc and .iloc is…', opts: [".loc uses labels, .iloc uses integer positions", "they're identical", ".iloc is for columns only", ".loc is deprecated"], a: 0 }
    ]
  },
  {
    id: 55, div: 6, emoji: "⏳", title: "The Hourglass of Randomness",
    intro: "Mythic Oracle Eira tilts the hourglass. \"To predict markets, you must first learn to draw from chance.\"",
    steps: [
      { type: 'concept', title: 'Drawing from a distribution', body: 'A random number is one sample from a distribution. <code>random.gauss(0, 1)</code> from the standard library gives you ONE sample from a normal distribution with mean 0, std 1. numpy is faster and gives you many at once: <code>np.random.normal(0, 1, 1000)</code> returns an array of 1000 samples. The arguments are <code>(loc=mean, scale=std, size=N)</code>. Always remember: scale is standard deviation, not variance.' },
      { type: 'code', code: 'import random\nimport numpy as np\n\none = random.gauss(0, 1)        # one number\nmany = np.random.normal(0, 1, 1000)\nprint(one)\nprint(many.mean())   # close to 0, not exactly\nprint(many.std())    # close to 1' }
    ],
    quiz: [
      { q: 'random.gauss(0, 1) returns…', opts: ['one number from a normal distribution', '1000 numbers', 'always exactly 0', 'a list'], a: 0 },
      { q: 'In np.random.normal(loc, scale, size), scale represents…', opts: ['the mean', 'the standard deviation', 'the variance', 'the sample size'], a: 1 },
      { q: 'np.random.normal(0, 1, 1000).mean() will be…', opts: ['exactly 0', 'exactly 1', 'close to 0 but not exactly', 'close to 1000'], a: 2 }
    ]
  },
  {
    id: 56, div: 6, emoji: "🎲", title: "Ten Thousand Coin Flips",
    intro: "Mythic Oracle Eira folds time. \"What if we asked the same question ten thousand times?\"",
    steps: [
      { type: 'concept', title: 'Monte Carlo runs the experiment many times', body: 'Instead of solving by formula, you simulate the random thing thousands of times and look at the distribution. The average converges to the true probability — this is the Law of Large Numbers in action. Every quant desk on earth uses Monte Carlo to stress-test strategies, price exotic options, and estimate risk. The trick is simple: generate many random outcomes, then summarise. No PhD required to start.' },
      { type: 'code', code: 'import numpy as np\n\nflips = np.random.randint(0, 2, size=10000)\nheads = flips.sum()\nprint(f"Heads in 10000 flips: {heads}")\nprint(f"Empirical P(heads): {heads/10000:.4f}")\n# Expect ~0.50' }
    ],
    quiz: [
      { q: 'What does Monte Carlo simulation do?', opts: ['solve by formula', 'run the experiment many times and look at the distribution', 'sort a list', 'fit a polynomial'], a: 1 },
      { q: 'np.random.randint(0, 2, size=10000) returns…', opts: ['10000 numbers from {0, 1}', '10000 numbers from {0, 1, 2}', 'one number 0 or 1', 'a normal distribution'], a: 0 },
      { q: 'In 10000 fair-coin flips, the empirical P(heads) should be approximately…', opts: ['0.10', '0.50', '0.90', '1.00'], a: 1 }
    ]
  },
  {
    id: 57, div: 6, emoji: "💹", title: "The Path of a Thousand Prices",
    intro: "Eira draws a jagged line that climbs and falls. \"This is what they call Geometric Brownian Motion. You're about to write it yourself.\"",
    steps: [
      { type: 'concept', title: 'Simulating a stock price path', body: 'A stock price tomorrow is roughly today\'s price times <code>(1 + a small random return)</code>. Repeat 252 times and you have a year of trading days. The textbooks call this Geometric Brownian Motion (GBM) — fancy name for: at each step, multiply by <code>(1 + N(mu, sigma))</code>. Run the loop once for one path. Wrap it in another loop for many paths and you have a Monte Carlo of stock futures.' },
      { type: 'code', code: 'import numpy as np\n\nmu, sigma = 0.0005, 0.01   # daily drift, vol\nprice = 100.0\npath = [price]\nfor _ in range(252):\n    price *= (1 + np.random.normal(mu, sigma))\n    path.append(price)\nprint(f"Final price: {path[-1]:.2f}")\nprint(f"Path length: {len(path)}")  # 253' }
    ],
    quiz: [
      { q: 'Geometric Brownian Motion in code is essentially…', opts: ['adding a constant each step', 'multiplying price by (1 + random return) each step', 'sorting prices', 'taking the median'], a: 1 },
      { q: 'In np.random.normal(mu, sigma), sigma represents…', opts: ['the volatility (std)', 'the mean return', 'the number of steps', 'the price'], a: 0 },
      { q: 'Looping 252 times is meant to represent…', opts: ['252 trading days in a year', '252 stocks', '252 strategies', 'random number'], a: 0 }
    ]
  },
  {
    id: 58, div: 6, emoji: "⚡", title: "The Nobel Formula",
    intro: "Mythic Oracle Eira places a single equation before you. \"This won the Nobel Prize in 1997. Tonight, you write it.\"",
    steps: [
      { type: 'concept', title: 'Black-Scholes — pricing a European call', body: 'Black-Scholes prices a European call option from five inputs: spot price <code>S</code>, strike <code>K</code>, time to expiry <code>T</code> (years), risk-free rate <code>r</code>, and volatility <code>sigma</code>. The formula is <code>C = S*N(d1) - K*exp(-r*T)*N(d2)</code>, where <code>N</code> is the normal CDF. The famous twist: the stock\'s expected return (drift) does NOT appear — only volatility does. That insight is half the Nobel.' },
      { type: 'code', code: 'import numpy as np\nfrom scipy.stats import norm\n\ndef bs_call(S, K, T, r, sigma):\n    d1 = (np.log(S/K) + (r + 0.5*sigma**2)*T) / (sigma*np.sqrt(T))\n    d2 = d1 - sigma*np.sqrt(T)\n    return S*norm.cdf(d1) - K*np.exp(-r*T)*norm.cdf(d2)\n\nprint(f"Call price: {bs_call(100, 100, 1, 0.05, 0.2):.4f}")\n# ~10.45' }
    ],
    quiz: [
      { q: 'Black-Scholes for a European call needs which 5 inputs?', opts: ['S, K, T, r, sigma', 'S, K, mu, r, sigma', 'price, return, time, mean, median', 'open, high, low, close, volume'], a: 0 },
      { q: 'Surprisingly, the stock\'s expected return (drift mu) does NOT appear in the call price. What DOES matter is…', opts: ['the drift mu', 'volatility sigma', 'the dividend yield', 'the bid-ask spread'], a: 1 },
      { q: 'norm.cdf(0) returns…', opts: ['0.0', '0.5', '1.0', 'NaN'], a: 1 }
    ]
  },
  {
    id: 59, div: 6, emoji: "🌌", title: "The Three-Star Portfolio",
    intro: "Eira gestures at three constellations. \"Hold all three equally. The portfolio behaves like the average — but with secrets in the covariance.\"",
    steps: [
      { type: 'concept', title: 'Equal-weight portfolio return and a hint of covariance', body: 'An equal-weight portfolio of 3 stocks has portfolio return = mean of the 3 stock returns. Easy. But portfolio risk is NOT the mean of risks — it depends on how the stocks move together. That\'s covariance. We won\'t derive the full formula here; just know that diversification reduces std below the simple average. You\'ve seen the door. Modern Portfolio Theory lives behind it — Phase 4 of your quant roadmap.' },
      { type: 'code', code: 'import numpy as np\n\nreturns = np.array([\n    [0.01, 0.02, -0.005],   # day 1\n    [0.005, -0.01, 0.012],  # day 2\n    [0.008, 0.015, 0.003],  # day 3\n])\nweights = np.array([1/3, 1/3, 1/3])\nport_returns = returns @ weights\nprint(f"Mean port return: {port_returns.mean():.4f}")\nprint(f"Port std: {port_returns.std():.4f}")' }
    ],
    quiz: [
      { q: 'Equal-weight portfolio return is…', opts: ['the max stock return', 'the mean of constituent returns', 'always zero', 'the median'], a: 1 },
      { q: 'Portfolio variance depends on…', opts: ['only individual variances', 'individual variances AND covariance between assets', 'just the mean', 'nothing — it averages out'], a: 1 },
      { q: 'For 3 equal weights, the weight vector is…', opts: ['[1, 1, 1]', '[1/3, 1/3, 1/3]', '[0.5, 0.5, 0.5]', '[1/2, 1/4, 1/4]'], a: 1 }
    ]
  },
  {
    id: 60, div: 6, emoji: "👑", title: "The Mythica Trial",
    intro: "Mythic Oracle Eira stands at the threshold. \"I have seen what you become, Acolyte. What you've built here is the foundation for everything in the quant codex ahead. Simulate one thousand futures. Tell me the worst, the average, and the best. Then open the roadmap — Phase 1 begins next.\"",
    steps: [
      { type: 'concept', title: 'The synthesis — Monte Carlo portfolio simulation', body: 'You will write one function. It simulates 1000 portfolio outcomes over 1 year (252 trading days). Each path uses GBM with given mu and sigma. At the end, you report the mean return, the 5th percentile (worst case — your downside risk), and the 95th percentile (upside). This is what every risk desk runs nightly. You are now writing what professionals write. Codex VI complete. The quant roadmap is yours.' },
      { type: 'code', code: 'import numpy as np\n\ndef mc_portfolio(S0=100, mu=0.0005, sigma=0.01, days=252, n=1000):\n    finals = np.zeros(n)\n    for i in range(n):\n        price = S0\n        for _ in range(days):\n            price *= (1 + np.random.normal(mu, sigma))\n        finals[i] = price\n    returns = (finals - S0) / S0\n    return returns.mean(), np.percentile(returns, 5), np.percentile(returns, 95)\n\nmean, p5, p95 = mc_portfolio()\nprint(f"Mean: {mean:.4f}  Worst 5%: {p5:.4f}  Best 95%: {p95:.4f}")' },
      { type: 'concept', title: 'The roadmap awaits', body: 'Open <code>projects/xavier/xavier-quant-roadmap.md</code>. Phase 1 — Probability — is your next door. Six codices got you here. The roadmap will take you the rest of the way to NUS Quantitative Finance. Eira bows. The path ahead is where you choose.' }
    ],
    quiz: [
      { q: 'In a Monte Carlo of 1000 portfolio paths, the 5th percentile of returns represents…', opts: ['the best case', 'the average case', 'a worst-case downside (only 5% of outcomes worse)', 'the median'], a: 2 },
      { q: 'np.percentile(returns, 95) returns…', opts: ['the 5th percentile', 'the value below which 95% of returns fall', 'the mean', 'the std'], a: 1 },
      { q: 'After Codex VI, your next step is…', opts: ['repeat Codex I', 'open the quant roadmap and start Phase 1 (Probability)', 'stop coding', 'learn JavaScript'], a: 1 }
    ]
  },
];
