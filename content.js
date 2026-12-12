// ✏️ 이 파일만 고치면 사이트 내용이 바뀌어요.
// ko = 한국어, en = 영어
const CONTENT = {
  name: { ko: "김용우", en: "Kim Youngwoo" },
  initials: "KY",
  photo: "assets/profile.jpg",
  role: { ko: "백엔드 개발자 · Applied AI", en: "Backend Developer · Applied AI" },
  tagline: {
    ko: "안정적인 백엔드 시스템과 실용적인 AI 애플리케이션을 만듭니다.",
    en: "Building reliable backend systems and intelligent applications.",
  },
  location: { ko: "대한민국", en: "South Korea" },
  email: "rladyddn258@gmail.com", // 비어 있으면 이메일 버튼이 숨겨져요

  stats: [
    { value: "7+", label: { ko: "년 개발 경력", en: "years of experience" } },
    { value: "6", label: { ko: "개 플랫폼 백엔드 설계", en: "platforms architected" } },
    { value: "2", label: { ko: "건 언론 보도", en: "press features" } },
  ],

  about: {
    ko: [
      "7년 차 백엔드 개발자입니다. 지금도 현업에서 ASP.NET Core 기반 API 서버, 실시간 통신, 비동기 메시징 구조를 설계하고 운영하고 있습니다.",
      "에스텍시스템에서는 미화, 출입카드, 순찰, 민간경호 등 6개 플랫폼의 백엔드를 설계했고, 데이터베이스와 서버 인프라 구축, 배포, 운영까지 직접 맡고 있습니다. 그 전에는 코아시스템에서 스마트공장 구축과 설비 데이터 수집 솔루션을 개발했습니다.",
      "백엔드에 더해 딥러닝, 컴퓨터 비전, LLM과 RAG까지 영역을 넓혀, 실서비스에 바로 쓰이는 AI 기능을 직접 만들고 있습니다.",
    ],
    en: [
      "I'm a backend developer with 7 years of experience, and I still design and run ASP.NET Core API servers, real-time communication, and async messaging systems in production today.",
      "At STEC System I've architected the backends of six platforms — cleaning management, mobile access cards, patrol, private security, and more — while also owning databases, server infrastructure, deployment, and operations. Before that, at Coa System, I built smart-factory and equipment data-collection solutions.",
      "On top of backend work, I've expanded into deep learning, computer vision, LLMs, and RAG, building AI features that ship inside real services.",
    ],
  },

  skills: [
    { group: { ko: "백엔드", en: "Backend" }, items: ["C#", ".NET", "ASP.NET Core", "RESTful API", "Blazor"] },
    { group: { ko: "데이터베이스", en: "Database" }, items: ["MySQL", "MariaDB", "Redis"] },
    { group: { ko: "메시징", en: "Messaging" }, items: ["RabbitMQ", "Transactional Outbox"] },
    { group: { ko: "실시간 통신", en: "Real-time" }, items: ["SignalR", "SSE", "FCM", "iOS CallKit"] },
    { group: { ko: "인프라", en: "Infra" }, items: ["Linux", "Ubuntu", "Docker", "Nginx"] },
    { group: { ko: "AI · 딥러닝", en: "AI · Deep Learning" }, items: ["Python", "PyTorch", "NumPy", "ModernBERT", "RT-DETR", "YOLO", "OpenCV", "PaddleOCR"] },
    { group: { ko: "생성형 AI", en: "Generative AI" }, items: ["LLM", "RAG", "Semantic Kernel", "LangChain", "Ollama"] },
    { group: { ko: "자동화", en: "Automation" }, items: ["n8n"] },
    { group: { ko: "데스크톱", en: "Desktop" }, items: ["WPF", "WinForms"] },
    { group: { ko: "스마트 팩토리", en: "Smart Factory" }, items: ["OPC UA", "FANUC", "Equipment Data Gathering"] },
  ],

  projects: [
    {
      title: { ko: "S-Agent", en: "S-Agent" },
      metric: { ko: "웹 · 모바일 · AI 보고서", en: "Web · Mobile · AI reports" },
      desc: {
        ko: "에스텍시스템의 미화 관리 플랫폼입니다. 웹과 모바일 백엔드 아키텍처를 설계했고, RabbitMQ와 Transactional Outbox로 메시지 신뢰성을 확보했습니다. SignalR, SSE, FCM으로 실시간 알림을 만들었고, LLM과 RAG로 민원, 업무 요청, 진행 상황을 정리한 주간·월간 AI 보고서를 자동 발송합니다.",
        en: "STEC System's cleaning management platform. I architected the web and mobile backend, secured message reliability with RabbitMQ and the Transactional Outbox, built real-time alerts with SignalR, SSE, and FCM, and used LLM + RAG to auto-send weekly and monthly AI reports on complaints, requests, and progress.",
      },
      tags: ["ASP.NET Core", "RabbitMQ", "Redis", "SignalR", "SSE", "FCM", "n8n", "LangChain", "Ollama", "Docker"],
      links: [
        { label: { ko: "🌐 서비스", en: "🌐 Live" }, url: "https://www.s-agent.co.kr" },
        { label: { ko: "📰 서울경제 보도", en: "📰 In the news" }, url: "https://n.news.naver.com/article/011/0004648750?sid=101" },
        { label: { ko: "GitHub", en: "GitHub" }, url: "https://github.com/youngwoo95/S-agent-portfolio" },
      ],
    },
    {
      title: { ko: "S-Portal", en: "S-Portal" },
      metric: { ko: "앱스토어 · 플레이스토어 출시", en: "On App Store & Google Play" },
      desc: {
        ko: "출입, 근태, 식수, 방범 통합관리 플랫폼 안의 모바일 출입카드 발급 서버입니다. 출입카드 발급·관리 API, Redis 인증·세션, SMTP 이메일 연동을 개발하고 Docker로 배포, 운영하고 있습니다. 앱 이름은 '에스텍 모바일 패스'입니다.",
        en: "The mobile access-card issuance server inside an integrated access, attendance, meal, and security platform. I built the issuance and management APIs, Redis auth and sessions, and SMTP email, and deploy and run it on Docker. The app is called 'STEC Mobile Pass'.",
      },
      tags: ["ASP.NET Core", "Redis", "SMTP", "MySQL", "Docker"],
      links: [{ label: { ko: "🌐 서비스", en: "🌐 Live" }, url: "https://www.s-portal.co.kr" }],
    },
    {
      title: { ko: "S-Patrol", en: "S-Patrol" },
      metric: { ko: "QR · NFC 순찰 인증", en: "QR & NFC patrol check-in" },
      desc: {
        ko: "스마트 순찰관리 플랫폼입니다. 웹과 모바일 백엔드를 설계했고, QR·NFC 순찰 인증과 이력 관리, 근무자 배치·복귀·승인 프로세스, 순찰 통계 API, FCM과 iOS CallKit 연동을 개발했습니다.",
        en: "A smart patrol management platform. I designed the web and mobile backend and built QR/NFC patrol check-ins and history, guard dispatch, return, and approval flows, patrol statistics APIs, and FCM and iOS CallKit integration.",
      },
      tags: ["ASP.NET Core", "Redis", "FCM", "iOS CallKit", "MySQL", "Docker"],
      links: [{ label: { ko: "🌐 서비스", en: "🌐 Live" }, url: "https://sp.s-tec.co.kr" }],
    },
    {
      title: { ko: "S-Patrol AI", en: "S-Patrol AI" },
      metric: { ko: "Semantic Kernel · RAG 챗봇", en: "Semantic Kernel · RAG chatbot" },
      desc: {
        ko: "S-Patrol에 들어간 AI 챗봇입니다. Microsoft Semantic Kernel로 LLM을 연동하고, RAG 기반 지식 검색과 질의응답을 만들어 순찰관리 플랫폼에 통합했습니다.",
        en: "The AI chatbot inside S-Patrol. I integrated LLMs via Microsoft Semantic Kernel and built RAG-based knowledge search and Q&A into the patrol platform.",
      },
      tags: ["Semantic Kernel", "LLM", "RAG", "ASP.NET Core"],
      links: [],
    },
    {
      title: { ko: "S-Sentinel", en: "S-Sentinel" },
      metric: { ko: "ModernBERT 공격 탐지 · 언론 보도", en: "ModernBERT attack detection · in the news" },
      desc: {
        ko: "웹 서버 접근 로그로 공격을 탐지하는 AI 보안 모니터링 시스템입니다. Nginx 로그를 수집해 정상·공격 요청 데이터셋을 직접 구축하고 라벨링했습니다. ModernBERT를 파인튜닝해 공격을 분류하고, LLM으로 보안 이벤트를 분석해 ASP.NET Core 서비스로 만들었습니다.",
        en: "An AI security monitoring system that detects attacks from web server access logs. I collected Nginx logs, built and labeled a normal/attack dataset, fine-tuned ModernBERT to classify attacks, added LLM-based event analysis, and shipped it as an ASP.NET Core service.",
      },
      tags: ["ModernBERT", "PyTorch", "Python", "LLM", "ASP.NET Core"],
      links: [
        { label: { ko: "📰 서울경제 보도", en: "📰 In the news" }, url: "https://www.sedaily.com/article/20119502" },
        { label: { ko: "GitHub", en: "GitHub" }, url: "https://github.com/youngwoo95/AILogAnalyze" },
        { label: { ko: "🤗 모델", en: "🤗 Model" }, url: "https://huggingface.co/Ywooo/StecSentinel-ModernBERT" },
      ],
    },
    {
      title: { ko: "AI 차량 번호판 인식", en: "AI License Plate Recognition" },
      metric: { ko: "RT-DETR v2 · PaddleOCR · 모델 공개", en: "RT-DETR v2 · PaddleOCR · model released" },
      desc: {
        ko: "RT-DETR v2를 파인튜닝해 번호판을 찾고, 꼭짓점 모델로 번호판 모서리를 잡아 반듯하게 보정한 뒤, 직접 학습시킨 PaddleOCR로 글자를 읽는 파이프라인입니다. 학습한 모델은 Hugging Face에 공개했습니다.",
        en: "A pipeline that detects plates with a fine-tuned RT-DETR v2, locates plate corners with a dedicated model to rectify them, and reads characters with a custom-trained PaddleOCR. The trained models are published on Hugging Face.",
      },
      tags: ["RT-DETR v2", "PaddleOCR", "PyTorch", "Transformers", "OpenCV"],
      links: [
        { label: { ko: "🤗 모델", en: "🤗 Model" }, url: "https://huggingface.co/Ywooo/carplate-ocr" },
        { label: { ko: "GitHub", en: "GitHub" }, url: "https://github.com/youngwoo95/License-Plate-Recognition-Portfolio" },
      ],
    },
    {
      title: { ko: "3D 모델링", en: "3D Modeling" },
      metric: { ko: "평면도 세그멘테이션 · UNet", en: "Floor-plan segmentation · UNet" },
      desc: {
        ko: "평면도 이미지에서 UNet 세그멘테이션 모델로 공간 구조를 추출하는 프로젝트입니다.",
        en: "Extracts spatial structure from floor-plan images with a UNet segmentation model.",
      },
      tags: ["PyTorch", "UNet", "Segmentation"],
      links: [{ label: { ko: "🤗 모델", en: "🤗 Model" }, url: "https://huggingface.co/Ywooo/3Dmodeling" }],
    },
  ],

  experience: [
    {
      period: "2023.05 — {now}",
      title: { ko: "백엔드 개발자 · AI · 인프라", en: "Backend Developer · AI · Infra" },
      org: { ko: "(주) 에스텍시스템", en: "STEC System" },
      desc: {
        ko: "6개 플랫폼의 백엔드 설계와 개발, AI 연동, 서버 인프라 구축과 운영",
        en: "Backend design and development, AI integration, and server infrastructure and operations for six platforms",
      },
      items: [
        {
          period: "26.06 — 26.12",
          ko: "스마트 순찰관리 플랫폼 (S-Patrol): QR·NFC 순찰 인증, Semantic Kernel·RAG 기반 AI 챗봇 통합",
          en: "Smart patrol platform (S-Patrol): QR/NFC check-ins, AI chatbot with Semantic Kernel and RAG",
          link: "https://sp.s-tec.co.kr",
        },
        {
          period: "26.06 — 26.10",
          ko: "경찰청 민간경호 관리 플랫폼: 백엔드 아키텍처, RESTful API, DB 설계, Docker 인프라",
          en: "Private security management platform for the Korean National Police Agency: backend architecture, REST APIs, DB design, Docker infra",
          link: "https://www.sguardview.co.kr",
        },
        {
          period: "25.11 — 26.06",
          ko: "S-Portal 모바일 출입카드 발급 플랫폼: 발급·관리 API, Redis 인증, SMTP 연동",
          en: "S-Portal mobile access-card platform: issuance APIs, Redis auth, SMTP integration",
          link: "https://www.s-portal.co.kr",
        },
        {
          period: "25.06 — 25.11",
          ko: "S-Agent 미화관리 플랫폼: RabbitMQ·Outbox, 실시간 알림, LLM·RAG AI 서비스",
          en: "S-Agent cleaning platform: RabbitMQ + Outbox, real-time alerts, LLM/RAG AI services",
          link: "https://www.s-agent.co.kr",
        },
        {
          period: "25.01 — 25.04",
          ko: "공동주택(아파트) 관리 플랫폼: 백엔드, RESTful API, DB 설계, 서버 운영",
          en: "Apartment complex management platform: backend, REST APIs, DB design, server ops",
        },
        {
          period: "24.06 — 24.12",
          ko: "S-Works 사업장 통합관리 플랫폼: Blazor WebAssembly, SignalR 실시간 통신, MariaDB, 인프라 구축",
          en: "S-Works site management platform: Blazor WebAssembly, SignalR real-time, MariaDB, infrastructure",
          link: "https://sws.s-tec.co.kr",
        },
        {
          period: "23.05 — {now}",
          ko: "고객사 출입·근태·식수·방범 통합관리 시스템 운영과 유지보수 (한솔케미칼, 오르비텍 등), 근태 데이터 전송·로그 변환 프로그램 개발 (C#, WPF)",
          en: "Operating and maintaining integrated access, attendance, meal, and security systems for clients (Hansol Chemical, Orbitech, etc.); built attendance data transfer and log conversion tools (C#, WPF)",
        },
      ],
    },
    {
      period: "2020.01 — 2023.04",
      title: { ko: "스마트 팩토리 개발자", en: "Smart Factory Developer" },
      org: { ko: "(유) 코아시스템", en: "Coa System" },
      desc: {
        ko: "스마트공장 구축·고도화와 설비 데이터 수집 솔루션 개발",
        en: "Smart factory implementation and equipment data-collection solutions",
      },
      items: [
        {
          period: "22.06 — 22.10",
          ko: "OPC UA 패키지 개발: 외주에 의존하던 솔루션을 직접 구축해, 회사가 2022년 K-스마트등대공장 대표공급기업으로 선정되는 데 기여",
          en: "OPC UA package: brought an outsourced solution in-house, helping the company get selected as a 2022 K-Smart Lighthouse Factory lead supplier",
        },
        {
          period: "21.06 — 22.06",
          ko: "램프매니저 패키지 개인 개발: 타워램프 제작사 (주)큐라이트와 MOU 체결, 창원시 혁신데이터센터 구축 솔루션에 포함",
          en: "Lamp Manager package (personal project): MOU with tower-lamp maker Qlight, included in Changwon's Innovation Data Center solution",
        },
        {
          period: "22.10 — 23.01",
          ko: "FANUC 장비 데이터 수집 인터페이스 개발 (창원시 혁신데이터센터 구축 솔루션에 포함)",
          en: "FANUC equipment data-gathering interface (part of Changwon's Innovation Data Center solution)",
        },
        {
          period: "21.08 — 23.01",
          ko: "(주)일성엠텍 스마트공장 고도화 1단계 구현, 고강도 단순 반복 업무 자동화",
          en: "Ilsung M-Tech smart factory upgrade phase 1; automated heavy repetitive tasks",
        },
        {
          period: "23.01 — 23.03",
          ko: "(주)한황산업 장비 데이터 수집 프로그램 개발로 업무 전산화",
          en: "Equipment data-gathering program for Hanhwang Industrial, digitizing their operations",
        },
        {
          period: "20.01 — 20.08",
          ko: "(주)화인 스마트공장 신규 구축 (기초 단계) 구현",
          en: "Hwain smart factory greenfield build (foundation stage)",
        },
      ],
    },
    {
      period: "2025 — {now}",
      title: { ko: "개인 프로젝트", en: "Personal Projects" },
      org: { ko: "백엔드 · AI", en: "Backend · AI" },
      desc: {
        ko: "실서비스 운영과 AI 모델 학습까지 직접 해 보는 프로젝트",
        en: "Hands-on projects from running live services to training AI models",
      },
      items: [
        {
          period: "26.10",
          ko: "AI 웹 서버 보안 모니터링 (S-Sentinel): 데이터셋 구축, ModernBERT 파인튜닝, LLM 이벤트 분석",
          en: "AI web server security monitoring (S-Sentinel): dataset building, ModernBERT fine-tuning, LLM event analysis",
          link: "https://github.com/youngwoo95/AILogAnalyze",
        },
        {
          period: "26.07 — 26.08",
          ko: "사업장 장애처리 이력 조회 챗봇: n8n·LangChain 워크플로, 로컬 LLM, RAG",
          en: "Incident history chatbot: n8n + LangChain workflows, local LLM, RAG",
          link: "https://github.com/youngwoo95/chatbot_-portfolio",
        },
        {
          period: "26.06 — 26.07",
          ko: "Vision AI 차량번호판 인식: RT-DETR v2 검출, 꼭짓점 보정, PaddleOCR 인식, Hugging Face 모델 공개",
          en: "Vision AI license plate recognition: RT-DETR v2 detection, corner rectification, PaddleOCR, model released on Hugging Face",
          link: "https://huggingface.co/Ywooo/carplate-ocr",
        },
        {
          period: "25.01 — 25.04",
          ko: "PC방 관리 플랫폼: 백엔드 설계, RESTful API, 서버 구축·배포·운영 (ASP.NET Core, Nginx)",
          en: "PC café management platform: backend design, REST APIs, server setup, deployment, and ops (ASP.NET Core, Nginx)",
          link: "https://www.cymaip.kr",
        },
      ],
    },
  ],

  links: [
    { label: "GitHub", url: "https://github.com/youngwoo95" },
    { label: "Hugging Face", url: "https://huggingface.co/Ywooo" },
  ],
};
