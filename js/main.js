// ========================
// PROJECT DATA - COMPLETE WITH ZANLUX + FBBMS + LIVINKEY + MEDITRACK + FOUR BROTHERS
// ========================
const projectsData = [
    // ============================================================
    // LEVEL 1: COMPLETED & DEPLOYED PROJECTS (LIVE)
    // ============================================================
    {
        title: "ZanLux Scents - Luxury Perfume Store",
        description: "A luxury perfume and fragrance storefront for ZanLux Scents in Dodoma, Tanzania (\"The Essence Of Elegance\"). Customers browse the catalogue with no signup and place orders with just a name and phone number. Products, prices, photos, stock and page content are managed live from FBBMS, and every order reaches the shop admins instantly so they can contact the customer and complete the sale. Includes WhatsApp ordering and order tracking.",
        technologies: "HTML5, CSS3, JavaScript, Bootstrap 5, REST API, Node.js, MySQL, Cloudinary",
        category: "fullstack",
        image: "images/zanlux.png",
        link: "https://zanlux.online",
        status: "live",
        featured: true
    },
    {
        title: "FBBMS - Four Brothers Business Management System",
        description: "A multi-business management platform that runs several shops from one place (currently ZanLux Scents and Four Brothers Sports Center). Role-based access for Developer, Super Admin and Sub Admin, with email sign-in codes. Includes point of sale, sales history, stock ledger, expenses, website orders, reports with charts and CSV/print export, audit trail and team permissions. Built to be fraud-resistant: sales can only be voided (never edited or deleted), receipts are sequential, and stock is deducted in the same database transaction as the sale.",
        technologies: "HTML, CSS, JavaScript, Bootstrap 5, Chart.js, Node.js, Express.js, MySQL, JWT, Server-Sent Events, Cloudinary, Zoho SMTP",
        category: "fullstack",
        image: "images/fbbms-v2.png",
        link: "https://management.fourbrothers.online",
        status: "live",
        featured: true
    },
    {
        title: "Livinkey - PG Management Platform",
        description: "A comprehensive PG management platform with admin console, public website, backend API, and mobile applications. Features include tenant/guest management, billing, payments, maintenance requests, document management, feedback system, and real-time notifications.",
        technologies: "HTML, CSS, JavaScript, Node.js, Express.js, MySQL, Flutter, Firebase Cloud Messaging",
        category: "fullstack",
        image: "images/livinkey.png",
        link: "https://livinkey.com",
        status: "live"
    },
    {
        title: "Livinkey App",
        description: "A cross-platform mobile application for PG tenants and guests built with Flutter. Features include real-time push notifications (FCM), bill viewing and payment proof submission, maintenance request management, document uploads, and feedback system. Provides a seamless experience for managing stay-related activities on the go.",
        technologies: "Flutter, Dart, Firebase Cloud Messaging, Provider, Dio, Shared Preferences",
        category: "mobile",
        image: "images/livinkey_app.jpg",
        link: "https://drive.google.com/file/d/1YyoBdhQfP614eVjayC3VYXHSl2c5YRxa/view?usp=drive_link",
        status: "live"
    },
    {
        title: "Hat-Trick Scents",
        description: "A modern, responsive e-commerce website for luxury perfumes and cosmetics. Features include product catalog, interactive shopping cart, WhatsApp ordering, dark/light theme, and smart chatbot assistant.",
        technologies: "HTML5, CSS3, JavaScript, Bootstrap 5",
        category: "fullstack",
        image: "images/HatTrick.jpeg",
        link: "https://hattrickscents.online",
        status: "live"
    },
    {
        title: "GameNest",
        description: "A responsive web playground where fun meets design with interactive games.",
        technologies: "HTML, CSS, JavaScript, Bootstrap",
        category: "frontend",
        image: "images/GameNest.png",
        link: "https://mohammedshehe.github.io/GameNest",
        status: "live"
    },
    {
        title: "Portfolio Website",
        description: "A responsive portfolio website with project showcase, skills section, and contact form.",
        technologies: "HTML, CSS, JavaScript, Bootstrap",
        category: "frontend",
        image: "images/portfolio.png",
        link: "https://molittle.fourbrothers.online",
        status: "live"
    },
    {
        title: "Four Brothers – Family Story",
        description: "An elegant, scroll-driven family storytelling website for the Four Brothers of Fuoni Kisimani, Zanzibar. Features pinned scrollytelling chapters, GSAP animations, progress rail navigation, and a warm, timeless design that celebrates unity and legacy.",
        technologies: "HTML5, CSS3, JavaScript, GSAP, ScrollTrigger, Bootstrap Icons",
        category: "frontend",
        image: "images/fourbrothers.png",   // add this image later
        link: "https://fourbrothers.online", // or the exact URL you use
        status: "live"
    },
    {
        title: "SalahStreaks",
        description: "An Islamic gamification mobile app for tracking daily ibadat (worship) with streaks, points, and rewards. Features include Salah tracking with individual prayer logging, Quran verses, Islamic events calendar, reminder system, analytics graphs, and history view.",
        technologies: "Flutter, Dart, Shared Preferences, Provider, fl_chart, table_calendar, image_picker",
        category: "mobile",
        image: "images/salah.jpeg",
        link: "https://drive.google.com/file/d/1y6Pw36_Ha5ZcpXb3TaMowMw_S53lEiKM/view?usp=drive_link",
        status: "live"
    },

    // ============================================================
    // LEVEL 2: COMPLETED BUT NOT DEPLOYED (GitHub / Local)
    // ============================================================
    {
        title: "MediTrack – Medicine & Caregiver Platform",
        description: "A full-stack medicine reminder and caregiver management system. Flutter mobile app with real-time dose tracking, family/caregiver roles, AI chatbot, reports, notifications, and a robust Node.js + Express + MySQL backend. Includes OTP auth, preference system, dose logs, and privacy-focused features.",
        technologies: "Flutter, Dart, Provider, Node.js, Express.js, MySQL, JWT, FCM, AI Chat",
        category: "mobile",
        image: "images/meditrack.png",      // add this image later
        link: "https://github.com/mohammedshehe", // replace with real repo when ready
        status: "completed"
    },
    {
        title: "Digital Health Tracker",
        description: "A cross-platform mobile health application developed during a 4-month internship. Features include JWT authentication, health metrics logging, FCM notifications, and Google Fit API integration.",
        technologies: "Flutter, Dart, Node.js, Express, MySQL",
        category: "mobile",
        image: "images/dht.jpg",
        link: "https://github.com/mohammedshehe/dht",
        status: "completed"
    },
    {
        title: "Football Club System",
        description: "A football club management system with player stats, match schedules, and performance analytics.",
        technologies: "HTML, CSS, JavaScript, Node.js, MySQL",
        category: "fullstack",
        image: "images/italykids.png",
        link: "https://github.com/mohammedshehe/ItalyKids-Backend",
        status: "completed"
    },
    {
        title: "VitalSign Pro",
        description: "A comprehensive healthcare management system with multi-role access, patient tracking, QR code integration, and real-time analytics.",
        technologies: "Python, Tkinter, SQLite, Matplotlib",
        category: "fullstack",
        image: "images/VitalSign.png",
        link: "https://github.com/MohammedShehe/HospitalManagementSystem-Python",
        status: "completed"
    },
    {
        title: "ABC Medicos - Pharmacy",
        description: "A comprehensive pharmacy management solution with dual-role access, prescription processing, and real-time inventory management.",
        technologies: "PHP, MySQL, JavaScript, Bootstrap",
        category: "fullstack",
        image: "images/PMS.png",
        link: "https://github.com/MohammedShehe/ABCMEDICOS.git",
        status: "completed"
    },
    {
        title: "MiniMarket E-Commerce",
        description: "A full-featured e-commerce platform with user authentication, product catalog, shopping cart, OTP verification, and order management.",
        technologies: "PHP, MySQL, JavaScript, Bootstrap",
        category: "fullstack",
        image: "images/LawgateMiniMarket.png",
        link: "https://github.com/MohammedShehe/minimarket.git",
        status: "completed"
    },
    {
        title: "Dynamic Form Generator",
        description: "A dynamic form generator that allows users to create and customize forms with various input types and validations.",
        technologies: "PHP, HTML, CSS, JavaScript",
        category: "backend",
        image: "images/form_generator.png",
        link: "https://github.com/mohammedshehe/form_generator",
        status: "completed"
    }
];

// ========================
// RENDER PROJECTS
// ========================
function renderProjects(category = 'all') {
    console.log('🔄 Rendering projects with category:', category);
    
    const projectsGrid = document.getElementById('projectsGrid');
    
    if (!projectsGrid) {
        console.error('❌ Projects grid not found!');
        return;
    }
    
    let filtered = category === 'all' 
        ? projectsData 
        : projectsData.filter(p => p.category === category);
    
    // Sort: Live projects first, then completed projects
    filtered.sort((a, b) => {
        const order = { live: 0, completed: 1 };
        const statusA = a.status || 'completed';
        const statusB = b.status || 'completed';
        return (order[statusA] || 1) - (order[statusB] || 1);
    });
    
    if (filtered.length === 0) {
        projectsGrid.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 40px;">No projects found in this category.</p>';
        return;
    }
    
    // Add status badge to live projects
    let html = '';
    for (let i = 0; i < filtered.length; i++) {
        const project = filtered[i];
        const imagePath = project.image || 'images/placeholder.png';
        const isLive = project.status === 'live';
        
        html += `
            <div class="project-card">
                <div class="project-card-image" style="background-image: url('${imagePath}'); background-size: cover; background-position: center; background-color: #6c2bd9;">
                    <img src="${imagePath}" alt="${project.title}" loading="eager" 
                         onerror="this.style.display='none'; this.parentElement.style.backgroundImage='linear-gradient(135deg, #6c2bd9, #4a1a9e)'">
                    ${isLive ? '<span style="position:absolute;top:12px;right:12px;z-index:5;background:#00ff88;color:#000;padding:4px 12px;border-radius:20px;font-size:0.7rem;font-weight:700;">🔴 LIVE</span>' : ''}
                    ${project.featured ? '<span style="position:absolute;top:12px;left:12px;z-index:5;background:linear-gradient(135deg,#6c2bd9,#00d4ff);color:#fff;padding:4px 12px;border-radius:20px;font-size:0.7rem;font-weight:700;">✨ NEW</span>' : ''}
                </div>
                <div class="project-card-body">
                    <h3>${project.title}</h3>
                    <p>${project.description}</p>
                    <div class="project-tags">
                        ${project.technologies.split(',').map(tech => 
                            `<span class="project-tag">${tech.trim()}</span>`
                        ).join('')}
                    </div>
                    <a href="${project.link}" target="_blank" rel="noopener" class="btn-primary" style="padding: 10px 25px; font-size: 0.85rem;">
                        <span>${isLive ? 'Visit Site' : 'View Project'}</span>
                        <i class="fas fa-arrow-right"></i>
                    </a>
                </div>
            </div>
        `;
    }
    
    projectsGrid.innerHTML = html;
    console.log('✅ Projects rendered successfully! Total:', filtered.length);
}

// ========================
// FILTER BUTTONS
// ========================
function initFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            renderProjects(this.dataset.filter);
        });
    });
}

// ========================
// PDF PREVIEW
// ========================
function initPdfPreview() {
    const previewBtns = document.querySelectorAll('.preview-pdf');
    const pdfModal = document.getElementById('pdfModal');
    const pdfPreviewFrame = document.getElementById('pdfPreviewFrame');
    const pdfModalTitle = document.getElementById('pdfModalTitle');
    const closePdfModal = document.getElementById('closePdfModal');
    
    previewBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const pdfPath = this.dataset.pdf;
            const title = this.dataset.title;
            
            if (pdfModalTitle) pdfModalTitle.textContent = title;
            if (pdfPreviewFrame) pdfPreviewFrame.src = pdfPath;
            if (pdfModal) {
                pdfModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    });
    
    function closePdf() {
        if (pdfModal) {
            pdfModal.classList.remove('active');
            if (pdfPreviewFrame) pdfPreviewFrame.src = '';
            document.body.style.overflow = '';
        }
    }
    
    if (closePdfModal) closePdfModal.addEventListener('click', closePdf);
    if (pdfModal) {
        pdfModal.addEventListener('click', (e) => {
            if (e.target === pdfModal) closePdf();
        });
    }
    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closePdf();
    });
}

// ========================
// CHATBOT - FULL DATA WITH LIVINKEY + MEDITRACK + FOUR BROTHERS
// ========================
const botResponses = {
    about: "Mohammed Aminu Shehe is a passionate full-stack web and mobile developer born on 12th June 2005. He completed his Diploma in CSE with CGPA 8.6 (86%) and is now pursuing B.Tech in CSE at Lovely Professional University, Punjab. He is the developer behind FBBMS and the ZanLux Scents website, worked as a Full-Stack Developer at Livinkey in Phagwara, completed a 4-month internship at NyotaTech Hub in Zanzibar (Jan 2026 - May 2026) and a 2-months training at eGovernment Agency, Zanzibar.",
    
    skills: "MO has expertise in: HTML/CSS (95%), JavaScript (90%), Dart (85%), Python (85%), PHP (85%), Flutter (85%), React (85%), Node.js (80%), Firebase (80%), Bootstrap (95%), Git/GitHub (90%), UI/UX Design (85%), RESTful APIs (85%), and Problem Solving (90%).",
    
    projects: "MO has developed 16+ projects including: \n🔹 ZanLux Scents - Luxury perfume store in Dodoma, Tanzania with live catalogue and instant orders, powered by FBBMS. (LIVE: zanlux.online) \n🔹 FBBMS - Four Brothers Business Management System: multi-business platform with POS, stock, orders, reports and role-based access. (LIVE: management.fourbrothers.online) \n🔹 Livinkey - A comprehensive PG management platform with admin console, public website, backend API, and mobile apps. (LIVE: livinkey.com & admin.livinkey.com) \n🔹 Livinkey App - Cross-platform Flutter mobile app for tenants and guests with FCM push notifications. (LIVE) \n🔹 Four Brothers – Elegant family storytelling website with GSAP scrollytelling for the Four Brothers of Fuoni Kisimani, Zanzibar. (LIVE) \n🔹 MediTrack – Full-stack medicine reminder & caregiver platform (Flutter + Node.js + MySQL) with AI chat, dose tracking, family roles and reports. \n🔹 Hat-Trick Scents - E-commerce website for luxury perfumes. (LIVE) \n🔹 GameNest - Gaming platform. (LIVE) \n🔹 Portfolio Website - Personal portfolio. (LIVE) \n🔹 SalahStreaks - Islamic gamification mobile app. \n🔹 Digital Health Tracker - Mobile health monitoring app. \n🔹 Football Club System - Team management platform. \n🔹 VitalSign Pro - Healthcare management system. \n🔹 ABC Medicos Pharmacy - Pharmacy management. \n🔹 MiniMarket E-Commerce - Grocery store platform. \n🔹 Dynamic Form Generator - Form builder tool.",
    
    zanlux: "ZanLux Scents is a luxury perfume and fragrance store in Dodoma, Tanzania, with the motto \"The Essence Of Elegance\". MO built its public website (HTML, CSS, JavaScript and Bootstrap 5). Visitors browse without signing up and order with just their name and phone number. Products, prices, photos, stock and page content come live from FBBMS, and each order reaches the shop admins instantly so they can contact the customer and update the status. Live at zanlux.online.",

    fbbms: "FBBMS (Four Brothers Business Management System) is a multi-business platform MO built with Node.js, Express and MySQL. \n🔹 Roles: Developer, Super Admin (per business) and Sub Admin (shopkeepers with custom permissions). \n🔹 Point of sale, stock ledger, expenses, website orders, and reports with charts and CSV/print export. \n🔹 Anti-fraud design: sales can only be voided, receipts are sequential, and stock is deducted in the same transaction as the sale. \n🔹 Live updates with Server-Sent Events, product photos on Cloudinary, and email sign-in codes. \nIt currently runs ZanLux Scents and Four Brothers Sports Center. Live at management.fourbrothers.online.",

    livinkey: "Livinkey is a comprehensive PG management platform that I developed. It includes: \n🔹 Public Website (livinkey.com) - PG search, feedback, chatbot, and booking. \n🔹 Admin Console (admin.livinkey.com) - Full management of tenants, guests, bills, payments, PGs, maintenance, documents, and feedbacks. \n🔹 Backend API - RESTful API with Node.js, Express, MySQL, JWT authentication, OTP verification, and role-based access control. \n🔹 Mobile Apps - Flutter apps for tenants and guests with push notifications (FCM), bill management, maintenance requests, document uploads, and feedback. (LIVE)",
    
    meditrack: "MediTrack is a full-stack medicine reminder and caregiver platform I built. \n🔹 Flutter mobile app with beautiful UI, dark/light mode, real-time dose tracking, streaks, and notifications. \n🔹 Caregiver & family member roles so relatives can monitor patients. \n🔹 AI chatbot for medicine questions and support. \n🔹 Node.js + Express + MySQL backend with JWT auth, OTP, reports, preference system, and dose logs. \n🔹 Privacy-focused features including terms & privacy pages.",
    
    fourbrothers: "Four Brothers is an elegant family storytelling website I created for my family in Fuoni Kisimani, Zanzibar. It features pinned scrollytelling chapters for each family member (Father, Mother and the four brothers), GSAP + ScrollTrigger animations, a progress rail, and a warm, timeless design that celebrates unity and legacy since 2003.",
    
    experience: "MO's experience includes: \n1. Developer of FBBMS & ZanLux (2026 - Present) - Built the multi-business management platform and the ZanLux Scents storefront in Dodoma, Tanzania. \n2. Full-Stack Developer at Livinkey (Aug 2026 - Sept 2026) - Built a comprehensive PG management platform with admin console, public website, backend API, and mobile apps. Implemented JWT authentication with OTP and RBAC. \n3. Mobile Development Intern at NyotaTech Hub (Jan-May 2026) - Built Flutter apps including SalahStreaks with Firebase integration and state management using Provider. \n4. Full-Stack Web Training at eGovernment Agency (Jul-Aug 2025) - Built responsive UIs and RESTful APIs using Node.js and Express.",    
    
    education: "MO's Education: \n🎓 B.Tech in Computer Science Engineering - Lovely Professional University (2026-Present) - Currently in Second Year \n🎓 Diploma in Computer Science Engineering - Lovely Professional University (2023-2026) - Completed with CGPA 8.6 (86%) \n🎓 Higher Secondary Education - Science Stream (2020-2023) - Zanzibar, Tanzania",
    
    certificates: "MO holds 7 certificates: \n1. My Curriculum Vitae \n2. Summer Training Certificate (eGAZ) \n3. JavaScript Advanced Concepts \n4. Cyber Security - Hackafest \n5. Kali Linux & Windows Hacking \n6. eGAZ Industrial Training \n7. NyotaTech Hub Internship.",
    
    contact: "You can reach MO via: \n📧 Email: developer@fourbrothers.online \n📱 Phone: +255 677 532 140 \n📍 Location: Fuoni, Zanzibar \n💬 WhatsApp: +255 677 532 140 \nAlso connect on GitHub, LinkedIn, Instagram, and Twitter.",
    
    future: "MO plans to complete his B.Tech in CSE (2029), then pursue a Master's degree or industry roles. His goal is to become a tech lead and eventually start his own tech company focusing on innovative health-tech and fintech solutions. He's currently working on expanding SalahStreaks and MediTrack.",
    
    hobbies: "MO is a football enthusiast who enjoys playing and watching football. He also loves reading tech blogs, exploring new technologies, and contributing to open-source projects. In his free time, he works on Islamic apps to benefit the Ummah.",
    
    achievements: "MO's achievements include: \n✅ Completing Diploma in CSE with CGPA 8.6 (86%) \n✅ Working as Full-Stack Developer at Livinkey \n✅ Completing 2 prestigious internships \n✅ Developing 16+ production-ready projects \n✅ Winning Hackafest cybersecurity quiz \n✅ Getting certified in 7 technologies \n✅ Building FBBMS - a multi-business management platform now running live shops \n✅ Building the ZanLux Scents online store \n✅ Building Livinkey - a full-scale PG management platform \n✅ Building MediTrack - medicine & caregiver platform \n✅ Building Four Brothers family storytelling website \n✅ Building SalahStreaks with 50+ daily active users \n✅ Successfully deploying multiple live projects \n✅ Currently pursuing B.Tech in CSE"
};

const keywordMapping = {
    zanlux: ["zanlux", "zan lux", "zanlux.online", "perfume store", "fragrance store"],
    fbbms: ["fbbms", "business management", "management system", "management.fourbrothers", "four brothers business", "sports center", "sports centre"],
    livinkey: ["livinkey", "pg management", "admin.livinkey", "property management", "tenant management", "livinkey app"],
    meditrack: ["meditrack", "medicine", "reminder", "caregiver", "dose", "medication", "health tracker"],
    about: ["about", "background", "who", "information", "tell me", "introduce", "bio", "profile"],
    skills: ["skill", "technology", "tech", "expertise", "proficient", "know", "languages", "frameworks"],
    projects: ["project", "work", "portfolio", "built", "developed", "creation", "app", "application", "salahstreaks", "hat-trick", "e-commerce", "livinkey", "meditrack", "four brothers", "fourbrothers", "zanlux", "fbbms"],
    fourbrothers: ["four brothers", "fourbrothers", "family", "zanzibar", "fuoni", "kisimani", "storytelling", "scrollytelling"],
    experience: ["experience", "intern", "internship", "work", "job", "career", "professional"],
    education: ["education", "study", "student", "school", "college", "university", "lpu", "degree", "cgpa"],
    certificates: ["certificate", "certification", "credential", "achievement", "award", "recognition"],
    contact: ["contact", "reach", "email", "phone", "whatsapp", "call", "message", "connect"],
    future: ["future", "plan", "goal", "aspiration", "career", "dream", "aim", "objective"],
    hobbies: ["hobby", "interest", "football", "soccer", "sport", "fun", "play", "enjoy"],
    achievements: ["achievement", "accomplish", "success", "win", "award", "honor", "recognition"]
};

function findBestResponse(message) {
    const lower = message.toLowerCase().trim();
    
    // Check for greetings
    if (lower.match(/^(hi|hello|hey|greetings|good morning|good evening|what's up|yo)/i)) {
        return "Hello! 👋 Great to see you! I'm MO Assistant. How can I help you learn more about Mohammed Aminu Shehe? Feel free to ask about his background, skills, projects, experience, or anything else!";
    }
    
    for (const [category, keywords] of Object.entries(keywordMapping)) {
        if (keywords.some(k => lower.includes(k))) {
            return botResponses[category];
        }
    }
    
    return "That's a great question! 🤔 I specialize in answering questions about Mohammed Aminu Shehe. You can ask about his background, skills, projects, experience, education, certificates, contact info, future plans, hobbies, or achievements. What would you like to know?";
}

function addMessage(message, isUser = false) {
    const chatbotBody = document.getElementById('chatbotBody');
    if (!chatbotBody) return;
    
    const div = document.createElement('div');
    div.className = `chat-message ${isUser ? 'user' : 'bot'}`;
    div.innerHTML = `<div class="message-bubble">${message}</div>`;
    chatbotBody.appendChild(div);
    chatbotBody.scrollTop = chatbotBody.scrollHeight;
}

function handleSend() {
    const chatInput = document.getElementById('chatInput');
    if (!chatInput) return;
    const message = chatInput.value.trim();
    if (!message) return;
    
    addMessage(message, true);
    chatInput.value = '';
    
    setTimeout(() => {
        const response = findBestResponse(message);
        addMessage(response, false);
    }, 300 + Math.random() * 400);
}

function initChatbot() {
    const chatbotBall = document.getElementById('chatbotBall');
    const chatbotPanel = document.getElementById('chatbotPanel');
    const closeChat = document.getElementById('closeChat');
    const sendBtn = document.getElementById('sendBtn');
    const chatInput = document.getElementById('chatInput');

    if (chatbotBall) {
        chatbotBall.addEventListener('click', () => {
            if (chatbotPanel) chatbotPanel.classList.toggle('active');
        });
    }

    if (closeChat) {
        closeChat.addEventListener('click', () => {
            if (chatbotPanel) chatbotPanel.classList.remove('active');
        });
    }

    if (sendBtn) {
        sendBtn.addEventListener('click', handleSend);
    }

    if (chatInput) {
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') handleSend();
        });
    }
}

// ========================
// BACK TO TOP
// ========================
function initBackToTop() {
    const backToTop = document.getElementById('backToTop');
    if (!backToTop) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('active');
        } else {
            backToTop.classList.remove('active');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========================
// NAVIGATION
// ========================
function initNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            if (navMenu) navMenu.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navToggle) navToggle.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });
}

// ========================
// THEME TOGGLE
// ========================
function initThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    const savedTheme = localStorage.getItem('theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const currentTheme = savedTheme || (systemDark ? 'dark' : 'light');
    
    document.body.dataset.theme = currentTheme;
    const icon = themeToggle.querySelector('i');
    if (icon) {
        icon.className = currentTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }

    themeToggle.addEventListener('click', () => {
        const newTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
        document.body.dataset.theme = newTheme;
        const icon = themeToggle.querySelector('i');
        if (icon) {
            icon.className = newTheme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        }
        localStorage.setItem('theme', newTheme);
    });
}

// ========================
// CUSTOM CURSOR
// ========================
function initCustomCursor() {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    if (!cursorDot || !cursorOutline) return;

    let mouseX = 0, mouseY = 0;
    let outlineX = 0, outlineY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
        cursorOutline.style.left = mouseX + 'px';
        cursorOutline.style.top = mouseY + 'px';
    });

    function animateCursor() {
        outlineX += (mouseX - outlineX) * 0.1;
        outlineY += (mouseY - outlineY) * 0.1;
        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll('a, button, .project-card, .certificate-card, .filter-btn, .social-icon').forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorDot.classList.add('hover');
            cursorOutline.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursorDot.classList.remove('hover');
            cursorOutline.classList.remove('hover');
        });
    });
}

// ========================
// STAT COUNTER
// ========================
function animateCounters() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        const target = parseInt(stat.dataset.count);
        if (isNaN(target)) return;
        let current = 0;
        const increment = Math.ceil(target / 50);
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            stat.textContent = current + '+';
        }, 40);
    });
}

function initCounterObserver() {
    const heroElement = document.querySelector('.hero');
    if (!heroElement) return;
    
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                heroObserver.disconnect();
            }
        });
    }, { threshold: 0.3 });
    heroObserver.observe(heroElement);
}

// ========================
// SMOOTH SCROLL
// ========================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                const offset = 80;
                const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
}

// ========================
// MAIL (FormSubmit free service) - shared sender
// ========================
const MAIL_TO = 'developer@fourbrothers.online';
const MAIL_ENDPOINT = 'https://formsubmit.co/ajax/' + MAIL_TO;

// Returns { ok: boolean, reason: 'sent' | 'activation' | 'rejected' | 'network', message?: string }
async function sendMail(form, subject) {
    const formData = new FormData(form);
    formData.append('_subject', subject);
    formData.append('_template', 'table');
    formData.append('_captcha', 'false');
    // reply straight to the visitor from your inbox
    const visitor = formData.get('email');
    if (visitor) formData.append('_replyto', visitor);

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 20000);

    try {
        const response = await fetch(MAIL_ENDPOINT, {
            method: 'POST',
            body: formData,
            headers: { 'Accept': 'application/json' },
            signal: controller.signal
        });

        let data = null;
        try { data = await response.json(); } catch (_) { /* non-JSON reply */ }

        // FormSubmit answers with success: "true" / "false" (string) and a message.
        const flag = data && data.success;
        const success = flag === true || flag === 'true';
        const msg = (data && data.message) ? String(data.message) : '';

        if (response.ok && success) return { ok: true, reason: 'sent' };
        if (/activat/i.test(msg)) return { ok: false, reason: 'activation', message: msg };
        return { ok: false, reason: 'rejected', message: msg };
    } catch (err) {
        console.error('Mail error:', err);
        return { ok: false, reason: 'network' };
    } finally {
        clearTimeout(timer);
    }
}

function mailFailureText(result) {
    const fallback = 'You can also email me directly at ' + MAIL_TO + '.';
    if (result.reason === 'activation') {
        return 'The mail service is being activated right now. Please try again in a few minutes, or email me directly at ' + MAIL_TO + '.';
    }
    if (result.reason === 'network') {
        return 'Network error. Please check your connection and try again. ' + fallback;
    }
    return 'Your message could not be sent. Please try again. ' + fallback;
}

// ========================
// CONTACT FORM - AJAX VERSION
// ========================
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const submitBtn = document.getElementById('submitBtn');
        const originalText = submitBtn.innerHTML;

        submitBtn.innerHTML = '<span>Sending...</span><i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;

        const result = await sendMail(form, 'New Contact Form Submission from Portfolio');

        if (result.ok) {
            window.location.href = 'thank-you.html';
        } else {
            alert(mailFailureText(result));
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
}

// ========================
// NEWSLETTER FORM - AJAX VERSION
// ========================
function initNewsletter() {
    const form = document.getElementById('newsletterForm');
    if (!form) return;

    form.addEventListener('submit', async function(e) {
        e.preventDefault();

        const btn = document.getElementById('newsletterBtn');
        const originalIcon = btn.innerHTML;

        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
        btn.style.pointerEvents = 'none';
        btn.style.opacity = '0.7';

        const result = await sendMail(form, 'New Newsletter Subscription');

        if (result.ok) {
            window.location.href = 'thank-you.html';
        } else {
            alert(mailFailureText(result));
            btn.innerHTML = originalIcon;
            btn.style.pointerEvents = 'auto';
            btn.style.opacity = '1';
        }
    });
}

// ========================
// INITIALIZE ALL
// ========================
function initializeApp() {
    console.log('🚀 Initializing app...');
    renderProjects();
    initFilters();
    initPdfPreview();
    initChatbot();
    initBackToTop();
    initNavigation();
    initThemeToggle();
    initCustomCursor();
    initCounterObserver();
    initSmoothScroll();
    initContactForm();
    initNewsletter();
    console.log('✅ App initialized successfully!');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

window.addEventListener('load', () => {
    console.log('📱 Window loaded');
    renderProjects();
});

console.log('✅ main.js loaded successfully!');
console.log('📊 Total projects:', projectsData.length);

// ========================
// SEO & ANALYTICS
// ========================
function validateSchema() {
    console.log('🔍 Schema markup loaded successfully');
    console.log('📊 Person Schema: Name - Mohammed Aminu Shehe');
    console.log('📊 Organization Schema: Portfolio');
    console.log('📊 Website Schema: Active');
    console.log('📊 Breadcrumb Schema: Active');
}

function logSitemapInfo() {
    console.log('📄 Sitemap URL: https://molittle.fourbrothers.online/sitemap.xml');
    console.log('🤖 robots.txt: https://molittle.fourbrothers.online/robots.txt');
}

function logKeywords() {
    const keywords = [
        'Mohammed Aminu Shehe',
        'MO11',
        'MO Dev',
        'Full-Stack Developer',
        'Mobile Developer',
        'Flutter Developer',
        'React Developer',
        'Node.js Developer',
        'LPU CSE Student',
        'Zanzibar Developer',
        'Tanzania Developer',
        'ZanLux Scents',
        'FBBMS'
    ];
    console.log('🔑 Primary Keywords:', keywords.join(', '));
}

function validatePageMetadata() {
    const title = document.title;
    const desc = document.querySelector('meta[name="description"]');
    const keywords = document.querySelector('meta[name="keywords"]');
    
    console.log('📋 Page Title:', title);
    console.log('📋 Meta Description:', desc ? desc.content : 'Missing!');
    console.log('📋 Meta Keywords:', keywords ? keywords.content : 'Missing!');
}

document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 SEO Configuration Loaded');
    validateSchema();
    validatePageMetadata();
    logKeywords();
    logSitemapInfo();
    console.log('✅ SEO setup complete!');
});