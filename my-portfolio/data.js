window.PORTFOLIO_DATA = {
  profile: {
    name: "Vigneshkumar V",
    handle: "Vickyscorpz",
    location: "Villupuram, Tamil Nadu, India",
    email: "vigneshhkumarv@gmail.com",
    phone: "+91 7397515263",
    github: "https://github.com/Vickyscorpz",
    growfarmUrl: "https://growfarmverti.web.app/",
    roles: [
      "Agentic AI & Local LLM Builder",
      "Full-Stack & IoT Systems Engineer",
      "Web Data Extraction Engineer",
      "B.Tech IT Undergraduate (8.33 CGPA)"
    ]
  },

  growfarmCrops: {
    lettuce: {
      label: "🥬 Lettuce",
      zone: "Zone A — Leafy Greens",
      day: "Day 14 / 28 · On track",
      temp: "22.4°C",
      humidity: "68%",
      par: "412 µmol",
      flow: "2.3 L/m",
      buyback: "₹42 / 200g",
      irrigation: 75,
      misting: 40,
      lights: 85
    },
    basil: {
      label: "🌿 Basil",
      zone: "Zone A — Culinary Herbs",
      day: "Day 18 / 30 · Optimal",
      temp: "24.1°C",
      humidity: "64%",
      par: "465 µmol",
      flow: "2.1 L/m",
      buyback: "₹58 / 100g",
      irrigation: 70,
      misting: 35,
      lights: 92
    },
    tomato: {
      label: "🍅 Tomato",
      zone: "Zone B — Fruiting",
      day: "Day 32 / 55 · Flowering",
      temp: "25.0°C",
      humidity: "60%",
      par: "540 µmol",
      flow: "2.8 L/m",
      buyback: "₹68 / 250g",
      irrigation: 88,
      misting: 30,
      lights: 95
    },
    spinach: {
      label: "🌱 Spinach",
      zone: "Zone A — Fast Greens",
      day: "Day 11 / 24 · Thriving",
      temp: "20.8°C",
      humidity: "72%",
      par: "380 µmol",
      flow: "2.0 L/m",
      buyback: "₹35 / 200g",
      irrigation: 68,
      misting: 52,
      lights: 78
    },
    microgreens: {
      label: "✨ Microgreens",
      zone: "Zone C — High-Density Tray",
      day: "Day 06 / 10 · Harvest Soon",
      temp: "21.5°C",
      humidity: "74%",
      par: "320 µmol",
      flow: "1.6 L/m",
      buyback: "₹72 / 50g",
      irrigation: 60,
      misting: 78,
      lights: 72
    }
  },

  projects: [
    {
      title: "Jarvis: Local Agentic AI Voice Assistant",
      category: "ai",
      icon: "bx-bot",
      stars: "Local LLM",
      description:
        "Fully local voice-activated AI agent with wake-word detection, Whisper STT, Piper TTS, tool calling (apps, web search, file reads), and SQLite embedding-based long-term memory with workspace-sandboxed file safety.",
      tags: ["Python", "Ollama", "Qwen3", "Whisper", "Piper", "SQLite"],
      github: "https://github.com/Vickyscorpz/jarvis"
    },
    {
      title: "DynVoiceAssist — Animated AI Voice Orb",
      category: "ai",
      icon: "bx-microphone",
      stars: "10 ★",
      description:
        "Real-time AI voice assistant featuring a fluid animated orb UI powered by Anthropic Claude for natural conversational workflows.",
      tags: ["Claude API", "Voice UI", "HTML5", "JavaScript"],
      github: "https://github.com/Vickyscorpz/DynVoiceAssist"
    },
    {
      title: "Indoor Vertical Farming System (IoT)",
      category: "iot",
      icon: "bx-chip",
      stars: "55 ★",
      description:
        "1st Place & ₹10,000 award-winning automated indoor vertical farming hardware + firmware system monitoring 5+ environmental sensors with automated irrigation and lighting.",
      tags: ["C++", "IoT Sensors", "Automation", "REST API"],
      github: "https://github.com/Vickyscorpz/indoor-vertical-farming"
    },
    {
      title: "GrowFarmVerti Web & Buyback Platform",
      category: "fullstack",
      icon: "bx-leaf",
      stars: "Live App",
      description:
        "Full-stack Firebase web platform featuring a 24/7 zone telemetry dashboard, crop-specific presets, motor overrides, space yield calculator, and daily harvest buyback marketplace.",
      tags: ["Firebase", "REST API", "JavaScript", "SaaS UI"],
      github: "https://github.com/Vickyscorpz/growfarmverti",
      live: "https://growfarmverti.web.app/"
    },
    {
      title: "Solar Irrigation Using Mobile App",
      category: "iot",
      icon: "bx-sun",
      stars: "6 ★",
      description:
        "Smart solar-powered agricultural irrigation controller paired with mobile monitoring to optimize water usage and remote pump scheduling.",
      tags: ["C++", "IoT", "Solar", "Mobile Control"],
      github: "https://github.com/Vickyscorpz/solar-irrigation-using-mobile-app"
    },
    {
      title: "FlaskCancer — ML Prediction Web App",
      category: "ai",
      icon: "bx-pulse",
      stars: "2 ★",
      description:
        "Python & Flask machine learning diagnostic web application serving predictive classification models through a clean web interface.",
      tags: ["Python", "Flask", "Machine Learning", "HTML/CSS"],
      github: "https://github.com/Vickyscorpz/FlaskCancer"
    }
  ],

  skills: [
    {
      group: "AI & Agentic Systems",
      icon: "bx-brain",
      category: "ai",
      items: [
        "AI Agents & Tool Calling",
        "Local LLMs (Ollama, Llama, Qwen3)",
        "Groq API & Claude",
        "Whisper STT & Piper TTS",
        "Embedding Memory (SQLite)",
        "Google Antigravity & n8n"
      ]
    },
    {
      group: "Languages & Full Stack",
      icon: "bx-code-alt",
      category: "fullstack",
      items: [
        "Python",
        "Java",
        "HTML5 & CSS3",
        "JavaScript (ES6+)",
        "React.js",
        "Node.js & REST APIs"
      ]
    },
    {
      group: "Data, Cloud & Tools",
      icon: "bx-data",
      category: "tools",
      items: [
        "Web Data Extraction (8,000+ sources)",
        "MySQL & SQLite",
        "Firebase Hosting & Realtime DB",
        "Git & GitHub",
        "Figma & Postman",
        "IoT Telemetry & Automation"
      ]
    }
  ],

  terminalCommands: {
    help: {
      tool: "[tool:list_commands]",
      lines: [
        "Available commands: about, experience, growfarm, jarvis, skills, certs, contact, clear"
      ]
    },
    about: {
      tool: "[tool:read_profile('Vigneshkumar V')]",
      lines: [
        "Vigneshkumar V — B.Tech IT @ St. Joseph's College of Engineering (2023–2027, CGPA 8.33/10).",
        "Focused on Agentic AI, local LLMs with tool calling & memory, full-stack web apps, and IoT automation."
      ]
    },
    experience: {
      tool: "[tool:query_memory('Datapatterns.ai')]",
      lines: [
        "Web Data Extraction Engineer @ Datapatterns.ai (Aug 2025 – Oct 2025)",
        "• Automated extraction across 8,000+ web sources (-70% collection time)",
        "• Built Python cleaning & reporting scripts (-3 hrs/cycle)",
        "• Streamlined end-to-end data pipeline (-50% manual effort)"
      ]
    },
    growfarm: {
      tool: "[tool:inspect_live('https://growfarmverti.web.app/')]",
      lines: [
        "GrowFarmVerti — 1st Place & ₹10,000 Award (out of 50 teams)!",
        "• Monitors 5+ real-time parameters (Temp, Humidity, PAR Light, Water Flow, Moisture)",
        "• 90% less water, 60% less manual effort, 24/7 Firebase dashboard + Harvest Buyback."
      ]
    },
    jarvis: {
      tool: "[tool:read_repo('Vickyscorpz/jarvis')]",
      lines: [
        "Jarvis: Local Agentic AI Voice Assistant (Python + Ollama + Qwen3 + SQLite)",
        "• Wake word + Whisper speech recognition + Piper voice output",
        "• Tool calling for apps, web search, and workspace-sandboxed file ops",
        "• Long-term semantic memory stored locally in SQLite."
      ]
    },
    skills: {
      tool: "[tool:get_skills()]",
      lines: [
        "Languages: Python, Java | Full Stack: React.js, Node.js, HTML5, CSS3, REST APIs",
        "AI/Agents: Ollama, Qwen, Llama, Groq API, Whisper, Tool Calling, n8n, Antigravity",
        "DSA: 190+ LeetCode | 1,800+ Skillrack problems solved."
      ]
    },
    certs: {
      tool: "[tool:list_certifications()]",
      lines: [
        "• Python for Data Science (Elite Ranking) — NPTEL",
        "• Programming in Java (Elite Ranking) — NPTEL",
        "• Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
        "• Networking Basics — Cisco Networking Academy"
      ]
    },
    contact: {
      tool: "[tool:get_contact()]",
      lines: [
        "Email: vigneshhkumarv@gmail.com | Phone: +91 7397515263",
        "GitHub: github.com/Vickyscorpz | Location: Villupuram, Tamil Nadu"
      ]
    }
  }
};
