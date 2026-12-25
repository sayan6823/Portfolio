/* ==========================================================================
   Structured Portfolio Data — Sayan Chattopadhyay
   Palette: #CB7087 | #EDBECA | #FFD6DC | #FFF1E4
   ========================================================================== */

window.PORTFOLIO_DATA = {
  typingRoles: [
    'Python & GenAI Developer',
    'Agentic AI Developer',
    'Data Analyst',
    'Python & AI Developer',
    'BI & RAG Systems Engineer'
  ],

  skillGroups: [
    {
      category: 'ai',
      title: 'GenAI & Agentic AI',
      items: ['LangGraph', 'LangChain', 'Generative AI', 'Agentic AI', 'RAG']
    },
    {
      category: 'languages',
      title: 'Programming Languages',
      items: ['Python', 'SQL', 'JavaScript', 'C++', 'C', 'HTML5', 'CSS3']
    },
    {
      category: 'web',
      title: 'Frameworks & Web',
      items: ['FastAPI', 'React', 'Node.js & Express', 'Streamlit', 'Tailwind CSS', 'Vite']
    },
    {
      category: 'data',
      title: 'BI & Databases',
      items: ['Power BI', 'MS Excel', 'Oracle SQL', 'Neon PostgreSQL', 'SQLite']
    },
    {
      category: 'tools',
      title: 'Tools & Platforms',
      items: ['Git & GitHub', 'Render', 'Linux', 'Windows', 'VS Code']
    }
  ],

  projects: [
    {
      id: 'schemasentrix',
      title: 'SchemaSentrix',
      subtitle: 'Agentic AI Pre-Ingestion Validation Firewall',
      version: 'v3.16',
      category: 'Agentic AI & BI',
      metric: '5-Agent LangGraph',
      summary:
        'Enterprise Agentic AI validation firewall for Power BI and Qlik SharePoint Excel/CSV pipelines with 1-click Auto-Fix, SHA-256 duplicate checks, and GPT-4o reasoning.',
      tags: ['LangGraph', 'FastAPI', 'React 18', 'Fluent UI v9', 'GPT-4o', 'Power BI'],
      pipeline: [
        { step: 'Agent 01', label: 'Monitoring' },
        { step: 'Agent 02', label: 'Validation' },
        { step: 'Agent 03', label: 'Diagnosis' },
        { step: 'Agent 04', label: 'Remediation' },
        { step: 'Agent 05', label: 'Communication' }
      ],
      highlights: [
        'Designed a 5-agent LangGraph StateGraph workflow with conditional PASS fast-path vs. exception routing.',
        'Implemented SHA-256 duplicate checks, raw header parsing, and 1-click Auto-Fix.',
        'Integrated OpenAI GPT-4o reasoning via LangChain with Downstream BI Impact cards, Floating AI Chat Assistant, Power Automate Outlook webhook alerts, and pytest validation.'
      ],
      artworkSvg: `
        <svg viewBox="0 0 480 240" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#24141C"/>
              <stop offset="100%" stop-color="#3E1F2D"/>
            </linearGradient>
          </defs>
          <rect width="480" height="240" fill="url(#bg1)"/>
          <g opacity="0.2" stroke="#EDBECA" stroke-width="0.7">
            <line x1="0" y1="60" x2="480" y2="60"/><line x1="0" y1="120" x2="480" y2="120"/><line x1="0" y1="180" x2="480" y2="180"/>
            <line x1="96" y1="0" x2="96" y2="240"/><line x1="192" y1="0" x2="192" y2="240"/><line x1="288" y1="0" x2="288" y2="240"/><line x1="384" y1="0" x2="384" y2="240"/>
          </g>
          <path d="M55 120 L135 72 L240 120 L345 72 L425 120" fill="none" stroke="#EDBECA" stroke-width="2.4" class="svg-flow-line"/>
          <path d="M135 72 L240 168 L345 72" fill="none" stroke="#CB7087" stroke-width="2" class="svg-flow-line"/>
          <circle cx="55" cy="120" r="18" fill="#2A1720" stroke="#FFD6DC" stroke-width="2"/><text x="55" y="124" text-anchor="middle" fill="#FFF1E4" font-size="10" font-family="monospace">MON</text>
          <circle cx="135" cy="72" r="20" fill="#2A1720" stroke="#EDBECA" stroke-width="2"/><text x="135" y="76" text-anchor="middle" fill="#FFF1E4" font-size="10" font-family="monospace">VAL</text>
          <circle cx="240" cy="120" r="24" fill="#CB7087" stroke="#FFF1E4" stroke-width="2.2"/><text x="240" y="124" text-anchor="middle" fill="#FFF1E4" font-size="11" font-weight="bold" font-family="monospace">DIAG</text>
          <circle cx="240" cy="168" r="17" fill="#3E1F2D" stroke="#FFD6DC" stroke-width="1.8"/><text x="240" y="172" text-anchor="middle" fill="#FFD6DC" font-size="9" font-family="monospace">FIX</text>
          <circle cx="345" cy="72" r="20" fill="#2A1720" stroke="#EDBECA" stroke-width="2"/><text x="345" y="76" text-anchor="middle" fill="#FFF1E4" font-size="10" font-family="monospace">REM</text>
          <circle cx="425" cy="120" r="18" fill="#2A1720" stroke="#FFD6DC" stroke-width="2"/><text x="425" y="124" text-anchor="middle" fill="#FFF1E4" font-size="10" font-family="monospace">BI</text>
        </svg>
      `
    },
    {
      id: 'crisys',
      title: 'CRISYS',
      subtitle: 'Criminal Recognition & Identification System',
      version: 'v2.4.0',
      category: 'Full-Stack GenAI & CV',
      metric: 'IEEE GIET 2025',
      summary:
        'Full-stack AI forensic composite workstation routing witness-to-sketch generation across FLUX.1-schnell, DALL-E 3, and Stable Diffusion v1.4 with <100ms local DSP fallback.',
      tags: ['React 19', 'Tailwind v4', 'Node/Express', 'Neon PostgreSQL', 'OpenCV', 'FLUX.1'],
      pipeline: [
        { step: 'Stage 01', label: 'Witness NLP' },
        { step: 'Stage 02', label: 'FLUX / DALL-E 3' },
        { step: 'Stage 03', label: '<100ms Local DSP' },
        { step: 'Stage 04', label: 'Suspect Registry' }
      ],
      highlights: [
        'Architected with React 19, Vite, Tailwind CSS v4, Node.js/Express, Neon PostgreSQL/SQLite, and Render deployment.',
        'Engineered a 4-stage Agentic AI witness-to-sketch pipeline with an automatic <100ms Local Forensic Engine fallback.',
        'Implemented OpenCV/sharp pencil-sketch DSP (grayscale, inverted Gaussian blur, color-dodge), salted scrypt auth, persistent Case Dossiers, and Evidence Sheet export.'
      ],
      artworkSvg: `
        <svg viewBox="0 0 480 240" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#291620"/>
              <stop offset="100%" stop-color="#4A2232"/>
            </linearGradient>
          </defs>
          <rect width="480" height="240" fill="url(#bg2)"/>
          <circle cx="240" cy="115" r="70" fill="none" stroke="#EDBECA" stroke-width="1.4" stroke-dasharray="5 4" opacity="0.6"/>
          <circle cx="240" cy="115" r="50" fill="none" stroke="#CB7087" stroke-width="2" class="svg-flow-line"/>
          <path d="M210 95 Q240 65 270 95 Q275 130 240 155 Q205 130 210 95 Z" fill="rgba(255,214,220,0.12)" stroke="#FFD6DC" stroke-width="2"/>
          <line x1="150" y1="115" x2="330" y2="115" stroke="#EDBECA" stroke-width="1.4" opacity="0.7"/>
          <rect x="34" y="42" width="112" height="44" rx="8" fill="#1C0F16" stroke="#EDBECA" stroke-width="1.5"/>
          <text x="90" y="61" text-anchor="middle" fill="#FFD6DC" font-size="10" font-family="monospace">FLUX.1 / SD1.4</text>
          <text x="90" y="76" text-anchor="middle" fill="#EDBECA" font-size="9" font-family="monospace">4-Stage Agent</text>
          <rect x="334" y="142" width="114" height="44" rx="8" fill="#1C0F16" stroke="#CB7087" stroke-width="1.5"/>
          <text x="391" y="161" text-anchor="middle" fill="#FFF1E4" font-size="10" font-family="monospace">&lt;100ms DSP</text>
          <text x="391" y="176" text-anchor="middle" fill="#EDBECA" font-size="9" font-family="monospace">Pencil Sketch</text>
        </svg>
      `
    },
    {
      id: 'policyai',
      title: 'PolicyAI',
      subtitle: 'Enterprise Policy Knowledge Research Agent',
      version: 'RAG v2.0',
      category: 'RAG & Offline NLP',
      metric: '566 Pages / 1,889 Chunks',
      summary:
        'Self-hosted 3-agent LangGraph RAG web app (Search → Analysis → Validation) indexing 19 enterprise HR/L&D PDFs with verified [File | Page] citations and offline TF-IDF fallback.',
      tags: ['Python', 'FastAPI', 'LangGraph', 'FAISS', 'TF-IDF 12K', 'Llama 3 70B'],
      pipeline: [
        { step: 'Agent 01', label: 'Hybrid Search' },
        { step: 'Agent 02', label: 'Policy Analysis' },
        { step: 'Agent 03', label: 'Citation Validation' }
      ],
      highlights: [
        'Indexed 19 enterprise HR/L&D PDFs (566 pages, 1,889 chunks) with verified [File | Page] grounding.',
        'Built a zero-cost offline scikit-learn TF-IDF (12K features) + NumPy vector engine with synonym expansion and topic gating.',
        'Added pypdf kerning repair, persistent chat history, and optional NVIDIA NIM Llama 3 70B / Voyage AI support.'
      ],
      artworkSvg: `
        <svg viewBox="0 0 480 240" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg3" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#221219"/>
              <stop offset="100%" stop-color="#452130"/>
            </linearGradient>
          </defs>
          <rect width="480" height="240" fill="url(#bg3)"/>
          <rect x="44" y="48" width="94" height="128" rx="10" fill="#1C0F16" stroke="#EDBECA" stroke-width="1.8"/>
          <line x1="60" y1="78" x2="122" y2="78" stroke="#FFD6DC" stroke-width="2.5"/>
          <line x1="60" y1="98" x2="112" y2="98" stroke="#CB7087" stroke-width="2"/>
          <line x1="60" y1="116" x2="118" y2="116" stroke="#CB7087" stroke-width="2"/>
          <line x1="60" y1="134" x2="104" y2="134" stroke="#EDBECA" stroke-width="2"/>
          <path d="M138 112 L205 112" stroke="#FFD6DC" stroke-width="2.5" class="svg-flow-line"/>
          <rect x="205" y="72" width="110" height="80" rx="14" fill="#CB7087" stroke="#FFF1E4" stroke-width="2"/>
          <text x="260" y="108" text-anchor="middle" fill="#FFF1E4" font-size="12" font-weight="bold" font-family="monospace">FAISS +</text>
          <text x="260" y="126" text-anchor="middle" fill="#FFD6DC" font-size="11" font-family="monospace">TF-IDF 12K</text>
          <path d="M315 112 L365 112" stroke="#EDBECA" stroke-width="2.5" class="svg-flow-line"/>
          <rect x="365" y="64" width="84" height="96" rx="10" fill="#1C0F16" stroke="#FFD6DC" stroke-width="1.8"/>
          <text x="407" y="108" text-anchor="middle" fill="#FFF1E4" font-size="10" font-family="monospace">[File|Pg]</text>
          <text x="407" y="126" text-anchor="middle" fill="#EDBECA" font-size="9" font-family="monospace">Verified</text>
        </svg>
      `
    },
    {
      id: 'bi-migration-hub',
      title: 'Enterprise BI Migration Hub',
      subtitle: 'Cross-Platform BI Conversion & Cloud Orchestrator',
      version: 'Capgemini',
      category: 'BI & Data Engineering',
      metric: '3x BI Platforms',
      summary:
        'Unified BI migration web app and Streamlit accelerator converting Qlik & Tableau dashboards into Power BI and Looker with interactive relationship-linking animations.',
      tags: ['Power BI', 'Qlik Cloud', 'Tableau', 'Looker', 'Streamlit', 'Tailwind CSS'],
      pipeline: [
        { step: 'Ingest', label: 'Qlik Cloud / Extract' },
        { step: 'Repair', label: 'Data Type Resolver' },
        { step: 'Link', label: 'Schema Mapping' },
        { step: 'Deploy', label: 'Power BI / Looker' }
      ],
      highlights: [
        'Streamlined dashboard conversions across Qlik-to-Power BI, Tableau-to-Power BI, and Tableau-to-Looker.',
        'Diagnosed and fixed critical data-pipeline typing and extract conversion bugs for clean Power BI rendering.',
        'Engineered Qlik Cloud integration via Streamlit with backend orchestration and port-collision safeguards.'
      ],
      artworkSvg: `
        <svg viewBox="0 0 480 240" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg4" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#25151D"/>
              <stop offset="100%" stop-color="#482534"/>
            </linearGradient>
          </defs>
          <rect width="480" height="240" fill="url(#bg4)"/>
          <rect x="42" y="45" width="105" height="54" rx="10" fill="#1C0F16" stroke="#FFD6DC" stroke-width="1.8"/>
          <text x="94" y="76" text-anchor="middle" fill="#FFF1E4" font-size="12" font-family="monospace">Qlik Cloud</text>
          <rect x="42" y="135" width="105" height="54" rx="10" fill="#1C0F16" stroke="#EDBECA" stroke-width="1.8"/>
          <text x="94" y="166" text-anchor="middle" fill="#EDBECA" font-size="12" font-family="monospace">Tableau</text>
          <path d="M147 72 C205 72, 200 118, 250 118" fill="none" stroke="#FFD6DC" stroke-width="2.4" class="svg-flow-line"/>
          <path d="M147 162 C205 162, 200 118, 250 118" fill="none" stroke="#EDBECA" stroke-width="2.4" class="svg-flow-line"/>
          <rect x="250" y="84" width="90" height="68" rx="14" fill="#CB7087" stroke="#FFF1E4" stroke-width="2"/>
          <text x="295" y="114" text-anchor="middle" fill="#FFF1E4" font-size="11" font-weight="bold" font-family="monospace">BI HUB</text>
          <text x="295" y="132" text-anchor="middle" fill="#FFD6DC" font-size="9" font-family="monospace">Type Engine</text>
          <path d="M340 118 L382 78" stroke="#FFD6DC" stroke-width="2.2" class="svg-flow-line"/>
          <path d="M340 118 L382 158" stroke="#EDBECA" stroke-width="2.2" class="svg-flow-line"/>
          <rect x="382" y="50" width="70" height="50" rx="9" fill="#1C0F16" stroke="#FFF1E4" stroke-width="1.8"/>
          <text x="417" y="79" text-anchor="middle" fill="#FFF1E4" font-size="10" font-family="monospace">Power BI</text>
          <rect x="382" y="135" width="70" height="50" rx="9" fill="#1C0F16" stroke="#EDBECA" stroke-width="1.8"/>
          <text x="417" y="164" text-anchor="middle" fill="#FFD6DC" font-size="10" font-family="monospace">Looker</text>
        </svg>
      `
    },
    {
      id: 'emotion-music',
      title: 'Emotion & Gesture Music Recommender',
      subtitle: 'Real-Time Computer Vision Recommender',
      version: 'CV + DL',
      category: 'Computer Vision & ML',
      metric: 'Real-Time Webcam',
      summary:
        'Real-time camera-based facial emotion and MediaPipe hand-gesture music recommendation system with poker-face gesture fallback suggestions.',
      tags: ['Python', 'TensorFlow', 'OpenCV', 'MediaPipe', 'Tkinter UI'],
      pipeline: [
        { step: 'Capture', label: 'OpenCV Stream' },
        { step: 'Infer', label: 'Emotion CNN' },
        { step: 'Fallback', label: 'MediaPipe Gesture' },
        { step: 'Output', label: 'Playlist Match' }
      ],
      highlights: [
        'Trained and integrated TensorFlow facial emotion classification over live OpenCV video frames.',
        'Added MediaPipe hand-gesture recognition to handle neutral / poker-face states gracefully.',
        'Built an interactive Tkinter desktop interface for instant mood-to-music playback suggestions.'
      ],
      artworkSvg: `
        <svg viewBox="0 0 480 240" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <linearGradient id="bg5" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#23131B"/>
              <stop offset="100%" stop-color="#3F1E2C"/>
            </linearGradient>
          </defs>
          <rect width="480" height="240" fill="url(#bg5)"/>
          <g transform="translate(82,60)">
            <rect width="120" height="120" rx="18" fill="#1C0F16" stroke="#EDBECA" stroke-width="2"/>
            <circle cx="42" cy="48" r="7" fill="#FFD6DC"/>
            <circle cx="78" cy="48" r="7" fill="#FFD6DC"/>
            <path d="M40 78 Q60 96 80 78" fill="none" stroke="#CB7087" stroke-width="3" stroke-linecap="round"/>
          </g>
          <path d="M206 120 L274 120" stroke="#FFD6DC" stroke-width="2.5" class="svg-flow-line"/>
          <g transform="translate(278,66)">
            <rect width="144" height="108" rx="16" fill="#2A1720" stroke="#CB7087" stroke-width="2"/>
            <rect x="24" y="54" width="10" height="30" rx="3" fill="#FFD6DC"/>
            <rect x="44" y="34" width="10" height="50" rx="3" fill="#EDBECA"/>
            <rect x="64" y="22" width="10" height="62" rx="3" fill="#CB7087"/>
            <rect x="84" y="42" width="10" height="42" rx="3" fill="#FFF1E4"/>
            <rect x="104" y="30" width="10" height="54" rx="3" fill="#FFD6DC"/>
          </g>
        </svg>
      `
    }
  ]
};
