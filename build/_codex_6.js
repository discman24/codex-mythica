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
