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
