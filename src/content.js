export const resume = '/documents/srishti-jaiswal-resume.pdf';
export const github = 'https://github.com/Srishtijais16';
export const linkedin = 'https://www.linkedin.com/in/srishti-jaiswal-a92796257/';
export const email = 'srishtijaiswal51@gmail.com';

export const projects = [
  {
    name: 'Nova Desktop Assistant', type: 'Language models & automation', year: '2025–26',
    image: '/assets/nova-console.png', alt: 'Nova console showing a scheduled project review and a retrieved paper',
    description: 'A voice and text workspace for scheduling events and preparing research briefings.',
    detail: 'Schedule a project review for tomorrow, then ask for a briefing. The calendar agent retrieves the event from SQLite, the research agent finds the project manuscript, and the console shows the steps behind the answer.',
    stack: 'Python, FastAPI, React, SQLite, Groq', repo: github + '/nova-desktop-assistant',
    paper: '/documents/personalized-ai-voice-assistant-paper.pdf', paperLabel: 'Manuscript'
  },
  {
    name: 'ReviewLens', type: 'Computer vision & evaluation', year: '2026',
    image: '/assets/reviewlens-desk.png', alt: 'ReviewLens desk comparing the same model car photographed from two angles',
    description: 'An open-source review desk for comparing a customer photo with the product they purchased.',
    detail: 'The desk compares DINOv2 embeddings and perceptual hashes, then lets a reviewer record a decision. On held-out COIL-20 views, DINOv2 accepted 50 of 60 same-object pairs and 0 of 540 different-object pairs. The study uses controlled turntable photographs.',
    stack: 'DINOv2, ONNX Runtime, FastAPI, SQLite', repo: github + '/reviewlens',
    paper: '/documents/reviewlens-study.pdf', paperLabel: 'Technical report'
  }
];

export const experience = [
  {
    company: 'Cognizant', location: 'Chennai, India', roles: [
      ['Playwright Automation Intern', 'Dec 2026 – present', 'Browser automation and end-to-end testing for web applications using Playwright.'],
      ['Azure Data Engineering Intern', 'Jan – Apr 2026', 'Built a retail ETL pipeline in Azure Data Factory, organizing data from multiple sources into Bronze, Silver, and Gold layers.']
    ]
  },
  {
    company: 'Friday Technologies Ltd', location: 'United Kingdom · Remote', roles: [
      ['AI Automation Intern', 'Jul – Nov 2025', 'Automated client workflows with n8n, Make.com, and GoHighLevel, and integrated voice agents using Vapi and Retell.']
    ]
  },
  {
    company: 'CDW Technologies', location: 'Chennai, India', roles: [
      ['LLM Applications Intern · STEP', 'Jan 2025', 'Built code-generation and healthcare chatbots with LangChain and Mistral. Used vector search to retrieve supporting documents for healthcare questions.']
    ]
  },
  {
    company: 'Aristo Creative Technologies', location: 'Chennai, India', roles: [
      ['Python Development & E-commerce Automation Intern', 'Nov – Dec 2024', 'Built a visual product suggestion tool, validated customer review photos with image hashing, and filtered inappropriate comments using keyword rules.']
    ]
  }
];

export const credentials = [
  ['Claude Certified Developer – Professional', 'Anthropic', 'Dec 2026'],
  ['Data Analytics with Python', 'NPTEL', 'May 2025', '/certificates/data-analytics/data-analytics-with-python-nptel-2025.jpeg'],
  ['Generative AI Applications and Python Fundamentals', 'HCL GUVI', 'Mar 2025', '/certificates/ai-ml/generative-ai-applications-python-fundamentals-guvi-hcl-2025.png'],
  ['Supervised Machine Learning: Regression and Classification', 'DeepLearning.AI and Stanford Online via Coursera', 'May 2024', 'https://coursera.org/verify/N8ZBA7ETZW7R']
];
