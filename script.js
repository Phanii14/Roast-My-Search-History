/* ==========================================================================
   Roast My Search History — Local Rule-Based Roast Engine & App Controller
   ========================================================================== */

(function () {
  "use strict";

  const MAX_QUERIES = 10;
  const STORAGE_KEY = "roastMySearchHistory_queries_v1";

  // --------------------------------------------------------------------------
  // 1. Category Definitions (8 Core Roast Archetypes)
  // --------------------------------------------------------------------------
  const CATEGORIES = {
    relationship: {
      id: "relationship",
      label: "Relationship Detective ❤️",
      note: "Analyzing texts like a forensic FBI unit.",
      keywords: [
        "like me", "crush", "love", "ex", "text back", "replied", "left on read",
        "ghosted", "situationship", "dating", "girlfriend", "boyfriend", "wife",
        "husband", "tinder", "hinge", "bumble", "red flag", "breakup", "kiss",
        "flirt", "jealous", "marry", "attract"
      ],
      personalities: [
        {
          title: "Situationship Forensic Analyst",
          desc: "You treat a three-word text message like a classified CIA cable and still miss every obvious sign."
        },
        {
          title: "Chief Delusion Officer (Romance Dept.)",
          desc: "They blinked twice in your direction and your brain already drafted the wedding seating chart."
        }
      ],
      verdicts: [
        "Delete the screenshots folder, put the phone face-down, and go drink water. You're doing too much.",
        "Your heart is running a full-time detective agency on zero clues and pure optimism."
      ],
      templates: [
        (q) => `Searching "${q}" proves your friends are officially tired of your screenshots.`,
        (q) => `"${q}" — bold of you to ask a search bar what basic communication could solve in 12 seconds.`,
        (q) => `You typed "${q}" like Google personally knows their attachment style.`
      ]
    },

    overthinker: {
      id: "overthinker",
      label: "Overthinker Pro Max 🧠",
      note: "Zero chill, infinite hypothetical scenarios.",
      keywords: [
        "why did i", "overthink", "embarrassing", "awkward", "you too", "waiter",
        "what does it mean", "mad at me", "hate me", "weird", "cringe", "regret",
        "anxiety", "anxious", "panic", "2am", "3am", "4am", "meaning of life",
        "does everyone", "am i normal", "spiral"
      ],
      personalities: [
        {
          title: "3 AM Overthinking Grandmaster",
          desc: "Your brain has 47 tabs open, 19 of them are embarrassing memories from 2017, and none have a mute button."
        },
        {
          title: "CEO of Worst-Case Scenarios",
          desc: "Nothing bad actually happened today, so your mind politely invented three fictional disasters."
        }
      ],
      verdicts: [
        "Literally nobody else remembers that awkward thing you said. Only you and your search bar.",
        "Please close your mental browser tabs. Your brain deserves a software reboot and an 8-hour nap."
      ],
      templates: [
        (q) => `Typing "${q}" is peak 2:47 AM ceiling-staring behavior.`,
        (q) => `"${q}" — your brain really woke up and chose psychological warfare against itself.`,
        (q) => `Searching "${q}" means you spent 40 minutes stressing over something everyone else forgot in 4 seconds.`
      ]
    },

    health: {
      id: "health",
      label: "Health Anxiety Champion 🏥",
      note: "Turning minor inconveniences into medical dramas.",
      keywords: [
        "belly fat", "lose weight", "7 days", "abs", "diet", "symptom", "webmd",
        "pain", "headache", "twitch", "tired", "fatigue", "dizzy", "nausea",
        "rash", "heart rate", "chest", "cough", "fever", "hair loss", "vitamins",
        "sleep", "insomnia", "calories", "skin", "sick", "doctor"
      ],
      personalities: [
        {
          title: "Caffeine-Fueled WebMD Survivor",
          desc: "You had one mild hiccup, Googled it, and mentally updated your last will and testament."
        },
        {
          title: "Express-Shipping Fitness Negotiator",
          desc: "You ignore health for six months and then demand a complete bodily transformation by next Tuesday."
        }
      ],
      verdicts: [
        "Step away from symptom checkers. Drink actual water, touch grass, and maybe eat one vegetable.",
        "You are probably just dehydrated and hunched like a shrimp. Fix your posture before panicking."
      ],
      templates: [
        (q) => `"${q}" — congratulations, Google now thinks you have 14 minutes to live or need a salad.`,
        (q) => `Searching "${q}" instead of drinking a glass of water is your toxic trait.`,
        (q) => `You typed "${q}" like your body runs on instant cheat codes.`
      ]
    },

    broke: {
      id: "broke",
      label: "Broke But Dreaming 💸",
      note: "Surviving on vibes, coupons, and financial denial.",
      keywords: [
        "broke", "payday", "cheap", "free", "discount", "coupon", "ramen",
        "rent", "overdraft", "bank", "loan", "debt", "budget", "refund",
        "survive", "no money", "cheapest", "save money", "credit score", "$5", "$10", "$12"
      ],
      personalities: [
        {
          title: "Olympic-Level Financial Acrobat",
          desc: "You check your banking app through squinted fingers like it's a horror movie jump scare."
        },
        {
          title: "Budget Philosopher on Iced Coffee",
          desc: "Somehow simultaneously terrified of rent day and clicking 'Add to Cart' on impulse treats."
        }
      ],
      verdicts: [
        "Your wallet is on life support, yet your spirit remains weirdly optimistic. Respect the resilience.",
        "Maybe skip one delivery fee this week before asking Google how to stretch $12 into a lifestyle."
      ],
      templates: [
        (q) => `"${q}" — even your search engine felt secondhand stress reading your budget.`,
        (q) => `Typing "${q}" while probably holding an overpriced iced drink is bold.`,
        (q) => `"${q}" reads like an emergency distress signal from your checking account.`
      ]
    },

    billionaire: {
      id: "billionaire",
      label: "Future Billionaire Loading 💰",
      note: "Zero startup capital, maximum hustle delusion.",
      keywords: [
        "rich", "overnight", "millionaire", "billionaire", "passive income",
        "crypto", "bitcoin", "stocks", "trading", "dropshipping", "side hustle",
        "startup", "wealth", "invest", "elon", "lamborghini", "retire early",
        "make money fast", "business idea", "rich quick", "forex"
      ],
      personalities: [
        {
          title: "Zero-Capital Tycoon in Progress",
          desc: "You haven't built the product yet, but you already picked out the yacht color and podcast mic."
        },
        {
          title: "Wi-Fi Wolf of Wall Street",
          desc: "Convinced generational wealth is just one viral side hustle and a motivational reel away."
        }
      ],
      verdicts: [
        "Before buying a penthouse in your head, maybe finish one to-do list item today, champ.",
        "Ambition level: 100. Execution plan: 'Google it and hope the universe wires funds.'"
      ],
      templates: [
        (q) => `"${q}" — bro wants Forbes list results with a Tuesday afternoon effort budget.`,
        (q) => `Searching "${q}" is the modern equivalent of rubbing a lottery ticket with a Wi-Fi router.`,
        (q) => `You typed "${q}" like capitalism has a secret cheat menu.`
      ]
    },

    procrastinator: {
      id: "procrastinator",
      label: "Certified Procrastinator 😴",
      note: "Negotiating with deadlines like a hostage situation.",
      keywords: [
        "procrastinate", "procrastination", "deadline", "last minute", "study",
        "semester", "4 hours", "2 hours", "tonight", "tomorrow", "focus",
        "motivation", "lazy", "nap", "alarm", "snooze", "late", "excuse",
        "call in sick", "skip", "productive", "pomodoro", "how fast can"
      ],
      personalities: [
        {
          title: "Deadline Adrenaline Junkie",
          desc: "You refuse to start a 10-hour task until only 47 minutes remain and panic becomes your project manager."
        },
        {
          title: "Master of Productive Avoidance",
          desc: "Instead of doing the work, you researched 12 ways to feel motivated about doing the work."
        }
      ],
      verdicts: [
        "Close this tab and do the thing you've been avoiding since last Thursday. Yes, THAT thing.",
        "Your superpower is turning a calm two-week deadline into a cinematic 3 AM thriller."
      ],
      templates: [
        (q) => `"${q}" — searching how to focus is literally just fancy procrastination.`,
        (q) => `Typing "${q}" means the deadline is already breathing down your neck.`,
        (q) => `"${q}" confirms you had plenty of time and spent all of it staring at your phone.`
      ]
    },

    tech: {
      id: "tech",
      label: "Tech Genius Wannabe 💻",
      note: "Held together by StackOverflow and silent prayers.",
      keywords: [
        "vim", "exit vim", "center a div", "css", "javascript", "python", "html",
        "git", "merge conflict", "stackoverflow", "chatgpt", "ai", "error",
        "bug", "linux", "terminal", "code", "coding", "developer", "regex",
        "npm", "docker", "restart", "laptop", "wifi", "localhost", "api"
      ],
      personalities: [
        {
          title: "Ctrl+C Ctrl+V Systems Architect",
          desc: "You call yourself a builder, yet 80% of your workflow is arguing with an error message you refused to read."
        },
        {
          title: "Senior Googler (Junior Everything Else)",
          desc: "Your code works, nobody knows why, and you're too scared to touch line 42."
        }
      ],
      verdicts: [
        "Have you tried turning your confidence off and on again? Because Google is carrying your career.",
        "Solid effort, 10/10 keyboard confidence, still terrified of a missing semicolon."
      ],
      templates: [
        (q) => `"${q}" — don't worry, even senior engineers search this in incognito mode.`,
        (q) => `Typing "${q}" proves your tech stack is 40% caffeine and 60% blind guesswork.`,
        (q) => `"${q}" — somewhere, a rubber duck is sighing heavily at your screen.`
      ]
    },

    random: {
      id: "random",
      label: "Random Search Legend 🤡",
      note: "Unfiltered curiosity with zero survival instincts.",
      keywords: [
        "penguin", "knees", "weird", "shark", "alien", "ghost", "florida man",
        "celebrity", "height", "net worth", "pigeon", "microwave", "banana",
        "eat", "dog", "cat", "meme", "funny", "random", "do fish", "why do",
        "conspiracy", "zodiac", "horoscope"
      ],
      personalities: [
        {
          title: "Unfiltered Curiosity Gremlin",
          desc: "No algorithm on Earth can predict your next thought, and frankly, neither can you."
        },
        {
          title: "Incognito Trivia Final Boss",
          desc: "You have no life plan for tomorrow, yet you urgently needed weird animal facts at midnight."
        }
      ],
      verdicts: [
        "Your search history reads like a raccoon gained Wi-Fi access and just went wild.",
        "Honestly, the chaos is almost admirable. Keep confusing the advertisers."
      ],
      templates: [
        (q) => `You really opened a search bar and typed "${q}" like society wasn't watching.`,
        (q) => `"${q}" — zero context, zero shame, pure unhinged curiosity.`,
        (q) => `Only a true wildcard wakes up and wonders "${q}".`
      ]
    }
  };

  // --------------------------------------------------------------------------
  // 2. Specific Pattern Rules (with Multiple Variations!)
  // --------------------------------------------------------------------------
  const SPECIFIC_ROAST_RULES = [
    {
      pattern: /(become|get)\s+rich\s+(overnight|fast|quick)|make\s+money\s+(overnight|fast)/i,
      category: "billionaire",
      roasts: [
        "Bro thinks wealth comes with a Wi-Fi connection.",
        "You're trying to speedrun capitalism on easy mode with zero starting coins.",
        "Warren Buffett didn't build an empire by typing this at midnight, bestie."
      ]
    },
    {
      pattern: /does\s+(she|he|they)\s+like\s+me|signs\s+(she|he)\s+likes\s+me/i,
      category: "relationship",
      roasts: [
        "Your search history has more relationship experience than you.",
        "Asking Google for romantic telemetry because saying 'hey' felt too dangerous.",
        "They said 'haha' once and you launched a full congressional inquiry."
      ]
    },
    {
      pattern: /lose\s+(belly\s+fat|weight)\s+in\s+(\d+\s*days?|a\s+week|7\s*days)/i,
      category: "health",
      roasts: [
        "You want six-pack results with a seven-day free trial.",
        "Negotiating with human biology like it offers next-day Prime shipping.",
        "Even a software update takes longer than the fitness timeline you're demanding."
      ]
    },
    {
      pattern: /exit\s+vim|quit\s+vim/i,
      category: "tech",
      roasts: [
        "Still trapped inside a 1991 text editor while calling yourself a tech person.",
        "Legend says your terminal is still open waiting for :q! to this day.",
        "Other people fight bugs; you fight the Esc key."
      ]
    },
    {
      pattern: /center\s+a?\s*div/i,
      category: "tech",
      roasts: [
        "Ten years of web evolution and a rectangle still humbled you.",
        "Flexbox exists, Grid exists, and yet here we are again.",
        "At least you're honest—even senior devs quietly search this every quarter."
      ]
    },
    {
      pattern: /left\s+(me\s+)?on\s+read|not\s+texting\s+back|ghosted/i,
      category: "relationship",
      roasts: [
        "They're not 'busy at work'—they've watched 14 TikToks since ignoring your message.",
        "Refreshing the chat bubble won't summon a reply faster, detective.",
        "You analyzed their typing indicator longer than most people study for finals."
      ]
    },
    {
      pattern: /you\s+too.*waiter|waiter.*you\s+too/i,
      category: "overthinker",
      roasts: [
        "That waiter forgot your face 9 seconds later, while you're still filing emotional paperwork.",
        "Ah yes, the classic 'Enjoy your meal' — 'You too!' career-ending memory.",
        "Moving to another city isn't required over a mild restaurant fumble, relax."
      ]
    },
    {
      pattern: /webmd|am\s+i\s+dying|symptom|eyelid\s+twitch/i,
      category: "health",
      roasts: [
        "Google diagnosed you with 'chronically needs sleep and a glass of water.'",
        "One tiny body twitch and you're already writing goodbye letters to your plants.",
        "Never ask the internet why your toe feels weird unless you enjoy panic."
      ]
    },
    {
      pattern: /study.*(hour|night|tonight)|semester\s+in/i,
      category: "procrastinator",
      roasts: [
        "Trying to download 16 weeks of lectures into your brain at 2x speed is pure theater.",
        "At this point you're not studying—you're just skimming for miracles.",
        "Bold strategy: ignore the syllabus all month, then negotiate with time itself."
      ]
    },
    {
      pattern: /survive.*payday|bank\s+balance|\$\d+|no\s+money|broke/i,
      category: "broke",
      roasts: [
        "Your debit card flinches every time you walk near a coffee shop.",
        "Doing PhD-level math just to buy groceries and pretend everything is fine.",
        "Payday isn't a date on the calendar for you—it's a rescue mission."
      ]
    },
    {
      pattern: /crypto|bitcoin|passive\s+income|dropshipping/i,
      category: "billionaire",
      roasts: [
        "Let me guess: you watched one 45-second finance reel and now think 9-to-5s are beneath you.",
        "Your portfolio is $38 and 400% pure delusion.",
        "Chasing passive income while actively avoiding your actual chores."
      ]
    },
    {
      pattern: /penguin|knees|pigeon|weird\s+fact/i,
      category: "random",
      roasts: [
        "Zero productive tasks done today, 100% locked into pointless animal trivia.",
        "Your FBI agent laughed out loud watching you research this instead of sleeping.",
        "This is the exact brainrot that wins bar trivia and loses everything else."
      ]
    }
  ];

  // Cross-category combo roasts when a user shows chaotic multi-category behavior
  const COMBO_ROASTS = [
    {
      requires: ["billionaire", "broke"],
      category: "billionaire",
      roasts: [
        "Searching how to get rich AND how to survive until payday in the same session is elite comedic timing.",
        "Your search bar has billionaire dreams on a dollar-menu budget."
      ]
    },
    {
      requires: ["relationship", "overthinker"],
      category: "overthinker",
      roasts: [
        "Combining romance detective work with Olympic overthinking? Your poor friends' group chat deserves hazard pay.",
        "You don't just catch feelings—you build a 40-slide conspiracy board around them."
      ]
    },
    {
      requires: ["health", "procrastinator"],
      category: "health",
      roasts: [
        "Panicking about your health while procrastinating on basic sleep is peak human irony.",
        "You want instant fitness and zero effort, powered entirely by last-minute panic."
      ]
    },
    {
      requires: ["tech", "procrastinator"],
      category: "tech",
      roasts: [
        "Debugging code at the last possible minute? Ah, the classic 'it worked on my machine' speedrun.",
        "Even your tech searches scream 'the demo is in 20 minutes and nothing compiles.'"
      ]
    }
  ];

  // Curated random sample search packs for the demo button
  const SAMPLE_PACKS = [
    [
      "How to become rich overnight",
      "Does she like me?",
      "How to lose belly fat in 7 days",
      "Why did I say you too to the waiter?",
      "How to exit vim without restarting laptop"
    ],
    [
      "How to study a whole semester in 4 hours",
      "Why does my left eyelid twitch WebMD",
      "How to survive until payday with $12",
      "Signs he is losing interest over text",
      "Do penguins have knees?"
    ],
    [
      "Best crypto coin to 100x this week",
      "How to center a div in CSS",
      "Why am I tired after sleeping 11 hours",
      "Texted my ex at 2am how to unsend",
      "Free food near me no catch"
    ],
    [
      "Passive income ideas with $0",
      "Why is everyone mad at me today",
      "Git merge conflict ruined my life",
      "Can you live on instant ramen for a month",
      "How fast can caffeine kick in"
    ]
  ];

  const LOADING_MESSAGES = [
    "Reading your questionable life choices...",
    "Cross-referencing with 3 AM panic levels...",
    "Calculating audacity and delusion ratios...",
    "Checking if your FBI agent is laughing...",
    "Compiling your official roast report..."
  ];

  // --------------------------------------------------------------------------
  // 3. DOM Elements
  // --------------------------------------------------------------------------
  const dom = {
    mobileMenuBtn: document.getElementById("mobileMenuBtn"),
    mobileNav: document.getElementById("mobileNav"),
    navSampleBtn: document.getElementById("navSampleBtn"),
    mobileSampleBtn: document.getElementById("mobileSampleBtn"),

    roastZone: document.getElementById("roast-zone"),
    searchForm: document.getElementById("searchForm"),
    searchInput: document.getElementById("searchInput"),
    addSearchBtn: document.getElementById("addSearchBtn"),
    inputError: document.getElementById("inputError"),
    queryCountText: document.getElementById("queryCountText"),
    sampleBtn: document.getElementById("sampleBtn"),
    clearAllBtn: document.getElementById("clearAllBtn"),
    searchList: document.getElementById("searchList"),
    emptyState: document.getElementById("emptyState"),
    roastBtn: document.getElementById("roastBtn"),

    loadingSection: document.getElementById("loadingSection"),
    loadingStatus: document.getElementById("loadingStatus"),
    loadingProgress: document.getElementById("loadingProgress"),

    resultsSection: document.getElementById("resultsSection"),
    scoreRingProgress: document.getElementById("scoreRingProgress"),
    scoreValue: document.getElementById("scoreValue"),
    scoreSeverity: document.getElementById("scoreSeverity"),
    personalityTitle: document.getElementById("personalityTitle"),
    personalityDesc: document.getElementById("personalityDesc"),
    topCategoryBadge: document.getElementById("topCategoryBadge"),
    topCategoryNote: document.getElementById("topCategoryNote"),
    categoryBreakdown: document.getElementById("categoryBreakdown"),
    roastCardsContainer: document.getElementById("roastCardsContainer"),
    verdictText: document.getElementById("verdictText"),

    topRoastAgainBtn: document.getElementById("topRoastAgainBtn"),
    topShareBtn: document.getElementById("topShareBtn"),
    topStartOverBtn: document.getElementById("topStartOverBtn"),
    roastAgainBtn: document.getElementById("roastAgainBtn"),
    shareRoastBtn: document.getElementById("shareRoastBtn"),
    startOverBtn: document.getElementById("startOverBtn"),

    categoriesGrid: document.getElementById("categoriesGrid"),

    shareModal: document.getElementById("shareModal"),
    closeShareModalBtn: document.getElementById("closeShareModalBtn"),
    roastCardCanvas: document.getElementById("roastCardCanvas"),
    nativeShareBtn: document.getElementById("nativeShareBtn"),
    copyRoastBtn: document.getElementById("copyRoastBtn"),
    downloadPngBtn: document.getElementById("downloadPngBtn"),

    toast: document.getElementById("toast")
  };

  // --------------------------------------------------------------------------
  // 4. Application State
  // --------------------------------------------------------------------------
  const state = {
    queries: [],
    currentReport: null,
    lastSampleIndex: -1,
    roastRound: 0,
    toastTimer: null
  };

  // --------------------------------------------------------------------------
  // 5. Utilities & Storage
  // --------------------------------------------------------------------------
  function loadSavedQueries() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        state.queries = parsed
          .filter((item) => typeof item === "string" && item.trim().length >= 2)
          .slice(0, MAX_QUERIES);
      }
    } catch (_err) {
      // Ignore storage errors in restricted environments
    }
  }

  function saveQueries() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.queries));
    } catch (_err) {
      // Ignore storage errors
    }
  }

  function showToast(message) {
    if (state.toastTimer) {
      clearTimeout(state.toastTimer);
    }
    dom.toast.textContent = message;
    dom.toast.classList.remove("hidden");
    state.toastTimer = setTimeout(() => {
      dom.toast.classList.add("hidden");
    }, 2800);
  }

  function showError(message) {
    dom.inputError.textContent = message;
    dom.inputError.classList.remove("hidden");
  }

  function clearError() {
    dom.inputError.textContent = "";
    dom.inputError.classList.add("hidden");
  }

  function pickVariant(array, seedOffset = 0) {
    if (!array || array.length === 0) return "";
    // Rotate cleanly across roast rounds so "Roast Again" always feels fresh
    const baseRound = Math.max(0, state.roastRound - 1);
    const index = (baseRound + seedOffset) % array.length;
    return array[index];
  }

  function truncateText(text, maxLen) {
    if (text.length <= maxLen) return text;
    return text.slice(0, maxLen - 1).trimEnd() + "…";
  }

  // --------------------------------------------------------------------------
  // 6. Query Input Management & Validation
  // --------------------------------------------------------------------------
  function validateNewQuery(rawValue) {
    const cleaned = rawValue.replace(/\s+/g, " ").trim();

    if (!cleaned) {
      return { ok: false, error: "Type a search query first — your browser history isn't going to roast itself." };
    }
    if (cleaned.length < 2) {
      return { ok: false, error: "Give us at least 2 characters to work with!" };
    }
    if (state.queries.length >= MAX_QUERIES) {
      return { ok: false, error: `Limit reached! You can enter up to ${MAX_QUERIES} search queries.` };
    }
    const duplicate = state.queries.some((q) => q.toLowerCase() === cleaned.toLowerCase());
    if (duplicate) {
      return { ok: false, error: "You already added that exact search. No need to confess twice." };
    }

    return { ok: true, value: cleaned };
  }

  function addQuery(rawValue) {
    const check = validateNewQuery(rawValue);
    if (!check.ok) {
      showError(check.error);
      dom.searchInput.focus();
      return false;
    }

    clearError();
    state.queries.push(check.value);
    dom.searchInput.value = "";
    saveQueries();
    renderQueryList();
    return true;
  }

  function removeQuery(index) {
    state.queries.splice(index, 1);
    clearError();
    saveQueries();
    renderQueryList();
  }

  function clearAllQueries() {
    state.queries = [];
    clearError();
    saveQueries();
    renderQueryList();
    dom.searchInput.focus();
  }

  function loadRandomSamplePack() {
    clearError();
    let nextIndex;
    do {
      nextIndex = Math.floor(Math.random() * SAMPLE_PACKS.length);
    } while (nextIndex === state.lastSampleIndex && SAMPLE_PACKS.length > 1);

    state.lastSampleIndex = nextIndex;
    state.queries = [...SAMPLE_PACKS[nextIndex]];
    dom.searchInput.value = "";
    saveQueries();
    renderQueryList();

    // Ensure input section is visible if user clicked demo from navbar while on results
    if (dom.roastZone.classList.contains("hidden")) {
      switchView("input");
    }
    dom.roastZone.scrollIntoView({ behavior: "smooth" });
    showToast("🎲 Loaded a fresh sample search pack!");
  }

  function renderQueryList() {
    const count = state.queries.length;
    dom.queryCountText.textContent = `${count} / ${MAX_QUERIES} searches added`;
    dom.clearAllBtn.disabled = count === 0;
    dom.addSearchBtn.disabled = count >= MAX_QUERIES;

    // Clear existing DOM nodes safely
    dom.searchList.textContent = "";

    if (count === 0) {
      dom.emptyState.classList.remove("hidden");
      return;
    }

    dom.emptyState.classList.add("hidden");

    state.queries.forEach((query, index) => {
      const li = document.createElement("li");
      li.className = "search-item";

      const left = document.createElement("div");
      left.className = "search-item-left";

      const numBadge = document.createElement("span");
      numBadge.className = "search-item-index";
      numBadge.textContent = String(index + 1);

      const textSpan = document.createElement("span");
      textSpan.className = "search-item-text";
      textSpan.textContent = query;

      left.appendChild(numBadge);
      left.appendChild(textSpan);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "remove-btn";
      removeBtn.setAttribute("aria-label", `Remove search: ${query}`);
      removeBtn.textContent = "✕";
      removeBtn.addEventListener("click", () => removeQuery(index));

      li.appendChild(left);
      li.appendChild(removeBtn);
      dom.searchList.appendChild(li);
    });
  }

  // --------------------------------------------------------------------------
  // 7. Rule-Based Roast Generation Engine (100% Local JS)
  // --------------------------------------------------------------------------

  /**
   * Classifies a single search query into one of the 8 roast categories
   * using keyword scoring and specific pattern matching.
   */
  function analyzeSingleQuery(query, queryIndex) {
    const lower = query.toLowerCase();

    // Step 1: Check hyper-specific phrase rules first
    for (let r = 0; r < SPECIFIC_ROAST_RULES.length; r++) {
      const rule = SPECIFIC_ROAST_RULES[r];
      if (rule.pattern.test(query)) {
        return {
          query,
          categoryId: rule.category,
          categoryLabel: CATEGORIES[rule.category].label,
          roast: pickVariant(rule.roasts, 0),
          specificityBonus: 14
        };
      }
    }

    // Step 2: Score against category keyword lists
    let bestCategoryId = "random";
    let bestHits = 0;

    Object.values(CATEGORIES).forEach((cat) => {
      if (cat.id === "random") return;
      let hits = 0;
      cat.keywords.forEach((kw) => {
        if (lower.includes(kw)) {
          // Multi-word matches carry slightly stronger weight
          hits += kw.includes(" ") ? 2 : 1;
        }
      });
      if (hits > bestHits) {
        bestHits = hits;
        bestCategoryId = cat.id;
      }
    });

    // Heuristic signals if still unmatched (question words, urgency, money symbols)
    if (bestHits === 0) {
      if (/\$\d+|money|pay|cost|price/.test(lower)) {
        bestCategoryId = "broke";
      } else if (/why\s+do\s+i|am\s+i\s+|should\s+i/.test(lower)) {
        bestCategoryId = "overthinker";
      } else if (/how\s+to\s+fix|install|error|crash/.test(lower)) {
        bestCategoryId = "tech";
      }
    }

    const chosenCat = CATEGORIES[bestCategoryId];
    const templateFn = pickVariant(chosenCat.templates, queryIndex);

    return {
      query,
      categoryId: bestCategoryId,
      categoryLabel: chosenCat.label,
      roast: templateFn(truncateText(query, 64)),
      specificityBonus: bestHits > 0 ? 8 : 4
    };
  }

  /**
   * Computes a meaningful Roast Score out of 100 based on chaos signals,
   * urgency terms, category variety, and query specificity.
   */
  function calculateRoastScore(analyzedItems, categoryCounts) {
    let score = 48; // Baseline roastability

    // More confessions expose more chaos
    score += Math.min(analyzedItems.length * 4, 22);

    // Reward diverse chaos across multiple categories
    const uniqueCategories = Object.keys(categoryCounts).length;
    score += Math.min(uniqueCategories * 4, 16);

    // Intensity modifiers from wording
    analyzedItems.forEach((item) => {
      const q = item.query.toLowerCase();
      if (/overnight|fast|7 days|4 hours|2am|3am|urgent|tonight/.test(q)) score += 4;
      if (/\?/.test(q)) score += 1;
      if (item.specificityBonus >= 14) score += 2;
    });

    // Gentle variation on "Roast Again" without wild swings
    score += (state.roastRound % 5) - 2;

    return Math.max(35, Math.min(99, Math.round(score)));
  }

  function getScoreSeverity(score) {
    if (score >= 90) return "🔥 Delete Your Router Immediately";
    if (score >= 75) return "🚨 Chronically Unhinged";
    if (score >= 58) return "😬 Certified Search Menace";
    return "👀 Mildly Questionable";
  }

  /**
   * Builds the complete roast report: score, personality, top category,
   * 3 to 5 personalized roasts, and final verdict.
   */
  function generateRoastReport(queries) {
    state.roastRound += 1;

    const analyzed = queries.map((q, idx) => analyzeSingleQuery(q, idx));

    // Tally category frequencies
    const categoryCounts = {};
    analyzed.forEach((item) => {
      categoryCounts[item.categoryId] = (categoryCounts[item.categoryId] || 0) + 1;
    });

    // Determine Top Category
    const sortedCategories = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]);
    const topCategoryId = sortedCategories[0][0];
    const topCategory = CATEGORIES[topCategoryId];

    // Pick 3 to 5 personalized roasts
    // Prioritize highest specificity & variety of queries, rotating on Roast Again
    const prioritized = [...analyzed].sort((a, b) => b.specificityBonus - a.specificityBonus);
    const selectedRoasts = [];
    const seenQueries = new Set();

    // Rotate starting offset on subsequent rounds if user submitted > 5 queries
    const startShift = analyzed.length > 5 ? (state.roastRound - 1) % analyzed.length : 0;
    const rotated = prioritized.slice(startShift).concat(prioritized.slice(0, startShift));

    for (const item of rotated) {
      if (selectedRoasts.length >= 5) break;
      if (!seenQueries.has(item.query)) {
        seenQueries.add(item.query);
        selectedRoasts.push({
          query: item.query,
          categoryLabel: item.categoryLabel,
          roast: item.roast
        });
      }
    }

    // Add a cross-category combo roast if space remains and pattern fits
    if (selectedRoasts.length < 5) {
      for (const combo of COMBO_ROASTS) {
        if (combo.requires.every((req) => categoryCounts[req])) {
          selectedRoasts.push({
            query: "Pattern Detected Across Searches",
            categoryLabel: CATEGORIES[combo.category].label,
            roast: pickVariant(combo.roasts, 1)
          });
          break;
        }
      }
    }

    // Guarantee at least 3 roast cards even when user only submitted 1 or 2 queries
    const backupTakes = [
      {
        query: "Overall Search Energy",
        categoryLabel: topCategory.label,
        roast: `Putting "${truncateText(queries[0], 45)}" into a search bar tells us your group chat has stopped giving you free advice.`
      },
      {
        query: "Incognito Mode Audit",
        categoryLabel: "Overthinker Pro Max 🧠",
        roast: "The fact that you hand-picked these searches means the ones you DIDN'T type are probably way worse."
      },
      {
        query: "Browser Algorithm Reaction",
        categoryLabel: "Random Search Legend 🤡",
        roast: "Somewhere inside a data center, an ad-targeting server just threw up its hands and gave up on understanding you."
      }
    ];

    let backupIdx = 0;
    while (selectedRoasts.length < 3 && backupIdx < backupTakes.length) {
      selectedRoasts.push(backupTakes[(backupIdx + state.roastRound) % backupTakes.length]);
      backupIdx++;
    }

    const score = calculateRoastScore(analyzed, categoryCounts);
    const personality = pickVariant(topCategory.personalities, 0);
    const verdict = pickVariant(topCategory.verdicts, 0);

    const breakdown = sortedCategories.map(([catId, count]) => ({
      label: CATEGORIES[catId].label,
      count
    }));

    return {
      score,
      severity: getScoreSeverity(score),
      personality,
      topCategory: {
        label: topCategory.label,
        note: topCategory.note
      },
      breakdown,
      roasts: selectedRoasts.slice(0, 5),
      verdict,
      queryCount: queries.length
    };
  }

  // --------------------------------------------------------------------------
  // 8. View Transitions, Loading Animation & Results Rendering
  // --------------------------------------------------------------------------
  function switchView(viewName) {
    dom.roastZone.classList.toggle("hidden", viewName !== "input");
    dom.loadingSection.classList.toggle("hidden", viewName !== "loading");
    dom.resultsSection.classList.toggle("hidden", viewName !== "results");
  }

  function animateScoreCounter(targetScore) {
    const circumference = 2 * Math.PI * 58; // r = 58 -> ~364.42
    dom.scoreRingProgress.style.strokeDasharray = `${circumference}`;
    dom.scoreRingProgress.style.strokeDashoffset = `${circumference}`;

    // Trigger ring animation on next frame
    requestAnimationFrame(() => {
      const offset = circumference - (targetScore / 100) * circumference;
      dom.scoreRingProgress.style.strokeDashoffset = `${offset}`;
    });

    const duration = 900;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      const currentVal = Math.round(eased * targetScore);
      dom.scoreValue.textContent = String(currentVal);

      if (progress < 1) {
        requestAnimationFrame(step);
      }
    }

    requestAnimationFrame(step);
  }

  function renderResultsDashboard(report) {
    state.currentReport = report;

    dom.scoreSeverity.textContent = report.severity;
    dom.personalityTitle.textContent = report.personality.title;
    dom.personalityDesc.textContent = report.personality.desc;

    dom.topCategoryBadge.textContent = report.topCategory.label;
    dom.topCategoryNote.textContent = report.topCategory.note;

    // Breakdown pills
    dom.categoryBreakdown.textContent = "";
    report.breakdown.forEach((item) => {
      const pill = document.createElement("span");
      pill.className = "breakdown-pill";
      pill.textContent = `${item.label} ×${item.count}`;
      dom.categoryBreakdown.appendChild(pill);
    });

    // Personalized roast cards
    dom.roastCardsContainer.textContent = "";
    report.roasts.forEach((entry, idx) => {
      const card = document.createElement("article");
      card.className = "roast-item-card";
      card.style.animationDelay = `${idx * 80}ms`;

      const topRow = document.createElement("div");
      topRow.className = "roast-item-top";

      const tag = document.createElement("span");
      tag.className = "roast-cat-tag";
      tag.textContent = entry.categoryLabel;
      topRow.appendChild(tag);

      const quote = document.createElement("div");
      quote.className = "roast-query-quote";
      quote.textContent = `"${entry.query}"`;

      const roastP = document.createElement("p");
      roastP.className = "roast-line";
      roastP.textContent = entry.roast;

      card.appendChild(topRow);
      card.appendChild(quote);
      card.appendChild(roastP);
      dom.roastCardsContainer.appendChild(card);
    });

    dom.verdictText.textContent = report.verdict;

    switchView("results");
    window.scrollTo({ top: 0, behavior: "smooth" });
    animateScoreCounter(report.score);
  }

  function runRoastSequence() {
    // Helpful UX: if user typed a query in the box and clicked ROAST ME directly, include it!
    const pendingInput = dom.searchInput.value.trim();
    if (pendingInput && state.queries.length < MAX_QUERIES) {
      const added = addQuery(pendingInput);
      if (!added) return;
    }

    if (state.queries.length === 0) {
      showError("Add at least 1 search query (or click 'Try Sample Searches') before getting roasted!");
      dom.searchInput.focus();
      return;
    }

    clearError();
    switchView("loading");
    window.scrollTo({ top: 0, behavior: "smooth" });

    dom.loadingProgress.style.width = "10%";
    dom.loadingStatus.textContent = LOADING_MESSAGES[0];

    let step = 0;
    const totalSteps = 5;
    const interval = setInterval(() => {
      step += 1;
      const pct = Math.min(step * 22, 100);
      dom.loadingProgress.style.width = `${pct}%`;
      dom.loadingStatus.textContent = LOADING_MESSAGES[Math.min(step, LOADING_MESSAGES.length - 1)];

      if (step >= totalSteps) {
        clearInterval(interval);
        const report = generateRoastReport(state.queries);
        renderResultsDashboard(report);
      }
    }, 260);
  }

  // --------------------------------------------------------------------------
  // 9. Share Feature (Web Share API, Clipboard Fallback, & PNG Card Generator)
  // --------------------------------------------------------------------------
  function buildShareText(report) {
    const topBurns = report.roasts
      .slice(0, 3)
      .map((r, i) => `${i + 1}. "${r.query}" -> ${r.roast}`)
      .join("\n");

    return [
      `🔥 My Search History Roast Report`,
      `Roast Score: ${report.score}/100 (${report.severity})`,
      `Personality: ${report.personality.title}`,
      `Top Category: ${report.topCategory.label}`,
      ``,
      `Top Roasts:`,
      topBurns,
      ``,
      `Verdict: ${report.verdict}`
    ].join("\n");
  }

  function drawWrappedText(ctx, text, x, y, maxWidth, lineHeight, maxLines = 4) {
    const words = text.split(" ");
    let line = "";
    let currentY = y;
    let linesDrawn = 0;

    for (let i = 0; i < words.length; i++) {
      const testLine = line ? `${line} ${words[i]}` : words[i];
      const width = ctx.measureText(testLine).width;

      if (width > maxWidth && line) {
        linesDrawn++;
        if (linesDrawn >= maxLines) {
          ctx.fillText(truncateText(line, Math.max(1, line.length - 2)) + "…", x, currentY);
          return currentY + lineHeight;
        }
        ctx.fillText(line, x, currentY);
        line = words[i];
        currentY += lineHeight;
      } else {
        line = testLine;
      }
    }

    if (line) {
      ctx.fillText(line, x, currentY);
      currentY += lineHeight;
    }
    return currentY;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function renderRoastCardToCanvas(report) {
    const canvas = dom.roastCardCanvas;
    const ctx = canvas.getContext("2d");
    const W = canvas.width;
    const H = canvas.height;

    // Background
    ctx.fillStyle = "#09090d";
    ctx.fillRect(0, 0, W, H);

    // Subtle Purple & Orange Glows
    const purpleGrad = ctx.createRadialGradient(160, 120, 20, 160, 120, 420);
    purpleGrad.addColorStop(0, "rgba(168, 85, 247, 0.25)");
    purpleGrad.addColorStop(1, "rgba(168, 85, 247, 0)");
    ctx.fillStyle = purpleGrad;
    ctx.fillRect(0, 0, W, H);

    const orangeGrad = ctx.createRadialGradient(W - 140, H - 180, 20, W - 140, H - 180, 460);
    orangeGrad.addColorStop(0, "rgba(249, 115, 22, 0.24)");
    orangeGrad.addColorStop(1, "rgba(249, 115, 22, 0)");
    ctx.fillStyle = orangeGrad;
    ctx.fillRect(0, 0, W, H);

    // Outer Card Border
    drawRoundedRect(ctx, 36, 36, W - 72, H - 72, 34);
    ctx.fillStyle = "rgba(18, 18, 26, 0.92)";
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.strokeStyle = "rgba(255, 255, 255, 0.12)";
    ctx.stroke();

    // Top Brand Header
    ctx.fillStyle = "#fdba74";
    ctx.font = "700 26px Inter, sans-serif";
    ctx.fillText("🔥 ROAST MY SEARCH HISTORY", 82, 108);

    // Score Pill (Top Right)
    const brandGrad = ctx.createLinearGradient(740, 68, 990, 134);
    brandGrad.addColorStop(0, "#a855f7");
    brandGrad.addColorStop(1, "#f97316");
    drawRoundedRect(ctx, 730, 68, 268, 66, 33);
    ctx.fillStyle = brandGrad;
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 30px Space Grotesk, Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(`SCORE: ${report.score}/100`, 864, 111);
    ctx.textAlign = "left";

    // Personality Title
    ctx.fillStyle = "#8f90a6";
    ctx.font = "700 20px Inter, sans-serif";
    ctx.fillText("SEARCH PERSONALITY", 82, 186);

    ctx.fillStyle = "#ffffff";
    ctx.font = "700 44px Space Grotesk, Inter, sans-serif";
    let cursorY = drawWrappedText(ctx, report.personality.title, 82, 240, W - 164, 52, 2);

    // Top Category Pill
    drawRoundedRect(ctx, 82, cursorY + 4, 470, 48, 24);
    ctx.fillStyle = "rgba(168, 85, 247, 0.18)";
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = "rgba(168, 85, 247, 0.45)";
    ctx.stroke();

    ctx.fillStyle = "#e9d5ff";
    ctx.font = "600 23px Inter, sans-serif";
    ctx.fillText(`Top Category: ${report.topCategory.label}`, 104, cursorY + 36);

    // Top 3 Roasts
    let cardY = cursorY + 86;
    const roastsToShow = report.roasts.slice(0, 3);

    roastsToShow.forEach((item) => {
      drawRoundedRect(ctx, 82, cardY, W - 164, 198, 20);
      ctx.fillStyle = "#191924";
      ctx.fill();
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      ctx.stroke();

      // Query quote
      ctx.fillStyle = "#a4a4b8";
      ctx.font = "500 22px Inter, sans-serif";
      ctx.fillText(`"${truncateText(item.query, 56)}"`, 110, cardY + 44);

      // Roast line
      ctx.fillStyle = "#f5f5f7";
      ctx.font = "600 27px Inter, sans-serif";
      drawWrappedText(ctx, item.roast, 110, cardY + 94, W - 220, 36, 3);

      cardY += 218;
    });

    // Verdict Box
    drawRoundedRect(ctx, 82, H - 228, W - 164, 116, 20);
    ctx.fillStyle = "rgba(249, 115, 22, 0.12)";
    ctx.fill();
    ctx.strokeStyle = "rgba(249, 115, 22, 0.35)";
    ctx.stroke();

    ctx.fillStyle = "#fdba74";
    ctx.font = "700 20px Inter, sans-serif";
    ctx.fillText("⚖️ FINAL VERDICT", 110, H - 188);

    ctx.fillStyle = "#ffffff";
    ctx.font = "500 24px Inter, sans-serif";
    drawWrappedText(ctx, report.verdict, 110, H - 150, W - 220, 32, 2);

    // Footer Watermark
    ctx.fillStyle = "#6f7086";
    ctx.font = "500 20px Inter, sans-serif";
    ctx.fillText("Generated locally • Roast My Search History", 82, H - 64);
  }

  async function copyRoastText() {
    if (!state.currentReport) return;
    const text = buildShareText(state.currentReport);

    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const tempArea = document.createElement("textarea");
        tempArea.value = text;
        tempArea.style.position = "fixed";
        tempArea.style.opacity = "0";
        document.body.appendChild(tempArea);
        tempArea.select();
        document.execCommand("copy");
        document.body.removeChild(tempArea);
      }
      showToast("📋 Roast summary copied to clipboard!");
    } catch (_err) {
      showToast("Could not copy automatically. Try downloading the PNG card!");
    }
  }

  function downloadPngCard() {
    if (!state.currentReport) return;
    renderRoastCardToCanvas(state.currentReport);

    const link = document.createElement("a");
    link.download = `roast-my-search-history-${state.currentReport.score}.png`;
    link.href = dom.roastCardCanvas.toDataURL("image/png");
    link.click();
    showToast("🖼️ Roast PNG card downloaded!");
  }

  async function shareViaWebApi() {
    if (!state.currentReport) return;
    const text = buildShareText(state.currentReport);

    if (!navigator.share) {
      await copyRoastText();
      showToast("Web Share isn't supported here — copied roast text instead!");
      return;
    }

    try {
      // Attempt sharing the PNG image + text when supported
      const blob = await new Promise((resolve) =>
        dom.roastCardCanvas.toBlob(resolve, "image/png")
      );

      if (blob && navigator.canShare) {
        const file = new File([blob], "roast-card.png", { type: "image/png" });
        if (navigator.canShare({ files: [file] })) {
          await navigator.share({
            title: "My Search History Roast 🔥",
            text,
            files: [file]
          });
          showToast("📤 Shared your roast!");
          return;
        }
      }

      await navigator.share({
        title: "My Search History Roast 🔥",
        text
      });
      showToast("📤 Shared your roast!");
    } catch (err) {
      if (err && err.name === "AbortError") return;
      await copyRoastText();
    }
  }

  function openShareModal() {
    if (!state.currentReport) return;
    renderRoastCardToCanvas(state.currentReport);
    dom.shareModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeShareModal() {
    dom.shareModal.classList.add("hidden");
    document.body.style.overflow = "";
  }

  // --------------------------------------------------------------------------
  // 10. Event Bindings
  // --------------------------------------------------------------------------
  function initEventListeners() {
    // Mobile menu toggle
    dom.mobileMenuBtn.addEventListener("click", () => {
      const isHidden = dom.mobileNav.classList.toggle("hidden");
      dom.mobileMenuBtn.setAttribute("aria-expanded", String(!isHidden));
    });

    // Close mobile menu when clicking a link
    dom.mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        dom.mobileNav.classList.add("hidden");
        dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });

    // Add query form submit
    dom.searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      addQuery(dom.searchInput.value);
    });

    // Clear validation message as user types
    dom.searchInput.addEventListener("input", () => {
      if (!dom.inputError.classList.contains("hidden")) {
        clearError();
      }
    });

    // Sample buttons
    dom.sampleBtn.addEventListener("click", loadRandomSamplePack);
    dom.navSampleBtn.addEventListener("click", loadRandomSamplePack);
    dom.mobileSampleBtn.addEventListener("click", () => {
      dom.mobileNav.classList.add("hidden");
      dom.mobileMenuBtn.setAttribute("aria-expanded", "false");
      loadRandomSamplePack();
    });

    // Clear all
    dom.clearAllBtn.addEventListener("click", () => {
      clearAllQueries();
      showToast("Cleared all search entries.");
    });

    // Primary Roast button
    dom.roastBtn.addEventListener("click", runRoastSequence);

    // Results actions (top bar + bottom bar)
    const handleRoastAgain = () => {
      if (!state.queries.length) return;
      const newReport = generateRoastReport(state.queries);
      renderResultsDashboard(newReport);
      showToast("🔥 Fresh roast variations served!");
    };

    const handleStartOver = () => {
      switchView("input");
      dom.roastZone.scrollIntoView({ behavior: "smooth" });
      dom.searchInput.focus();
    };

    dom.topRoastAgainBtn.addEventListener("click", handleRoastAgain);
    dom.roastAgainBtn.addEventListener("click", handleRoastAgain);

    dom.topShareBtn.addEventListener("click", openShareModal);
    dom.shareRoastBtn.addEventListener("click", openShareModal);

    dom.topStartOverBtn.addEventListener("click", handleStartOver);
    dom.startOverBtn.addEventListener("click", handleStartOver);

    // Interactive category showcase tiles
    dom.categoriesGrid.addEventListener("click", (e) => {
      const tile = e.target.closest(".category-tile");
      if (!tile) return;
      const sampleQuery = tile.getAttribute("data-sample");
      if (!sampleQuery) return;

      switchView("input");
      const added = addQuery(sampleQuery);
      dom.roastZone.scrollIntoView({ behavior: "smooth" });
      if (added) {
        showToast(`Added "${truncateText(sampleQuery, 34)}"`);
      }
    });

    // Share modal controls
    dom.closeShareModalBtn.addEventListener("click", closeShareModal);
    dom.shareModal.addEventListener("click", (e) => {
      if (e.target === dom.shareModal) {
        closeShareModal();
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !dom.shareModal.classList.contains("hidden")) {
        closeShareModal();
      }
    });

    dom.nativeShareBtn.addEventListener("click", shareViaWebApi);
    dom.copyRoastBtn.addEventListener("click", copyRoastText);
    dom.downloadPngBtn.addEventListener("click", downloadPngCard);
  }

  // --------------------------------------------------------------------------
  // 11. Initialize App
  // --------------------------------------------------------------------------
  function init() {
    loadSavedQueries();
    renderQueryList();
    initEventListeners();
  }

  init();
})();
