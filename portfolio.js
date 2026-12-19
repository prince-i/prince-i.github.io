// ABOUT ME DATA
var about = [
	['NAME:', 'Prince'],
	['PROFILE:', 'IT professional with experience in software development, IT operations, and technical support.'],
	['EDUCATION:', '<ul><li>Bachelor of Science in Information Technology: <b style="font-weight: 700;">GRADUATED</b></li><li>Master in Information Technology: <b class="orange-text">ONGOING</b></li></ul>'],
	['INDUSTRY KNOWLEDGE:', '<p>ANALYTICS &bull; ARTIFICIAL INTELLIGENCE &bull; CYBERSECURITY &bull; PROJECT AND IT MANAGEMENT &bull; IT OPERATIONS AND INFRASTRUCTURE</p>'],
	['SKILLS:', '<p>PROGRAMMING &bull; RESEARCH &amp; ANALYSIS &bull; STRATEGIC THINKING &bull; TECHNICAL INNOVATION &bull; PROBLEM-SOLVING</p>']
];


// PORTFOLIO DATA
let portfolio = [
	['Image/systems/ama-ogcs-capstone.png', 'AMA Lipa Online Grade Completion Portal - Capstone Project', 'Web Application / April 2019', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/it_installer.jpg', 'IT System Installer and Web Directory Portal', 'Web Application / July 2020', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/PE.PNG', 'PE Application Launcher', 'Desktop Application / August 2020', 'desktop', ['dotnet', 'msdos']],
	['Image/systems/progresscounter.jpg', 'Production Progress Counter', 'Web Application / November 2020', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/andonsystem.jpg', 'Furukawa Manufacturing-wide Andon System', 'Web Application / October 2020', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/progress_counter_control_panel.jpg', 'Progress Counter Admin Control Panel', 'Web Application / November 2020', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/prf_system.png', 'Personnel Requisition Approval and Management System', 'Web Application / February 2021', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/furukawalima.png', 'FALP - Official Website', 'Web Hosting / February 2021', 'web', ['html5', 'css3', 'javascript', 'ajax']],
	['Image/systems/server-ping.png', 'Server and Network Ping Tool', 'Desktop Application / April 2021', 'desktop', ['dotnet', 'bash', 'sql']],
	['Image/systems/tubemaking_system.png', 'Tubemaking Kanban System', 'Web Application / July 2021', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/pcs_summary_view.png', 'Progress Counter Summary Reporting System', 'Web Application / August 2021', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/hr-aris.png', 'HR Absenteeism Report Information System', 'Web Application / September 2021', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/pcamera.png', 'pCAMERA - Image Classification Camera', 'Android App / November 2021', 'desktop', ['apache cordova', 'openCV', 'mobilenet']],
	['Image/systems/faculty_scheduling_system.png', 'School Faculty Scheduling System', 'Web App(Programmer) / December 2021', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/bookaholic.png', 'Bookaholic Admin - Book Renting Portal', 'Web App (Programmer) / February 2022', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/library_management_sys_qr.jpeg', 'Library Management System w/ QR Code and Penalty Monitoring', 'Web App (Tech Lead)/ June 2022', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/sports_management.png', 'Sports Management System with Prospect Athlete Monitoring and Analytics', 'Web App (Tech Lead)/ Sept 2022', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/cafe-silangan-ms.png', 'Cafe Silangan Portal and Management System with Point of Sale and Ordering', 'Web App (Programmer) / Oct 2022', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/srmaps.png', 'Student Record Management and Profiling System with Document Request Processing', 'Web App (Programmer) / Oct 2022', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/ovas_lipa.png', 'Online Vet and Pet Shop Management System with Appointment Scheduling - Capstone', 'Web App (Programmer - Reverse & Debug) / Dec 2022', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/borrowed_item_invsys.png', 'Asset Availability and Borrowing Monitoring System', 'Web App (Programmer) / April 2023', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/balete_mun.jpg', 'Balete Web-based Municipal Demographic Information System - Capstone', 'Web App (Tech Lead) / October 2023', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/business_permit_sys.jpeg', 'Business Permit Registration and Renewal Portal', 'Web App (Tech Lead) / January 2024', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/financial_fraud_detection.png', 'Financial Fraud Detection Predictive Model', 'Data Science | Research (Programmer) / May 2024', 'ai_data', ['python', 'jupyter', 'colab']],
	['Image/systems/cyber_attack_pre_detection.png', 'Cyberattack Pre-detection Predictive Model', 'Data Science | Research (Programmer) / July 2024', 'ai_data', ['python', 'jupyter', 'colab']],
	['Image/systems/pnh_floyd_warshall.jpg', 'PNH Water Station Management System with Delivery Mapping Optimization using Floyd-Warshall Algorithm', 'Web App (Tech Lead) / January 2025', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/predictive_maintenance.png', 'Predictive Maintenance Model', 'Data Science (Programmer) / February 2025', 'ai_data', ['python', 'jupyter', 'colab']],
	['Image/systems/lian_up_site.png', '<a href="https://sites.google.com/view/lianup/home" target="_blank">Lian Up! Tourism Portal</a>', 'Web Design (Web Master/ Designer) / April 2025', 'web', ['html5', 'css3', 'javascript', 'ajax']],
	['Image/systems/mint.png', '<a href="https://mis.batelec2.ph/mint/index.php" target="_blank"> MIS Integrated Network of Tickets [MINT] &mdash; BATELEC II</a>', 'Web App (Programmer) / July 2025', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/paytrack.png', 'PayTrack - Payroll with Attendance Management with RFID-based Time Tracking', 'Web App (Tech Lead) / August 2025', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/motorpool.png', 'Motorpool Vehicle and Maintenance Management System [MpVMMS] - BATELEC II', 'Web App (Programmer) / August 2025', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/chatbot.png', 'A Hybrid Rule-Based and Adaptive NLP Chatbot Utilizing Bilingual TF-IDF Vectorization, Cosine Similarity, and an Automated Active-Learning Retraining Pipeline via PHP-NLP-Tools - BATELEC II', 'Natural Language Processing/ Webhook (Programmer) / September 2025', 'ai_data', ['php', 'php-nlp-tools', 'python', 'cloudflare-api']],
	['Image/systems/cert-gen.png', 'Certificate Multiplier Generating Tool', 'Python Web App/ Replit (Programmer) / November 2025', 'web', ['python', 'javascript', 'ajax']],
	['Image/systems/emp-movement.png', 'Employee Movement Portal - For Internal &amp; External Recruitment Monitoring - BATELEC II', 'Web App (Programmer) / November 2025', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/brgystoninolipaportal.png', '<a href="https://barangaystoninolipa.com" target="_blank">Barangay Sto. Nino Lipa Portal - Capstone</a>', 'Web App/ ReactJS (Reverse & Deploy) / November 2025', 'web', ['javascript', 'ajax', 'npm', 'vercel']],
	['Image/systems/batelec_ddcc.png', '<a href="https://mis.batelec2.ph/ddcc_portal" target="_blank">BATELEC II - Command Center & Grid Operations Monitoring Portal</a>', 'Web App (Programmer) / December 2025', 'web', ['php', 'mysql', 'javascript', 'ajax']],
	['Image/systems/energy_data_aggregator.png', 'Hourly Energy and NGCP Metering Point Data Aggregator - BATELEC II', 'Web App / Data Automation (Programmer) / May 2026', 'ai_data', ['python', 'flask']],
	['Image/systems/lwapforecaster.png', 'LWAP Forecaster - BATELEC II', 'Web App / Data Model (Programmer) / May 2026', 'ai_data', ['python', 'flask']],
	['Image/systems/fleet_tracking_app.png', 'FleetWatch - Fleet Tracking App & Geolocation Monitoring Portal', 'Android and Web App (Programmer) / August 2026', 'web', ['kotlin + java', 'php', 'ajax', 'javascript', 'cloudflare-api']],
	['Image/systems/batelec_drrmd.png', 'BATELEC II Disaster Risk Reduction & Management Department (DRRMD) Portal - Disaster Resilience', 'Web App (Programmer) / August 2026', 'web', ['php', 'mysql', 'javascript', 'ajax', 'materialize-css']],
	['Image/systems/mis_ciatmp.png', 'BATELEC II MIS - Centralized IT Asset Tracking & Management Portal', 'Web App (Programmer) / September 2026', 'web', ['php', 'mysql', 'javascript', 'ajax', 'materialize-css']],
	['Image/systems/command_center.png', 'BATELEC II - Command Center Dashboard', 'Web App (Programmer) / October 2026', 'web', ['php', 'mysql', 'javascript', 'ajax', 'materialize-css']],
	['Image/systems/agentic_3d_office.png', 'AETHER 3D OFFICE with Agentic Employees using Gemma4 (Orchestrator) and  Ornith (Executor)', 'AI Program (Programmer) / December 2026', 'web', ['python', 'sqlite', 'flask', 'ollama', 'large language models']],
	['Image/systems/yolo_tracking.png', 'PCA-YOLO26-DETECTOR: Object Monitoring and Tracking with Basic Statistics using YOLO26', 'AI Program (Programmer) / December 2026', 'web', ['python', 'sqlite', 'tkinter', 'yolo26', 'pyInstaller']],
];


// TECH STACK CATEGORIES
let tech_categories = [
	{
		category: 'WEB & APP DEVELOPMENT',
		tools: [
			['Image/icons/html-5.png', 'HTML5', 'html5'],
			['Image/icons/css-3.png', 'CSS3', 'css3'],
			['Image/icons/javascript.png', 'JavaScript', 'javascript'],
			['Image/icons/php.png', 'PHP', 'php'],
			['Image/icons/dotnet.png', 'VB.NET', 'dotnet'],
		]
	},
	{
		category: 'DATABASE MANAGEMENT',
		tools: [
			['Image/icons/mysql.png', 'MySQL', 'mysql'],
			['Image/icons/sql.png', 'SQL Server / T-SQL', 'sql']
		]
	},
	{
		category: 'DATA SCIENCE & ARTIFICIAL INTELLIGENCE',
		tools: [
			['Image/icons/python.png', 'Python', 'python'],
			['Image/icons/jupyter-icon-sm.png', 'Jupyter Notebook', 'jupyter'],
			['Image/icons/colab.png', 'Google Colab', 'colab'],
			['Image/icons/scikit-learn.png', 'Scikit-Learn', 'scikit-learn'],
			['Image/icons/yolo.png', 'YOLO (Computer Vision)', 'yolo'],
			['Image/icons/sentence-transformers.png', 'Sentence Transformers (NLP)', 'sentence-transformers'],
			['Image/icons/php.png', 'PHP-NLP-Tools', 'php-nlp'],
			['Image/icons/chromadb.png', 'Vector DB & RAG', 'vectordb']
		]
	},
	{
		category: 'DEVELOPMENT TOOLS & VERSION CONTROL',
		tools: [
			['Image/icons/npm-logo.png', 'NPM', 'npm'],
			['Image/icons/git.png', 'Git', 'git'],
			['Image/icons/visual-studio.png', 'VS Code', 'vscode'],
			['Image/icons/github.png', 'GitHub', 'github']
		]
	},
	{
		category: 'IT INFRASTRUCTURE & SYSTEMS ADMINISTRATION',
		tools: [
			['Image/icons/microsoft.png', 'Windows Server', 'server'],
			['Image/icons/ubuntu.png', 'Linux Server', 'linux'],
			['Image/icons/active-directory.png', 'Active Directory', 'active-directory'],
			['Image/icons/remote-desktop.png', 'Remote Desktop', 'remote-desktop'],
			['Image/icons/anydesk.png', 'AnyDesk', 'anydesk'],
			['Image/icons/powershell.png', 'PowerShell', 'powershell'],
			['Image/icons/bash.png', 'Bash', 'bash'],
			['Image/icons/python.png', 'Python Scripting', 'python-script'],
			['Image/icons/php.png', 'PHP Scripting', 'php-script'],
			['Image/icons/google-apps-script.png', 'Google Apps Script', 'appscript']
		]
	},
	{
		category: 'NETWORKING & DIAGNOSTICS',
		tools: [
			['Image/icons/wireshark.png', 'Wireshark', 'wireshark'],
			['Image/icons/packet-tracer.png', 'Cisco Packet Tracer', 'packet-tracer']
		]
	},
	{
		category: 'UI/UX DESIGN',
		tools: [
			['Image/icons/figma.png', 'Figma', 'figma'],
			['Image/icons/uizard.png', 'Uizard', 'uizard'],
			['Image/icons/drawio.png', 'draw.io', 'drawio']
		]
	}
];

// BACKWARD COMPATIBILITY FLATTENED ARRAY
let tech_tools = tech_categories.flatMap(c => c.tools);


// SERVICES OFFERED
let services = [
	['Image/icons/landing-page.png', 'WEB DESIGN', 'Skilled web designer with experience in front-end languages (HTML5, CSS3, JavaScript) and libraries such as jQuery and <a href="https://materializecss.com" target="_blank" rel="noopener noreferrer">Materialize-CSS</a>. Proficient with website builders including Google Sites, WordPress, Webflow, and Squarespace.'],
	['Image/icons/coding.svg', 'PROGRAMMING', 'Proficient in developing applications using PHP7, MySQL, MSSQL, AJAX, JavaScript, Node.js, VB WinForms, and Python, with experience in scripting and automation using MSDOS, PowerShell, and Bash.'],
	['Image/icons/responsive-design.png', 'RESPONSIVE DESIGN', 'Knowledgeable in modern web design for any screen size.'],
	['Image/icons/technical-support.png', 'IT & OT TECHNICAL SUPPORT', 'Provide L1–L3 IT and OT support by troubleshooting software, hardware, network, and operational technology systems for clients and organizations.'],
	['Image/icons/digital-art.png', 'DIGITAL DESIGN', 'Design visuals for websites, branding, logos, infographics, presentations, and social media.'],
	['Image/icons/ai.png', 'Artificial Intelligence', 'Experienced in building AI solutions using LLMs, RAG, NLP, Computer Vision, YOLO, and Machine Learning for intelligent automation and predictive analytics.'],
	['Image/icons/data-analytics.png', 'DATA ANALYTICS', 'Proficient in data analysis, visualization, and dashboard development using Python, SQL, Power BI, Grafana, and Looker Studio.'],
	['Image/icons/server-storage.png', 'SERVER ADMINISTRATION', 'Manages and maintains server infrastructure to support reliable performance, security, and operational efficiency.']
];


// NETWORK DESIGNS
let networks = [
	['Image/network_design/5b916e534e96bc9b46ff7a08151680bd.png'],
	['Image/network_design/8962c7b64a7912fff034f86578cd1894.png'],
	['Image/network_design/a51a801439395c141c69cee202ab888e.png'],
	['Image/network_design/cc7abb117a31f78fd7ad220d50d80db8.png'],
	['Image/network_design/eirgp_protocol.png'],
	['Image/network_design/router_ripv2.png'],
	['Image/network_design/vlan_config_l3.png'],
	['Image/network_design/pi-fileserver-filegator.png']
];

// CREDENTIALS AND WORK EXPERIENCE
let credentials = [
	[
		"APP PROGRAMMER / MIS",
		"BATELEC II MAIN (May 05, 2025 — Present)",
		"1 Yr. and 6 mos.",
		"&mdash; Develop and deploy web applications that support digital transformation and paperless operations. Install, configure, and maintain secure and efficient web and database servers to ensure reliable system performance."
	],
	[
		"JUNIOR PROGRAMMER",
		"PRECISION DATA SOLUTION (November 11, 2021 — April 30, 2025)",
		"3 yrs. and 5 mos.",
		"&mdash; Design, troubleshoot, and optimize PHP-based ETL pipelines for efficient data integration and workflow automation. Develop process automation solutions and provide internal technical support to maintain smooth, reliable IT operations across teams."
	],
	[
		"IT JUNIOR STAFF",
		"FURUKAWA AUTOMATIVE SYSTEMS LIMA PHILIPPINES (June 01, 2021 — November 04, 2021)",
		"5 mos.",
		"&mdash; Oversee system enhancements, maintain and support deployed applications, configure web servers, manage databases, and develop or debug software. Provide training and guidance to new web team members to ensure effective onboarding and continuous skill development."
	],
	[
		"IT ASSOCIATE",
		"FURUKAWA AUTOMATIVE SYSTEMS LIMA PHILIPPINES (January 16, 2020 — May 30, 2021)",
		"1 yr. and 5 mos.",
		"&mdash; Provide technical support in production environments, including system setup, network monitoring, LAMP-based web development, and server configuration. Manage system enhancements and maintain comprehensive technical documentation to improve operational efficiency."
	]
];


// ACHIEVEMENTS
let achievements = {
	works_completed: 39,
	years_of_exp: 6,
	total_clients: 29,
	awards: 0
};