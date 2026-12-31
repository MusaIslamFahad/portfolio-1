// Everything the site says lives here. Edit this file to update the portfolio.

/** How strong the proof behind a claim is. */
export type Level = "open" | "measured" | "stated";

export type Claim = {
  text: string;
  level: Level;
  proof: string;
  href?: string;
  linkLabel?: string;
};

export const me = {
  name: "Md. Musa Islam Fahad",
  short: "Fahad",
  line: "I build AI systems, then check where they fail.",
  intro:
    "AI and ML engineer in Dhaka. Research Executive at IQC Security Consultancy and Miiz Lab. I work on LLM applications, RAG systems and computer vision.",
  email: "musa.islam.fahad@gmail.com",
  resume: "https://drive.google.com/file/d/1GbDZkBJ6JntVh-68sWMaPOeC74rwjja_/view?usp=sharing",
  links: [
    { label: "GitHub", href: "https://github.com/MusaIslamFahad" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/md-musa-islam-fahad-b18759249/" },
    { label: "Kaggle", href: "https://www.kaggle.com/mdmusaislamfahad01" },
  ],
};

export const cases: {
  id: string;
  name: string;
  kind: string;
  problem: string;
  approach: string;
  results: Claim[];
  broke: { bug: string; fix: string }[];
  note?: string;
  repo?: string;
}[] = [
  {
    id: "lungcanet",
    name: "LungCANet",
    kind: "Lung CT classification",
    problem:
      "Sort lung CT slices into Benign, Malignant and Normal, and show which part of the image drove each answer.",
    approach:
      "A multi-scale entry block with CBAM residual stages, trained from scratch on IQ-OTH/NCCD and compared with five pretrained backbones. Data was split before augmentation. A smaller Lite version uses Ghost modules and Coordinate Attention.",
    results: [
      {
        text: "98.17% accuracy and 0.9999 macro AUC-ROC",
        level: "measured",
        proof:
          "Held-out test set of 109 images. The dataset has no true patient IDs, so patient-level leakage cannot be fully ruled out. This is a research model, not a diagnostic tool.",
      },
      {
        text: "LungCANet-Lite has 581,503 parameters",
        level: "measured",
        proof: "74.3% fewer than MobileNetV2, the smallest pretrained backbone in the comparison, and 95.5% fewer than the full LungCANet.",
      },
    ],
    broke: [
      { bug: "Grad-CAM was reading the wrong feature map.", fix: "Fixed the layer it reads from, because an explanation from the wrong layer explains nothing." },
      { bug: "Slices leaked between training and test data.", fix: "Addressed the slice-level leakage. Missing patient IDs remain a limit of the dataset." },
      { bug: "Layers meant to be fine-tuned stayed frozen, and the FLOPs count was wrong.", fix: "Corrected both before comparing models." },
    ],
  },
  {
    id: "sentinelmcp",
    name: "SentinelMCP",
    kind: "Red-teaming for AI agents",
    problem: "Before an agent gets real tools, find out whether a hostile prompt can make it misuse them or leak data.",
    approach:
      "Four LangGraph agents: an Attacker sends adversarial prompts, the Target answers, a Judge scores, and a Reporter builds a scorecard. It is also exposed as an MCP server.",
    results: [
      {
        text: "24 attack cases across 8 categories",
        level: "open",
        proof: "Prompt injection, tool hijacking, data exfiltration and more. The cases are in the eval folder of the repository.",
        href: "https://github.com/MusaIslamFahad/sentinelmcp",
        linkLabel: "Read the code",
      },
      {
        text: "A tool that actually fires overrides the Judge's opinion",
        level: "open",
        proof: "Tool hijacking is checked deterministically, so an objective signal is not left to an LLM.",
        href: "https://github.com/MusaIslamFahad/sentinelmcp/blob/main/agents/judge.py",
        linkLabel: "See judge.py",
      },
    ],
    broke: [
      { bug: "Extra braces in the Judge's commentary broke JSON parsing of a valid verdict.", fix: "Replaced a greedy regex with a decoder that reads exactly one object, and added a regression test." },
      { bug: "One test case running out of retries crashed the whole run.", fix: "The error is now logged against that case and the run continues." },
    ],
    repo: "https://github.com/MusaIslamFahad/sentinelmcp",
  },
  {
    id: "deeptrace",
    name: "DeepTrace",
    kind: "AI image provenance",
    problem: "Go beyond \"AI or real\" and ask which generator made an image: Stable Diffusion, Midjourney, DALL·E 3, Flux, or a camera.",
    approach:
      "An EfficientNet-B0, ViT-Small and frequency-domain ensemble with temperature calibration and Grad-CAM, served with FastAPI and a React dashboard.",
    results: [
      {
        text: "Training, calibration and serving code",
        level: "open",
        proof: "The whole pipeline is public.",
        href: "https://github.com/MusaIslamFahad/deeptrace",
        linkLabel: "Read the code",
      },
    ],
    broke: [],
    note: "The hosted demo shows the interface and API with mock predictions. It does not run a trained model.",
    repo: "https://github.com/MusaIslamFahad/deeptrace",
  },
];

export const work = [
  { name: "NewsSense AI", tag: "NLP", text: "Classifies a headline, reads its sentiment and pulls out named entities with three transformer models.", repo: "https://github.com/MusaIslamFahad/newssense-ai", demo: "https://newssenseai.vercel.app/" },
  { name: "ScholarRAG", tag: "LLM", text: "Ask questions about uploaded course materials. FastAPI and Next.js on free hosting, with Groq and Gemini fallback." },
  { name: "LangGraph support agent", tag: "LLM", text: "Classifies customer queries, routes them to specialist sub-agents and escalates when needed.", repo: "https://github.com/MusaIslamFahad/langgraph-customer-support-agent" },
  { name: "WTI oil forecasting", tag: "Forecasting", text: "ARIMA, Prophet and LSTM on 56 years of crude prices with walk-forward validation.", repo: "https://github.com/MusaIslamFahad/wti-oil-price-forecasting", demo: "https://musaislamfahad-oil-dashboard.streamlit.app/" },
  { name: "Sleep disorder prediction", tag: "Classic ML", text: "Predicts insomnia, sleep apnea or neither from lifestyle data, with SHAP explanations.", repo: "https://github.com/MusaIslamFahad/sleep-disorder-prediction" },
  { name: "AI travel guide", tag: "LLM", text: "A desktop assistant for exploring cities, with maps and Wikipedia images.", repo: "https://github.com/MusaIslamFahad/ai-travel-guide" },
];

export const timeline = [
  { when: "Dec 2026 – now", what: "Research Executive", where: "IQC Security Consultancy" },
  { when: "Nov 2026 – now", what: "Research Executive", where: "Miiz Lab" },
  { when: "Jun – Nov 2026", what: "Backend AI Engineer Intern", where: "FlyRank AI" },
  { when: "2022 – 2026", what: "B.Sc. in CSE, Data Science. CGPA 3.50 / 4.00", where: "Daffodil International University" },
  { when: "Sep – Oct 2021", what: "Campus Ambassador", where: "IMUNA" },
  { when: "2019 – 2021", what: "HSC, Science. GPA 5.00", where: "Government Science College" },
  { when: "2017 – 2019", what: "SSC, Science. GPA 5.00", where: "Sher-e-Bangla Nagar Govt. Boys' High School" },
];

export const teaching = [
  { name: "Python for AI Engineers", text: "Notebooks that go from Python basics to AI engineering and projects.", href: "https://github.com/MusaIslamFahad/python-for-ai-engineers" },
  { name: "Road to AI Engineer", text: "A module-by-module learning path from prerequisites to generative AI.", href: "https://github.com/MusaIslamFahad/road-to-ai-engineer" },
];

export const certificates = {
  href: "https://drive.google.com/drive/folders/15BSSR4W7VYkSO6Q-mDxWHmNGuMZt5TIh?usp=sharing",
  names: ["Data Analyst 101 (Microsoft)", "Data Science & ML with Python (Ostad)", "Data Science Math Skills (Duke University)", "Deep Learning for Text with PyTorch", "Intro to AI", "ChatGPT Basics", "Leadership Qualities", "Internship at IMUN"],
};
