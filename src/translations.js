export const translations = {
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      education: "Education",
      contact: "Contact",
      resume: "Resume",
    },
    hero: {
      location: "Cairo, Egypt • Open to Remote & Relocation",
      name: "Ahmed Gaiter",
      role: "AI & Backend Software Engineer",
      bio: "Software engineer specializing in applied AI and Python backend architectures. Builds stateful agent workflows with LangGraph, asynchronous microservices with FastAPI, and resilient Redis/Celery queue pipelines.",
      btnResume: "Download Resume",
      btnWhatsApp: "WhatsApp",
      btnEmail: "Email Me",
      copied: "Copied!",
      stack: [
        "Python (AsyncIO)",
        "FastAPI",
        "LangGraph",
        "Redis",
        "Celery",
        "PostgreSQL",
        "Docker"
      ]
    },
    about: {
      sectionTitle: "About",
      headline: "Backend and AI systems engineering.",
      p1: "I build backend services and multi-agent workflows that keep working when a model or a provider fails. My work centers on explicit state machines, asynchronous concurrency, and strict schema validation with Pydantic.",
      p2: "My core stack includes Python (AsyncIO), FastAPI, LangGraph, Redis, PostgreSQL, and Docker, with a disciplined focus on clean architecture and automated testing (Pytest).",
      highlights: [
        {
          title: "Distributed Concurrency",
          desc: "Full-duplex WebSockets and Celery workers that take slow tasks off the API."
        },
        {
          title: "Stateful Agent Graphs",
          desc: "Cyclic workflows with LangGraph and tool calling limited by user role."
        },
        {
          title: "Model Evals & Alignment",
          desc: "Auditing LLM-generated code, adversarial prompt testing, and strict Pydantic schemas."
        },
        {
          title: "Formal CS Foundation",
          desc: "B.Sc. in Computer Science from Mansoura University (2019–2023)."
        }
      ]
    },
    projects: {
      sectionTitle: "Projects",
      headline: "Featured systems with source code and live demos.",
      viewDemo: "Live Demo",
      viewCode: "Source Code",
      items: [
        {
          id: "autohire",
          title: "AutoHire",
          subtitle: "Autonomous Real-Time Technical Interview Platform",
          desc: "A live technical interview engine utilizing LangGraph state machines paired with bidirectional FastAPI WebSockets. Answers are scored by a Celery worker over Redis, with an in-process fallback, and model calls fall back from Groq to Google Gemini.",
          tags: ["FastAPI", "LangGraph", "WebSockets", "Redis", "Celery", "Pytest", "React"],
          demo: "https://ai-automation-interview.vercel.app/",
          github: "https://github.com/ahmedgeeter/ai-interview-automation",
          image: "/project-AutoHire1.png",
          images: ["/project-AutoHire1.png", "/project-AutoHire2.png"]
        },
        {
          id: "shiphny",
          title: "Shiphny",
          subtitle: "AI Support Agent for a Demo Shipping Company",
          desc: "A support assistant for a fictional shipping company, built as a LangGraph agent with tools for tracking, cancellation and billing. Identity checks run in code before any customer data is shown. Uses PostgreSQL with Alembic migrations and falls back between model providers.",
          tags: ["FastAPI", "LangGraph", "PostgreSQL", "Alembic", "Docker"],
          demo: "https://shiphny-ai-support.vercel.app/",
          github: "https://github.com/ahmedgeeter/shiphny-ai-support",
          image: "/project-shiphny.png"
        },
        {
          id: "meridian",
          title: "Meridian",
          subtitle: "Multimodal Document Intelligence",
          desc: "Audits blueprints and invoices with a Qwen vision model, transcribes voice notes with Whisper, and returns results validated by Pydantic v2 schemas.",
          tags: ["FastAPI", "Qwen Vision", "Whisper", "Pydantic v2", "React"],
          demo: "https://ai-auditor-ocr-voice.vercel.app/",
          github: "https://github.com/ahmedgeeter/ai-auditor-ocr-voice",
          image: "/project-meridian-audit.png"
        },
        {
          id: "guardrails",
          title: "LLM Safety Guardrail API",
          subtitle: "Security Microservice for AI Workflows",
          desc: "Checks prompts before they reach an LLM: rule-based detection of common prompt-injection phrases in English and Arabic, and redaction of emails, phone numbers, cards and API keys.",
          tags: ["FastAPI", "Pydantic v2", "Pytest", "Docker"],
          demo: null,
          github: "https://github.com/ahmedgeeter/LLM-Safety-Guardrail-API",
          image: "/project-rag.png",
          isApi: true
        }
      ]
    },
    experience: {
      sectionTitle: "Experience",
      headline: "Independent work and contract roles.",
      jobs: [
        {
          role: "AI & Backend Software Engineer",
          company: "Independent Projects · Remote",
          period: "Jan 2024 — Present",
          bullets: [
            "Built and deployed asynchronous FastAPI backends and RAG pipelines, with slow processing moved to Redis-backed Celery workers.",
            "Added fallback between Groq, Gemini and OpenAI, so a rate limit or an outage at one provider does not stop the app.",
            "Built a commerce backend integrating payment webhooks (Stripe) with atomic PostgreSQL ledger updates; containerized services via Docker and GitHub Actions CI/CD."
          ],
          skills: ["Python", "FastAPI", "LangGraph", "Redis", "Celery", "Docker", "PostgreSQL", "CI/CD"]
        },
        {
          role: "AI Integration Engineer",
          company: "Springer Capital · Contract",
          period: "May 2025 — Sep 2025",
          bullets: [
            "Developed Python automation scripts and LLM-enabled API integrations for operational workflows, data transformations, and ingestion pipelines.",
            "Collaborated within an agile remote engineering squad to standardize API schemas and streamline data ingestion pipeline reliability."
          ],
          skills: ["Python", "Automation", "LLM APIs", "Data Ingestion", "FastAPI"]
        },
        {
          role: "AI Alignment & Code Security Specialist",
          company: "Atlas Capture · Contract",
          period: "Dec 2024 — Feb 2025",
          bullets: [
            "Audited and debugged complex Python and TypeScript code generated by frontier LLMs to produce high-benchmark RLHF alignment datasets.",
            "Evaluated adversarial prompt injection benchmarks, jailbreak attempts, and hallucination vectors to enforce model response safety.",
            "Applied strict Pydantic-based schema checks and deterministic validation to verify structured API and model outputs."
          ],
          skills: ["RLHF", "Model Evals", "Prompt Security", "Python", "Pydantic", "TypeScript"]
        }
      ]
    },
    skills: {
      sectionTitle: "Technical Skills",
      headline: "Core technologies and engineering proficiencies.",
      groups: [
        {
          title: "AI & Agentic Systems",
          skills: [
            "LangGraph (Cyclic Graphs)",
            "RAG Pipelines",
            "Tool Calling Guardrails",
            "LiteLLM Provider Routing",
            "Provider Fallback",
            "Groq & Gemini APIs",
            "Whisper & Vision LLMs"
          ]
        },
        {
          title: "Backend & Systems",
          skills: [
            "Python (AsyncIO)",
            "FastAPI Microservices",
            "WebSockets",
            "Celery Task Queues",
            "Redis (Pub/Sub & Cache)",
            "Pydantic v2 Schemas",
            "SQLAlchemy & Alembic"
          ]
        },
        {
          title: "DevOps & Cloud",
          skills: [
            "Docker & Docker Compose",
            "Kubernetes Manifests",
            "GitHub Actions CI/CD",
            "Linux / Bash",
            "Pytest Testing Suites",
            "Cloudflare Pages & DNS"
          ]
        },
        {
          title: "Databases & Full-Stack",
          skills: [
            "PostgreSQL",
            "Vector Search (FAISS/PGVector)",
            "TypeScript",
            "React 18 & Next.js",
            "Tailwind CSS"
          ]
        }
      ]
    },
    education: {
      sectionTitle: "Education & Certifications",
      headline: "Academic degree and specialized training.",
      degree: {
        title: "B.Sc. in Computer Science",
        institution: "Mansoura University, Egypt",
        period: "2019 — 2023",
        desc: "Core coursework: Data Structures & Algorithms, Distributed Systems, Operating Systems, Database Management Systems, and Artificial Intelligence."
      },
      certs: [
        {
          title: "AI Engineering Masterclass",
          issuer: "Dr. Mahmoud Eid",
          year: "2026",
          desc: "Advanced multi-agent architectures, deterministic LangGraph workflows, memory management, and production LLM engineering."
        },
        {
          title: "Backend Development Certificate",
          issuer: "Mansoura University",
          year: "2022",
          desc: "Relational database schema design, RESTful APIs, authentication, and high-concurrency systems."
        },
        {
          title: "Ethics in the Age of Generative AI",
          issuer: "IBM",
          year: "2024",
          desc: "Model alignment, deterministic output guardrails, bias remediation, and responsible AI deployment."
        }
      ]
    },
    contact: {
      sectionTitle: "Contact",
      headline: "Let's connect.",
      desc: "Available for Applied AI Engineer and Python Backend roles (Full-Time or Contract, Remote or Relocation). Feel free to reach out directly.",
      btnEmail: "Email Me",
      btnWhatsApp: "WhatsApp",
      btnLinkedIn: "LinkedIn",
      btnGitHub: "GitHub",
      btnResume: "Download Resume (PDF)",
      copyEmail: "Copy email",
      footer: "© {year} Ahmed Gaiter. Built with React and Vite."
    }
  },
  ar: {
    nav: {
      about: "عنّي",
      projects: "المشاريع",
      experience: "الخبرات",
      skills: "المهارات",
      education: "التعليم",
      contact: "التواصل",
      resume: "السيرة الذاتية",
    },
    hero: {
      location: "القاهرة، مصر • متاح للعمل عن بُعد والانتقال",
      name: "أحمد جيتر",
      role: "مهندس برمجيات ذكاء اصطناعي وباك إند",
      bio: "مهندس برمجيات متخصص في الذكاء الاصطناعي التطبيقي وتطوير الأنظمة الخلفية ببايثون. أبني تدفقات وكلاء أذكياء بـ LangGraph، وخدمات مصغرة غير متزامنة بـ FastAPI، وطوابير معالجة مرنة بـ Redis و Celery.",
      btnResume: "تحميل السيرة الذاتية",
      btnWhatsApp: "واتساب",
      btnEmail: "مراسلتي عبر البريد",
      copied: "تم النسخ!",
      stack: [
        "Python (AsyncIO)",
        "FastAPI",
        "LangGraph",
        "Redis",
        "Celery",
        "PostgreSQL",
        "Docker"
      ]
    },
    about: {
      sectionTitle: "نبذة عني",
      headline: "هندسة أنظمة ذكاء اصطناعي وواجهات خلفية.",
      p1: "أركز على بناء واجهات برمجية وأنظمة وكلاء متعددين تستمر في العمل عند تعطل نموذج أو مزود. يرتكز عملي على آلات حالات واضحة، والتزامن غير المتزامن، والتدقيق الصارم للمخططات عبر Pydantic.",
      p2: "تتضمن أدواتي الأساسية بايثون (AsyncIO)، و FastAPI، و LangGraph، و Redis، و PostgreSQL، و Docker، مع التزام كامل بالمعمارية النظيفة، والاختبارات المؤتمتة (Pytest).",
      highlights: [
        {
          title: "أنظمة موزعة ومتزامنة",
          desc: "اتصال WebSockets بـ FastAPI، ونقل المهام البطيئة إلى Celery."
        },
        {
          title: "مخططات وكلاء أذكياء",
          desc: "تدفقات عمل حلقية بـ LangGraph، واستدعاء أدوات محدد حسب صلاحية المستخدم."
        },
        {
          title: "محاذاة وأمان النماذج",
          desc: "تدقيق الأكواد المولدة من النماذج، واختبارات الأمان ضد حقن الأوامر، وتدقيق المخططات."
        },
        {
          title: "أساس أكاديمي",
          desc: "بكالوريوس علوم الحاسب من جامعة المنصورة (2019–2023)."
        }
      ]
    },
    projects: {
      sectionTitle: "المشاريع",
      headline: "أنظمة برمجية مطبقة مع الكود المصدري والمعاينة الحية.",
      viewDemo: "معاينة حية",
      viewCode: "الكود المصدري",
      items: [
        {
          id: "autohire",
          title: "AutoHire",
          subtitle: "منصة تقييم مقابلات تقنية ذكية ولحظية",
          desc: "محرك مقابلات تقنية حية يعتمد على آلة حالات LangGraph واتصال WebSockets ثنائي الاتجاه في FastAPI. يقيّم الإجابات عامل Celery عبر Redis مع بديل داخل الخدمة نفسها، وتنتقل طلبات النموذج من Groq إلى Gemini عند التعطل.",
          tags: ["FastAPI", "LangGraph", "WebSockets", "Redis", "Celery", "Pytest", "React"],
          demo: "https://ai-automation-interview.vercel.app/",
          github: "https://github.com/ahmedgeeter/ai-interview-automation",
          image: "/project-AutoHire1.png",
          images: ["/project-AutoHire1.png", "/project-AutoHire2.png"]
        },
        {
          id: "shiphny",
          title: "Shiphny",
          subtitle: "مساعد دعم ذكي لشركة شحن تجريبية",
          desc: "مساعد دعم لشركة شحن خيالية، مبني كوكيل LangGraph بأدوات للتتبع والإلغاء والفواتير. يتأكد الكود من هوية العميل قبل عرض أي بيانات. يستخدم PostgreSQL مع ترحيلات Alembic وينتقل بين مزودي النماذج عند التعطل.",
          tags: ["FastAPI", "LangGraph", "PostgreSQL", "Alembic", "Docker"],
          demo: "https://shiphny-ai-support.vercel.app/",
          github: "https://github.com/ahmedgeeter/shiphny-ai-support",
          image: "/project-shiphny.png"
        },
        {
          id: "meridian",
          title: "Meridian",
          subtitle: "نظام تدقيق المستندات والمخططات الصناعية",
          desc: "يدقق المخططات الهندسية والفواتير بنموذج رؤية من Qwen، ويفرّغ الملاحظات الصوتية بـ Whisper، ويتحقق من شكل النتائج بـ Pydantic v2.",
          tags: ["FastAPI", "Qwen Vision", "Whisper", "Pydantic v2", "React"],
          demo: "https://ai-auditor-ocr-voice.vercel.app/",
          github: "https://github.com/ahmedgeeter/ai-auditor-ocr-voice",
          image: "/project-meridian-audit.png"
        },
        {
          id: "guardrails",
          title: "LLM Safety Guardrail API",
          subtitle: "خدمة لفحص مدخلات النماذج اللغوية",
          desc: "تفحص الطلب قبل وصوله للنموذج: قواعد تكشف عبارات حقن الأوامر الشائعة بالإنجليزية والعربية، وإخفاء الإيميلات وأرقام الهواتف والبطاقات ومفاتيح API.",
          tags: ["FastAPI", "Pydantic v2", "Pytest", "Docker"],
          demo: null,
          github: "https://github.com/ahmedgeeter/LLM-Safety-Guardrail-API",
          image: "/project-rag.png",
          isApi: true
        }
      ]
    },
    experience: {
      sectionTitle: "الخبرات",
      headline: "مشاريع مستقلة وأدوار تعاقدية.",
      jobs: [
        {
          role: "مهندس برمجيات ذكاء اصطناعي وباك إند",
          company: "مشاريع مستقلة · عن بُعد",
          period: "يناير 2024 — حتى الآن",
          bullets: [
            "تطوير واجهات FastAPI غير متزامنة وخطوط RAG، ونقل المعالجات البطيئة إلى طوابير Celery و Redis.",
            "إضافة تبديل بين Groq و Gemini و OpenAI حتى لا يتوقف التطبيق عند تعطل أحد المزودين.",
            "هندسة واجهات تجارية وربط خطافات الدفع مع تحديثات قيود ذرية في PostgreSQL، وحزم الخدمات عبر Docker و GitHub Actions."
          ],
          skills: ["Python", "FastAPI", "LangGraph", "Redis", "Celery", "Docker", "PostgreSQL", "CI/CD"]
        },
        {
          role: "مهندس تكامل ذكاء اصطناعي",
          company: "سبرينغر كابيتال · تعاقد عن بُعد",
          period: "مايو 2025 — سبتمبر 2025",
          bullets: [
            "تطوير نصوص أتمتة بلغة بايثون وتكاملات برمجية مدعومة بالنماذج اللغوية لتدفقات العمليات التشغيلية، وتحويل البيانات، وخطوط الاستيعاب.",
            "التعاون ضمن فريق هندسي عن بعد لتوحيد مخططات الـ APIs وتحسين موثوقية تكامل واستيعاب البيانات."
          ],
          skills: ["Python", "Automation", "LLM APIs", "Data Ingestion", "FastAPI"]
        },
        {
          role: "أخصائي محاذاة الذكاء الاصطناعي وأمان الأكواد",
          company: "أطلس كابتشر · تعاقد عن بُعد",
          period: "ديسمبر 2024 — فبراير 2025",
          bullets: [
            "تدقيق وتصحيح أكواد بايثون وتايب سكريبت المولدة من النماذج اللغوية الرائدة لإنشاء مجموعات بيانات محاذاة عالية الدقة لـ RLHF.",
            "تقييم اختبارات حقن الأوامر العدائية، ومحاولات كسر الحماية، ومتجهات الهلوسة لفرض أمان وصحة استجابات النماذج.",
            "تطبيق فحوصات تدقيق صارمة للمخططات عبر نماذج Pydantic للتحقق من المخرجات الهيكلية."
          ],
          skills: ["RLHF", "Model Evals", "Prompt Security", "Python", "Pydantic", "TypeScript"]
        }
      ]
    },
    skills: {
      sectionTitle: "المهارات التقنية",
      headline: "التقنيات الأساسية التي أعمل بها.",
      groups: [
        {
          title: "الذكاء الاصطناعي والوكلاء",
          skills: [
            "LangGraph (مخططات حلقية)",
            "خطوط RAG",
            "بوابات استدعاء الأدوات",
            "LiteLLM وإدارة التبديل",
            "التبديل بين المزودين",
            "واجهات Groq و Gemini",
            "Whisper ونماذج الرؤية"
          ]
        },
        {
          title: "الأنظمة الخلفية والتزامن",
          skills: [
            "Python (AsyncIO)",
            "FastAPI Microservices",
            "WebSockets",
            "طوابير مهام Celery",
            "Redis (Pub/Sub وتخزين مؤقت)",
            "Pydantic v2 للتدقيق الصارم",
            "SQLAlchemy وترحيلات Alembic"
          ]
        },
        {
          title: "السحابة والتشغيل (DevOps)",
          skills: [
            "Docker و Docker Compose",
            "ملفات نشر Kubernetes",
            "أتمتة CI/CD بـ GitHub Actions",
            "أنظمة Linux وسكربتات Bash",
            "اختبارات Pytest المؤتمتة",
            "Cloudflare Pages و DNS"
          ]
        },
        {
          title: "قواعد البيانات والواجهات",
          skills: [
            "PostgreSQL",
            "بحث المتجهات (FAISS/PGVector)",
            "TypeScript",
            "React 18 و Next.js",
            "Tailwind CSS"
          ]
        }
      ]
    },
    education: {
      sectionTitle: "التعليم والشهادات",
      headline: "الأساس الأكاديمي والتدريب المتقدم.",
      degree: {
        title: "بكالوريوس في علوم الحاسب",
        institution: "جامعة المنصورة، مصر",
        period: "2019 — 2023",
        desc: "المساقات الأساسية: هياكل البيانات والخوارزميات، الأنظمة الموزعة، نظم التشغيل، قواعد البيانات، والذكاء الاصطناعي."
      },
      certs: [
        {
          title: "ماستركلاس هندسة الذكاء الاصطناعي",
          issuer: "د. محمود عيد",
          year: "2026",
          desc: "معمارية الوكلاء المتقدمة، ومخططات LangGraph الحتمية، وإدارة الذاكرة، وهندسة النماذج اللغوية في الإنتاج."
        },
        {
          title: "شهادة تطوير الواجهات الخلفية",
          issuer: "جامعة المنصورة",
          year: "2022",
          desc: "تصميم قواعد البيانات، وتطوير واجهات برمجة التطبيقات، والمصادقة، والأنظمة المتزامنة."
        },
        {
          title: "أخلاقيات عصر الذكاء الاصطناعي التوليدي",
          issuer: "IBM",
          year: "2024",
          desc: "محاذاة النماذج اللغوية، بوابات الأمان، وتجنب الانحيازات في التطبيقات الواقعية."
        }
      ]
    },
    contact: {
      sectionTitle: "التواصل",
      headline: "يسعدني دائماً التواصل.",
      desc: "متاح لفرص العمل كمهندس ذكاء اصطناعي أو باك إند بايثون (دوام كامل أو تعاقد، عن بُعد أو إمكانية الانتقال). يمكنك التواصل معي مباشرة.",
      btnEmail: "مراسلتي عبر البريد",
      btnWhatsApp: "واتساب",
      btnLinkedIn: "لينكد إن",
      btnGitHub: "جيت هاب",
      btnResume: "تحميل السيرة الذاتية (PDF)",
      copyEmail: "نسخ البريد",
      footer: "© {year} أحمد جيتر. مبني بـ React و Vite."
    }
  }
};
