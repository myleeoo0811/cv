// 多语言翻译数据
const translations = {
    zh: {
        // 页面元信息
        pageTitle: "Qianyu Li | 个人简历",
        langLabel: "中文",
        
        // 导航菜单
        navLogo: "Qianyu Li",
        navHome: "首页",
        navAbout: "关于我",
        navSkills: "技能",
        navExperience: "经验",
        navProjects: "项目",
        navEducation: "教育",
        navContact: "联系",
        
        // 主页区域
        heroGreeting: "你好！我是",
        heroName: "Qianyu Li",
        heroFocus: "我专注于 ",
        
        // 关于我区域
        aboutQuestion: "我是谁？",
        aboutTitle: "关于我",
        aboutText: "我是一名正在斯德哥尔摩大学攻读信息系统管理硕士学位的研究生（2024-2026），拥有北京林业大学工商管理学士学位背景。我专注于数据分析和商业智能领域，精通Python编程、数据库设计、流程建模和数据可视化技术。通过多个实习项目积累了丰富的实践经验，包括LinkedIn职位数据爬取分析、银行流程建模、数据仓库设计以及HR数据分析等。我热衷于将技术与商业相结合，致力于通过数据驱动的方法为企业创造价值。",
        downloadBtn: "下载中文简历",
        downloadEnBtn: "下载英文简历",
        downloadSvBtn: "下载瑞典语简历",
        
        // 技能区域
        skillsTitle: "我的技能",
        programmingTitle: "编程语言",
        dataAnalysisTitle: "数据分析",
        businessTitle: "业务技能",
        toolsTitle: "工具和语言",
        dbDesign: "数据库设计",
        businessIntelligence: "商业智能",
        bpmnModeling: "BPMN建模",
        dataAnalysis: "数据分析",
        englishSkill: "英语(CET-6)",
        ieltsSkill: "雅思6.5",
        swedishSkill: "瑞典语",
        
        // 实习经验
        experienceTitle: "实习经验",
        exp1Position: "HR实习生",
        exp1Company: "北京达佳互联网信息科技有限公司（商业化） | 2023.07 - 2023.10",
        exp1Description: "参与招聘漏斗分析，处理数千份简历并计算转化率，用于优化招聘策略；支持人才 Mapping 项目，收集并分析竞对公司的人才数据。",
        exp2Position: "HR实习生",
        exp2Company: "美团（出海事业部 Keeta） | 2024.06 - 2024.08",
        exp2Description: "参与出海部门人才盘点，协助维护候选人库和跨境招聘数据，为后续国际化招聘提供参考。",
        exp3Position: "客户经理",
        exp3Company: "中国工商银行支行 | 2022.06 - 2022.08",
        exp3Description: "协助企业商户进行 POS 机的安装与业务培训，并完成系统信息登记与反馈报告。",
        
        // 项目经历
        projectsTitle: "项目经历",
        proj1Title: "LinkedIn 职位数据爬取与分析系统",
        proj1Description: "使用Python、Selenium、Pandas、Matplotlib、Seaborn等技术栈开发。实现防反爬策略，采集500条职位数据，输出6张可视化图表，包括地域分布、公司招聘数量、技能词频等。",
        proj2Title: "银行开户流程建模与流程挖掘",
        proj2Description: "基于BPMN、Petri网构建开户流程模型，应用流程再设计技术优化流程，使用ProM进行流程挖掘与一致性校验。",
        proj3Title: "数据仓库与商业智能设计",
        proj3Description: "为大学课程管理系统设计数据仓库，构建Bus Matrix与事实/维度表，使用SQL实现ETL流程，基于Power BI设计可视化报表。",
        githubLink: "GitHub",
        viewDetails: "查看详情",
        projectReport: "项目报告",
        
        // 教育背景
        educationTitle: "教育经历",
        masterUniversity: "斯德哥尔摩大学 (QS: 118)",
        masterProgram: "信息系统管理 硕士 | 2024.09 - 2026.06 | 瑞典",
        masterCourses: "相关课程：计算机网络、Python、数据仓库（关系型数据库）、NoSQL、数据库、大数据管理、IT需求工程、商业智能建模等",
        bachelorUniversity: "北京林业大学 (211)",
        bachelorProgram: "工商管理 本科 | 2020.09 - 2024.06 | 中国",
        bachelorCourses: "主要课程：高等数学（微积分）、线性代数、概率论、数理统计、运筹学、宏观经济学、微观经济学、管理学等",
        
        // 联系方式
        contactTitle: "联系我",
        phoneLabel: "电话：",
        emailLabel: "邮箱：",
        locationLabel: "地点：",
        location: "北京",
        jobIntentionLabel: "求职意向：",
        jobIntention: "数据分析、商业分析",
        nameLabel: "姓名：",
        emailLabelForm: "邮箱：",
        messageLabel: "消息：",
        sendButton: "发送",
        namePlaceholder: "请输入您的姓名",
        emailPlaceholder: "请输入您的邮箱",
        messagePlaceholder: "请输入您的消息",
        
        // 新的专业导向标语
        heroSlogan: "将数据转化为洞察，让技术服务于商业",
        heroSubtitle: "信息系统管理 · 数据分析 · 流程优化",
        
        // Typed.js 字符串
        typedStrings: ["数据分析", "商业分析", "Python编程", "数据可视化", "机器学习"]
    },
    
    en: {
        // Page meta information
        pageTitle: "Qianyu Li | Resume",
        langLabel: "EN",
        
        // Navigation menu
        navLogo: "Qianyu Li",
        navHome: "Home",
        navAbout: "About",
        navSkills: "Skills",
        navExperience: "Experience",
        navProjects: "Projects",
        navEducation: "Education",
        navContact: "Contact",
        
        // Hero section
        heroGreeting: "Hello! I'm",
        heroName: "Qianyu Li",
        heroFocus: "I focus on ",
        
        // About section
        aboutQuestion: "Who am I?",
        aboutTitle: "About Me",
        aboutText: "I am a Master's student pursuing Information Systems Management at Stockholm University (2024-2026), with a Bachelor's degree in Business Administration from Beijing Forestry University. I specialize in data analysis and business intelligence, proficient in Python programming, database design, process modeling, and data visualization technologies. Through multiple internship projects, I have accumulated rich practical experience including LinkedIn job data scraping and analysis, bank process modeling, data warehouse design, and HR data analysis. I am passionate about combining technology with business and dedicated to creating value for enterprises through data-driven approaches.",
        downloadBtn: "Download Chinese Resume",
        downloadEnBtn: "Download English Resume",
        downloadSvBtn: "Download Swedish Resume",
        
        // Skills section
        skillsTitle: "My Skills",
        programmingTitle: "Programming Languages",
        dataAnalysisTitle: "Data Analysis",
        businessTitle: "Business Skills",
        toolsTitle: "Tools & Languages",
        dbDesign: "Database Design",
        businessIntelligence: "Business Intelligence",
        bpmnModeling: "BPMN Modeling",
        dataAnalysis: "Data Analysis",
        englishSkill: "English (CET-6)",
        ieltsSkill: "IELTS 6.5",
        swedishSkill: "Swedish",
        
        // Experience section
        experienceTitle: "Internship Experience",
        exp1Position: "HR Intern",
        exp1Company: "Beijing Dajia Internet Technology Co., Ltd. (Commercial) | Jul 2023 - Oct 2023",
        exp1Description: "Participated in recruitment funnel analysis, processed thousands of resumes and calculated conversion rates for optimizing recruitment strategies; Supported talent mapping projects, collecting and analyzing competitor talent data.",
        exp2Position: "HR Intern",
        exp2Company: "Meituan (Overseas Division Keeta) | Jun 2024 - Aug 2024",
        exp2Description: "Participated in overseas division talent inventory, assisted in maintaining candidate database and cross-border recruitment data, providing reference for subsequent international recruitment.",
        exp3Position: "Customer Manager",
        exp3Company: "Industrial and Commercial Bank of China Branch | Jun 2022 - Aug 2022",
        exp3Description: "Assisted enterprise merchants in POS machine installation and business training, completed system information registration and feedback reports.",
        
        // Projects section
        projectsTitle: "Project Experience",
        proj1Title: "LinkedIn Job Data Scraping and Analysis System",
        proj1Description: "Developed using Python, Selenium, Pandas, Matplotlib, Seaborn. Implemented anti-crawling strategies, collected 500 job data entries, generated 6 visualization charts including geographic distribution, company hiring volumes, skill frequencies.",
        proj2Title: "Bank Account Opening Process Modeling and Mining",
        proj2Description: "Built account opening process models based on BPMN and Petri nets, applied process redesign techniques for optimization, used ProM for process mining and conformance checking.",
        proj3Title: "Data Warehouse and Business Intelligence Design",
        proj3Description: "Designed data warehouse for university course management system, built Bus Matrix and fact/dimension tables, implemented ETL processes with SQL, created visualization reports with Power BI.",
        githubLink: "GitHub",
        viewDetails: "View Details",
        projectReport: "Project Report",
        
        // Education section
        educationTitle: "Educational Background",
        masterUniversity: "Stockholm University (QS: 118)",
        masterProgram: "Master in Information Systems Management | Sep 2024 - Jun 2026 | Sweden",
        masterCourses: "Relevant Courses: Computer Networks, Python, Data Warehouse (Relational Database), NoSQL, Database, Big Data Management, IT Requirements Engineering, Business Intelligence Modeling, etc.",
        bachelorUniversity: "Beijing Forestry University (211)",
        bachelorProgram: "Bachelor in Business Administration | Sep 2020 - Jun 2024 | China",
        bachelorCourses: "Major Courses: Advanced Mathematics (Calculus), Linear Algebra, Probability Theory, Mathematical Statistics, Operations Research, Macroeconomics, Microeconomics, Management, etc.",
        
        // Contact section
        contactTitle: "Contact Me",
        phoneLabel: "Phone:",
        emailLabel: "Email:",
        locationLabel: "Location:",
        location: "Beijing",
        jobIntentionLabel: "Job Intention:",
        jobIntention: "Data Analysis, Business Analysis",
        nameLabel: "Name:",
        emailLabelForm: "Email:",
        messageLabel: "Message:",
        sendButton: "Send",
        namePlaceholder: "Please enter your name",
        emailPlaceholder: "Please enter your email",
        messagePlaceholder: "Please enter your message",
        
        // 新的专业导向标语
        heroSlogan: "Transforming Data into Insights, Technology Serving Business",
        heroSubtitle: "Information Systems Management · Data Analysis · Process Optimization",
        
        // Typed.js strings
        typedStrings: ["Data Analysis", "Business Analysis", "Python Programming", "Data Visualization", "Machine Learning"]
    },
    
    sv: {
        // Sidmetainformation
        pageTitle: "Qianyu Li | CV",
        langLabel: "SV",
        
        // Navigeringsmeny
        navLogo: "Qianyu Li",
        navHome: "Hem",
        navAbout: "Om Mig",
        navSkills: "Kompetenser",
        navExperience: "Erfarenhet",
        navProjects: "Projekt",
        navEducation: "Utbildning",
        navContact: "Kontakt",
        
        // Hjältesektionen
        heroGreeting: "Hej! Jag är",
        heroName: "Qianyu Li",
        heroFocus: "Jag fokuserar på ",
        
        // Om mig-sektionen
        aboutQuestion: "Vem är jag?",
        aboutTitle: "Om Mig",
        aboutText: "Jag är en masterstudent som studerar Informationssystemhantering vid Stockholms universitet (2024-2026), med en kandidatexamen i Företagsekonomi från Beijing Forestry University. Jag specialiserar mig på dataanalys och business intelligence, skicklig inom Python-programmering, databasdesign, processmodellering och datavisualiseringstekniker. Genom flera praktikprojekt har jag samlat rik praktisk erfarenhet inklusive LinkedIn jobbdataskrapning och analys, bankprocessmodellering, datalagerdesign och HR-dataanalys. Jag brinner för att kombinera teknik med affärer och är dedikerad till att skapa värde för företag genom datadrivna metoder.",
        downloadBtn: "Ladda ner kinesisk CV",
        downloadEnBtn: "Ladda ner engelsk CV",
        downloadSvBtn: "Ladda ner svenskt CV",
        
        // Kompetenssektionen
        skillsTitle: "Mina Kompetenser",
        programmingTitle: "Programmeringsspråk",
        dataAnalysisTitle: "Dataanalys",
        businessTitle: "Affärskompetenser",
        toolsTitle: "Verktyg & Språk",
        dbDesign: "Databasdesign",
        businessIntelligence: "Business Intelligence",
        bpmnModeling: "BPMN-modellering",
        dataAnalysis: "Dataanalys",
        englishSkill: "Engelska (CET-6)",
        ieltsSkill: "IELTS 6.5",
        swedishSkill: "Svenska",
        
        // Erfarenhetssektionen
        experienceTitle: "Praktikupplevelse",
        exp1Position: "HR-praktikant",
        exp1Company: "Beijing Dajia Internet Technology Co., Ltd. (Kommersiell) | Jul 2023 - Okt 2023",
        exp1Description: "Deltog i rekryteringstrattanalys, bearbetade tusentals CV:n och beräknade konverteringsgrader för att optimera rekryteringsstrategier; Stödde talangkartläggningsprojekt, samlade in och analyserade konkurrenters talangdata.",
        exp2Position: "HR-praktikant",
        exp2Company: "Meituan (Utlandsdivisionen Keeta) | Jun 2024 - Aug 2024",
        exp2Description: "Deltog i utlandsdivisionens talanginventering, assisterade med att underhålla kandidatdatabas och gränsöverskridande rekryteringsdata, gav referenser för efterföljande internationell rekrytering.",
        exp3Position: "Kundchef",
        exp3Company: "Industrial and Commercial Bank of China Filial | Jun 2022 - Aug 2022",
        exp3Description: "Assisterade företagshandlare med installation av POS-maskiner och affärsutbildning, slutförde systeminformationsregistrering och återkopplingsrapporter.",
        
        // Projektsektionen
        projectsTitle: "Projektupplevelse",
        proj1Title: "LinkedIn Jobbdata Skrapning och Analyssystem",
        proj1Description: "Utvecklad med Python, Selenium, Pandas, Matplotlib, Seaborn. Implementerade anti-crawling-strategier, samlade 500 jobbdataposter, genererade 6 visualiseringsdiagram inklusive geografisk distribution, företagsrekryteringsvolymer, färdighetsfrekvenser.",
        proj2Title: "Bankkonto Öppningsprocess Modellering och Gruvdrift",
        proj2Description: "Byggde kontoöppningsprocessmodeller baserade på BPMN och Petri-nät, tillämpade processomdesigntekniker för optimering, använde ProM för processgruvdrift och överensstämmelsekontroll.",
        proj3Title: "Datalager och Business Intelligence Design",
        proj3Description: "Designade datalager för universitets kurshanteringssystem, byggde Bus Matrix och fakta/dimensionstabeller, implementerade ETL-processer med SQL, skapade visualiseringsrapporter med Power BI.",
        githubLink: "GitHub",
        viewDetails: "Visa Detaljer",
        projectReport: "Projektrapport",
        
        // Utbildningssektionen
        educationTitle: "Utbildningsbakgrund",
        masterUniversity: "Stockholms universitet (QS: 118)",
        masterProgram: "Magister i Informationssystemhantering | Sep 2024 - Jun 2026 | Sverige",
        masterCourses: "Relevanta kurser: Datornätverk, Python, Datalager (Relationsdatabas), NoSQL, Databas, Big Data Management, IT-kravteknik, Business Intelligence-modellering, etc.",
        bachelorUniversity: "Beijing Forestry University (211)",
        bachelorProgram: "Kandidat i Företagsekonomi | Sep 2020 - Jun 2024 | Kina",
        bachelorCourses: "Huvudkurser: Avancerad matematik (Kalkyl), Linjär algebra, Sannolikhetsteori, Matematisk statistik, Operationsanalys, Makroekonomi, Mikroekonomi, Management, etc.",
        
        // Kontaktsektionen
        contactTitle: "Kontakta Mig",
        phoneLabel: "Telefon:",
        emailLabel: "E-post:",
        locationLabel: "Plats:",
        location: "Beijing",
        jobIntentionLabel: "Jobbavsikt:",
        jobIntention: "Dataanalys, Affärsanalys",
        nameLabel: "Namn:",
        emailLabelForm: "E-post:",
        messageLabel: "Meddelande:",
        sendButton: "Skicka",
        namePlaceholder: "Vänligen ange ditt namn",
        emailPlaceholder: "Vänligen ange din e-post",
        messagePlaceholder: "Vänligen ange ditt meddelande",
        
        // 新的专业导向标语
        heroSlogan: "Förvandla data till insikter, teknologi tjänar företag",
        heroSubtitle: "Informationssystemhantering · Dataanalys · Processoptimering",
        
        // Typed.js strängar
        typedStrings: ["Dataanalys", "Affärsanalys", "Python Programmering", "Datavisualisering", "Maskininlärning"]
    }
};

// 全局变量
let currentLanguage = 'zh';
let typedInstance = null;

// 语言切换功能
function initLanguageSwitcher() {
    console.log('Initializing language switcher...');
    
    const langSwitcherButton = document.getElementById('lang-switcher-button');
    const langDropdown = document.getElementById('lang-dropdown');
    const langOptions = document.querySelectorAll('.lang-option');
    
    console.log('Found elements:', {
        button: !!langSwitcherButton,
        dropdown: !!langDropdown,
        options: langOptions.length
    });
    
    // 确保所有元素都存在
    if (!langSwitcherButton || !langDropdown || langOptions.length === 0) {
        console.error('Language switcher elements not found', {
            button: langSwitcherButton,
            dropdown: langDropdown,
            optionsCount: langOptions.length
        });
        return;
    }
    
    // 检查是否已经初始化
    if (langSwitcherButton.hasAttribute('data-initialized')) {
        console.log('Language switcher already initialized');
        return;
    }
    
    // 标记为已初始化
    langSwitcherButton.setAttribute('data-initialized', 'true');
    
    // 初始化语言
    const savedLanguage = localStorage.getItem('preferredLanguage');
    const browserLanguage = navigator.language.slice(0, 2);
    
    if (savedLanguage && translations[savedLanguage]) {
        setLanguage(savedLanguage);
    } else if (translations[browserLanguage]) {
        setLanguage(browserLanguage);
    } else {
        setLanguage('zh'); // 默认中文
    }
    
    // 语言切换按钮点击事件 - 使用更可靠的方式
    function handleButtonClick(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('Language switcher button clicked');
        
        const isExpanded = langDropdown.classList.contains('show');
        console.log('Current expanded state:', isExpanded);
        
        if (isExpanded) {
            langDropdown.classList.remove('show');
            langSwitcherButton.setAttribute('aria-expanded', 'false');
            console.log('Dropdown closed');
        } else {
            langDropdown.classList.add('show');
            langSwitcherButton.setAttribute('aria-expanded', 'true');
            console.log('Dropdown opened');
        }
    }
    
    // 清除任何现有的事件监听器
    langSwitcherButton.removeEventListener('click', handleButtonClick);
    langSwitcherButton.addEventListener('click', handleButtonClick, { passive: false });
    
    // 语言选项点击事件
    langOptions.forEach((option, index) => {
        function handleOptionClick(e) {
            e.preventDefault();
            e.stopPropagation();
            const selectedLang = option.getAttribute('data-lang');
            console.log('Language option clicked:', selectedLang);
            setLanguage(selectedLang);
        }
        
        // 清除任何现有的事件监听器
        option.removeEventListener('click', handleOptionClick);
        option.addEventListener('click', handleOptionClick, { passive: false });
        
        console.log(`Added click listener to option ${index + 1}: ${option.getAttribute('data-lang')}`);
    });
    
    // 点击其他地方关闭下拉菜单
    function handleDocumentClick(e) {
        if (!langSwitcherButton.contains(e.target) && !langDropdown.contains(e.target)) {
            langDropdown.classList.remove('show');
            langSwitcherButton.setAttribute('aria-expanded', 'false');
        }
    }
    
    document.addEventListener('click', handleDocumentClick);
    
    console.log('Language switcher initialization completed successfully');
}

// 设置语言
function setLanguage(lang) {
    if (!translations[lang]) return;
    
    currentLanguage = lang;
    
    // 更新 HTML lang 属性
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang === 'sv' ? 'sv-SE' : 'en-US';
    
    // 更新页面标题
    document.title = translations[lang].pageTitle;
    
    // 更新所有带有 data-translate-key 的元素
    document.querySelectorAll('[data-translate-key]').forEach(element => {
        const key = element.getAttribute('data-translate-key');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // 更新表单占位符
    document.querySelectorAll('[data-placeholder-key]').forEach(element => {
        const key = element.getAttribute('data-placeholder-key');
        if (translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });
    
    // 更新语言切换器显示
    const currentLangText = document.getElementById('current-lang-text');
    if (currentLangText) {
        currentLangText.textContent = translations[lang].langLabel;
    }
    
    // 更新语言选项状态
    document.querySelectorAll('.lang-option').forEach(option => {
        option.classList.remove('active');
        if (option.getAttribute('data-lang') === lang) {
            option.classList.add('active');
        }
    });
    
    // 重新初始化 Typed.js
    reinitializeTyped(lang);
    
    // 保存语言偏好
    localStorage.setItem('preferredLanguage', lang);
    
    // 关闭下拉菜单
    const langDropdown = document.getElementById('lang-dropdown');
    const langSwitcherButton = document.getElementById('lang-switcher-button');
    if (langDropdown && langSwitcherButton) {
        langDropdown.classList.remove('show');
        langSwitcherButton.setAttribute('aria-expanded', 'false');
    }
}

// 重新初始化 Typed.js
function reinitializeTyped(lang) {
    if (typedInstance) {
        typedInstance.destroy();
    }
    
    // 确保元素存在
    const autoTypeElement = document.querySelector('.auto-type');
    if (!autoTypeElement) {
        console.error('Auto-type element not found!');
        return;
    }
    
    if (typeof Typed !== 'undefined' && translations[lang] && translations[lang].typedStrings) {
        try {
            typedInstance = new Typed('.auto-type', {
                strings: translations[lang].typedStrings,
                typeSpeed: 80,
                backSpeed: 60,
                backDelay: 2000,
                startDelay: 500,
                loop: true,
                showCursor: true,
                cursorChar: '|'
            });
        } catch (error) {
            console.error('Failed to initialize Typed.js:', error);
        }
    }
}

// 简历下载功能
function downloadResume(language = 'zh') {
    const downloadMessages = {
        zh: {
            preparing: '正在准备下载简历...',
            success: '正在下载中文简历...',
            error: '下载失败，请稍后重试或联系我获取简历',
            contact: '请通过邮箱 myleeoo0811@163.com 联系我获取最新简历'
        },
        en: {
            preparing: 'Preparing resume download...',
            success: 'Downloading English resume...',
            error: 'Download failed, please try again or contact me for resume',
            contact: 'Please contact me at myleeoo0811@163.com for the latest resume',
            comingSoon: 'English resume coming soon! Please download Chinese version for now.'
        },
        sv: {
            preparing: 'Förbereder CV-nedladdning...',
            success: 'Laddar ner svenskt CV...',
            error: 'Nedladdning misslyckades, försök igen eller kontakta mig för CV',
            contact: 'Vänligen kontakta mig på myleeoo0811@163.com för det senaste CV:t',
            comingSoon: 'Svenskt CV kommer snart! Ladda ner kinesisk version för tillfället.'
        }
    };
    
    const messages = downloadMessages[currentLanguage] || downloadMessages.zh;
    
    if (language === 'en' || language === 'sv') {
        alert(messages.comingSoon || 'Coming soon!');
        return;
    }
    
    // 中文简历下载
    try {
        const link = document.createElement('a');
        link.href = '/data/李芊玉个人简历25.08.19版本（保留了hr实习部分）.docx';
        link.download = '李芊玉-个人简历.docx';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        // 显示成功提示
        showMessage(messages.success, 'success');
    } catch (error) {
        console.error('Resume download failed:', error);
        showMessage(messages.error, 'error');
    }
}

// 显示消息提示
function showMessage(message, type = 'info') {
    // 创建消息元素
    const messageDiv = document.createElement('div');
    messageDiv.className = `download-message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#d4edda' : type === 'error' ? '#f8d7da' : '#d1ecf1'};
        color: ${type === 'success' ? '#155724' : type === 'error' ? '#721c24' : '#0c5460'};
        border: 1px solid ${type === 'success' ? '#c3e6cb' : type === 'error' ? '#f5c6cb' : '#bee5eb'};
        padding: 15px 20px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        z-index: 10000;
        max-width: 300px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        animation: slideIn 0.3s ease-out;
    `;
    
    // 添加动画样式
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        @keyframes slideOut {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(messageDiv);
    
    // 3秒后自动消失
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease-in';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 300);
    }, 3000);
}

// 修复打字机动画重新播放的问题
function reinitializeTyped(lang) {
    // 销毁现有实例
    if (typedInstance) {
        try {
            typedInstance.destroy();
            typedInstance = null;
        } catch (error) {
            console.error('Error destroying Typed instance:', error);
        }
    }
    
    // 清空自动打字元素
    const autoTypeElement = document.querySelector('.auto-type');
    if (autoTypeElement) {
        autoTypeElement.textContent = '';
    }
    
    // 等待DOM更新后重新初始化
    setTimeout(() => {
        if (typeof Typed !== 'undefined' && translations[lang] && translations[lang].typedStrings) {
            try {
                typedInstance = new Typed('.auto-type', {
                    strings: translations[lang].typedStrings,
                    typeSpeed: 80,
                    backSpeed: 60,
                    backDelay: 2000,
                    startDelay: 500,
                    loop: true,
                    showCursor: true,
                    cursorChar: '|',
                    onDestroy: function() {
                        const element = this.el;
                        if (element) {
                            element.innerHTML = '';
                        }
                    }
                });
                console.log('Typed.js reinitialized successfully for language:', lang);
            } catch (error) {
                console.error('Failed to initialize Typed.js:', error);
            }
        } else {
            console.error('Typed.js or translation strings not available');
        }
    }, 100);
}

// 获取更多简历下载按钮
function initResumeDownloadButtons() {
    // 为所有下载按钮添加事件监听器
    document.addEventListener('click', function(e) {
        if (e.target.matches('[onclick*="downloadResume"]') || 
            e.target.closest('[onclick*="downloadResume"]')) {
            e.preventDefault();
            downloadResume('zh'); // 默认下载中文简历
        }
        
        // 英文简历按钮
        if (e.target.matches('#download-resume-en') || e.target.closest('#download-resume-en')) {
            e.preventDefault();
            downloadResume('en');
        }
        
        // 瑞典语简历按钮  
        if (e.target.matches('#download-resume-sv') || e.target.closest('#download-resume-sv')) {
            e.preventDefault();
            downloadResume('sv');
        }
    });
}1@163.com 或 LinkedIn 联系获取最新简历。'
        },
        en: {
            preparing: 'Preparing resume download...',
            contact: 'Please contact via email myleeoo0811@163.com or LinkedIn for the latest resume.'
        },
        sv: {
            preparing: 'Förbereder CV-nedladdning...',
            contact: 'Vänligen kontakta via e-post myleeoo0811@163.com eller LinkedIn för senaste CV.'
        }
    };
    
    const messages = downloadMessages[currentLanguage] || downloadMessages.zh;
    
    // 显示准备下载的消息
    alert(messages.preparing);
    
    // 模拟下载或提供联系信息
    setTimeout(() => {
        alert(messages.contact);
        // 打开LinkedIn页面
        window.open('https://www.linkedin.com/in/qianyu-li-ba835b346/', '_blank');
    }, 1000);
}

// 主初始化函数
function initializeWebsite() {
    console.log('Starting website initialization');
    
    // 初始化语言切换器
    initLanguageSwitcher();
    
    // 初始化简历下载按钮
    initResumeDownloadButtons();
    
    // 初始化导航栏效果
    initNavbarEffects();
    
    // 初始化平滑滚动
    initSmoothScroll();
    
    // 初始化联系表单
    initContactForm();
    
    // 初始化移动端菜单
    initMobileMenu();
    
    // 初始化动画效果
    initAnimations();
    
    // 初始化其他高级功能
    initLazyLoading();
    initScrollToTop();
    initSkillBars();
    
    console.log('Website initialization completed');
}

// 多种初始化方式
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeWebsite);
} else {
    // DOM 已经加载完成
    initializeWebsite();
}

// 保险初始化
window.addEventListener('load', function() {
    console.log('Window loaded, checking language switcher');
    
    // 再次检查语言切换器是否正常工作
    const langButton = document.getElementById('lang-switcher-button');
    if (langButton && !langButton.hasAttribute('data-initialized')) {
        console.log('Re-initializing language switcher');
        initLanguageSwitcher();
    }
});

// 导航栏效果
function initNavbarEffects() {
    const navbar = document.getElementById('navbar');
    
    // 滚动效果
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('header-scrolled');
        } else {
            navbar.classList.remove('header-scrolled');
        }
    });
    
    // 导航高亮效果
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.menu a[href^="#"]');
    
    window.addEventListener('scroll', function() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });
}

// 平滑滚动
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const navbarHeight = document.getElementById('navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // 关闭移动端菜单
                const mobileMenu = document.getElementById('menu');
                if (mobileMenu && mobileMenu.classList.contains('active')) {
                    mobileMenu.classList.remove('active');
                    const mobileMenuToggle = document.getElementById('mobile-menu');
                    if (mobileMenuToggle) {
                        mobileMenuToggle.classList.remove('open');
                        const bars = mobileMenuToggle.querySelectorAll('.bar');
                        bars[0].style.transform = 'none';
                        bars[1].style.opacity = '1';
                        bars[2].style.transform = 'none';
                    }
                }
            }
        });
    });
}

// 联系表单
function initContactForm() {
    const contactForm = document.getElementById('contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 获取表单数据
            const formData = new FormData(contactForm);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // 获取当前语言的验证消息
            const validationMessages = {
                zh: {
                    allFields: '请填写所有必填字段！',
                    validEmail: '请输入有效的邮箱地址！',
                    success: '感谢您的消息！我会尽快回复您。',
                    sending: '发送中...'
                },
                en: {
                    allFields: 'Please fill in all required fields!',
                    validEmail: 'Please enter a valid email address!',
                    success: 'Thank you for your message! I will reply as soon as possible.',
                    sending: 'Sending...'
                },
                sv: {
                    allFields: 'Vänligen fyll i alla obligatoriska fält!',
                    validEmail: 'Vänligen ange en giltig e-postadress!',
                    success: 'Tack för ditt meddelande! Jag kommer att svara så snart som möjligt.',
                    sending: 'Skickar...'
                }
            };
            
            const messages = validationMessages[currentLanguage] || validationMessages.zh;
            
            // 简单验证
            if (!name || !email || !message) {
                showMessage(messages.allFields, 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showMessage(messages.validEmail, 'error');
                return;
            }
            
            // 模拟发送
            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalText = submitButton.textContent;
            
            submitButton.textContent = messages.sending;
            submitButton.disabled = true;
            
            setTimeout(() => {
                showMessage(messages.success, 'success');
                contactForm.reset();
                submitButton.textContent = originalText;
                submitButton.disabled = false;
            }, 2000);
        });
    }
}

// 邮箱验证
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// 显示消息
function showMessage(message, type) {
    // 删除旧消息
    const existingMessage = document.querySelector('.form-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    // 创建新消息
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;
    
    const contactForm = document.getElementById('contact-form');
    contactForm.appendChild(messageDiv);
    
    // 3秒后自动消失
    setTimeout(() => {
        if (messageDiv && messageDiv.parentNode) {
            messageDiv.remove();
        }
    }, 3000);
}

// 移动端菜单
function initMobileMenu() {
    const mobileMenuToggle = document.getElementById('mobile-menu');
    const menu = document.getElementById('menu');
    
    if (mobileMenuToggle && menu) {
        mobileMenuToggle.addEventListener('click', function() {
            menu.classList.toggle('active');
            
            // 切换汉堡包菜单图标
            const bars = mobileMenuToggle.querySelectorAll('.bar');
            mobileMenuToggle.classList.toggle('open');
            
            if (mobileMenuToggle.classList.contains('open')) {
                bars[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                bars[1].style.opacity = '0';
                bars[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            }
        });
        
        // 点击菜单项时关闭菜单
        const menuLinks = menu.querySelectorAll('a');
        menuLinks.forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
                mobileMenuToggle.classList.remove('open');
                
                const bars = mobileMenuToggle.querySelectorAll('.bar');
                bars[0].style.transform = 'none';
                bars[1].style.opacity = '1';
                bars[2].style.transform = 'none';
            });
        });
    }
}

// 动画效果
function initAnimations() {
    // 创建 Intersection Observer
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fadeInUp');
            }
        });
    }, observerOptions);
    
    // 观察所有需要动画的元素
    const animatedElements = document.querySelectorAll(
        '.about-container, .Skills .container, .timeline-block, .project-card, .contact-container'
    );
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// 图片懒加载
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// 滚动到顶部按钮
function initScrollToTop() {
    // 创建按钮
    const scrollToTopBtn = document.createElement('button');
    scrollToTopBtn.innerHTML = '↑';
    scrollToTopBtn.className = 'scroll-to-top';
    scrollToTopBtn.setAttribute('aria-label', '回到顶部');
    
    document.body.appendChild(scrollToTopBtn);
    
    // 显示/隐藏按钮
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollToTopBtn.style.opacity = '1';
            scrollToTopBtn.style.visibility = 'visible';
        } else {
            scrollToTopBtn.style.opacity = '0';
            scrollToTopBtn.style.visibility = 'hidden';
        }
    });
    
    // 点击事件
    scrollToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 技能进度条动画
function initSkillBars() {
    const skillItems = document.querySelectorAll('.frontSkill, .backSkill, .datasciSkill, .toolsSkill');
    
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.transform = 'translateX(0)';
                entry.target.style.opacity = '1';
            }
        });
    });
    
    skillItems.forEach((item, index) => {
        item.style.transform = 'translateX(-50px)';
        item.style.opacity = '0';
        item.style.transition = `all 0.6s ease ${index * 0.1}s`;
        skillObserver.observe(item);
    });
}

// 性能监控
if ('performance' in window) {
    window.addEventListener('load', function() {
        setTimeout(function() {
            const perfData = performance.getEntriesByType('navigation')[0];
            console.log(`页面加载时间: ${perfData.loadEventEnd - perfData.loadEventStart}ms`);
        }, 0);
    });
}