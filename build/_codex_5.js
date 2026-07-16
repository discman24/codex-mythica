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
