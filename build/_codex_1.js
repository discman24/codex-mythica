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
