// Données du portfolio (FR / EN)
const portfolioData = {
    "fr": {
        "personal": {
            "name": "Bassem Dridi",
            "titles": [
                "Développeur Full-Stack",
                "Administrateur Systèmes",
                "Spécialiste Business Intelligence",
                "Automatisation & IA"
            ],
            "description": "Développeur Full-Stack : je crée des applications de gestion (GPAO, GMAO, etc.) et des tableaux de bord adaptés aux processus de l'entreprise.",
            "email": "dridibassem1234@gmail.com",
            "phone": "+21620960612",
            "github": "https://github.com/bassemdridi577-web",
            "linkedin": "https://www.linkedin.com/in/bassem-dridi-dev/",
            "profileImage": "photo.jpg"
        },
        "about": {
            "paragraphs": [
                "Développeur Full-Stack et administrateur systèmes chez Tunisie Transformateurs, je conçois des applications de gestion, de la base de données à l'interface : planification et suivi de production, maintenance, workflows et tableaux de bord.",
                "Diplômé en Business Intelligence et élève ingénieur, je comprends les besoins métier et les traduis en outils clairs, enrichis par les données et l'IA. Je sais aussi les relier aux machines sur le terrain."
            ]
        },
        "skills": [
            {
                "name": "Développement Full-Stack",
                "description": "Applications web avec React, Node.js/Express, TypeScript et PostgreSQL, API REST et temps réel."
            },
            {
                "name": "Applications de Gestion",
                "description": "GPAO, GMAO : planification, suivi de production, maintenance et approbations."
            },
            {
                "name": "Business Intelligence",
                "description": "Tableaux de bord, KPIs et analyses pour l'aide à la décision."
            },
            {
                "name": "IA & Automatisation",
                "description": "Intégration de modèles via API, chatbots et automatisation des processus."
            },
            {
                "name": "Systèmes, Déploiement & Réseaux",
                "description": "Docker, Git, support IT et connexion des machines sur réseau local."
            }
        ],
        "projects": {
            "company": [
                {
                    "title": "Application de Gestion des Transformateurs",
                    "description": "Application temps réel pour fabricants de transformateurs : GPAO, GMAO, calculs de bobinage, thermiques et pertes, procès-verbaux d'essais et interface FR/EN.",
                    "technologies": [
                        "React",
                        "Node.js",
                        "PostgreSQL",
                        "Prisma",
                        "WebSocket"
                    ],
                    "image": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500'%3E%3Crect width='800' height='500' fill='%23667eea'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='monospace' font-size='32' fill='white'%3ETunisie Transformateur%3C/text%3E%3C/svg%3E",
                    "github": "https://github.com/bassemdridi577-web/global-managment-App-TTF",
                    "demo": "https://bassemdridi577-web.github.io/global-managment-App-TTF/"
                },
                {
                    "title": "Système de Coordination d'Ateliers",
                    "description": "Coordination numérique entre ateliers : accès par rôles, demandes en direct sur écran mural avec alertes sonores, interface mobile et déploiement sur réseau local.",
                    "technologies": [
                        "React",
                        "Socket.io",
                        "Express",
                        "PostgreSQL"
                    ],
                    "image": "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27800%27%20height%3D%27500%27%3E%3Crect%20width%3D%27800%27%20height%3D%27500%27%20fill%3D%27%230f766e%27%2F%3E%3Ctext%20x%3D%27400%27%20y%3D%27250%27%20text-anchor%3D%27middle%27%20font-family%3D%27monospace%27%20font-size%3D%2732%27%20fill%3D%27white%27%3ECoordination%3C%2Ftext%3E%3C%2Fsvg%3E",
                    "github": "",
                    "demo": ""
                },
                {
                    "title": "Transcope",
                    "description": "Plateforme de veille stratégique par IA pour un fabricant de transformateurs : veille multilingue, appels d'offres, chatbot et prévision des prix des matières premières.",
                    "technologies": [
                        "React",
                        "TypeScript",
                        "Express",
                        "PostgreSQL",
                        "Gemini"
                    ],
                    "image": "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27800%27%20height%3D%27500%27%3E%3Crect%20width%3D%27800%27%20height%3D%27500%27%20fill%3D%27%239a3412%27%2F%3E%3Ctext%20x%3D%27400%27%20y%3D%27250%27%20text-anchor%3D%27middle%27%20font-family%3D%27monospace%27%20font-size%3D%2732%27%20fill%3D%27white%27%3ETranscope%3C%2Ftext%3E%3C%2Fsvg%3E",
                    "github": "",
                    "demo": ""
                }
            ],
            "freelance": [
                {
                    "title": "Smartovate Insights",
                    "description": "Tableau de bord d'aide à la décision : KPIs en temps réel, détection d'anomalies par IA, assistant conversationnel et export PDF/Excel.",
                    "technologies": [
                        "Next.js",
                        "TypeScript",
                        "Python/Flask",
                        "PostgreSQL",
                        "Docker"
                    ],
                    "image": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500'%3E%3Cdefs%3E%3ClinearGradient id='grad1' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%237c3aed;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%234f46e5;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='500' fill='url(%23grad1)'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='monospace' font-size='36' font-weight='bold' fill='white'%3ESmartovate Insights%3C/text%3E%3C/svg%3E",
                    "github": "https://github.com/bassemdridi577-web/smartovate",
                    "demo": "https://bassemdridi577-web.github.io/smartovate/"
                }
            ],
            "passion": [
                {
                    "title": "Innovatek Website",
                    "description": "Un site web pour une entreprise nommée Innovatek intégrant un chatbot interactif.",
                    "technologies": [
                        "JavaScript",
                        "HTML",
                        "CSS"
                    ],
                    "image": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500'%3E%3Crect width='800' height='500' fill='%2364ffda'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='monospace' font-size='32' fill='%23000'%3EInnovatek%3C/text%3E%3C/svg%3E",
                    "github": "https://github.com/bassem127127/innovatek2",
                    "demo": "https://bassem127127.github.io/innovatek2/"
                }
            ]
        },
        "contact": {
            "text": "Je suis ouvert aux opportunités en développement full-stack et en administration systèmes, à distance, en hybride ou sur site. Contactez-moi !"
        }
    },
    "en": {
        "personal": {
            "name": "Bassem Dridi",
            "titles": [
                "Full-Stack Developer",
                "Systems Administrator",
                "Business Intelligence Specialist",
                "Automation & AI"
            ],
            "description": "Full-Stack Developer building business management apps (GPAO, GMAO, etc.) and dashboards shaped around how a company works.",
            "email": "dridibassem1234@gmail.com",
            "phone": "+21620960612",
            "github": "https://github.com/bassemdridi577-web",
            "linkedin": "https://www.linkedin.com/in/bassem-dridi-dev/",
            "profileImage": "photo.jpg"
        },
        "about": {
            "paragraphs": [
                "As a Full-Stack Developer and Systems Administrator at Tunisie Transformateurs, I build management applications from database to interface: production planning and tracking, maintenance, workflows and dashboards.",
                "A Business Intelligence graduate and engineering student, I understand business needs and turn them into clear tools, backed by data and AI. I can also connect them to machines on site."
            ]
        },
        "skills": [
            {
                "name": "Full-Stack Development",
                "description": "Web applications with React, Node.js/Express, TypeScript and PostgreSQL, REST and real-time APIs."
            },
            {
                "name": "Business Management Apps",
                "description": "Production and maintenance management (GPAO, GMAO): planning, tracking and approvals."
            },
            {
                "name": "Business Intelligence",
                "description": "Dashboards, KPIs and analysis for decision support."
            },
            {
                "name": "AI & Automation",
                "description": "Model integration through APIs, chatbots and process automation."
            },
            {
                "name": "Systems, Deployment & Networking",
                "description": "Docker, Git, IT support and connecting machines over local networks."
            }
        ],
        "projects": {
            "company": [
                {
                    "title": "Transformer Management Application",
                    "description": "Real-time application for transformer manufacturers: production and maintenance management, winding, thermal and loss calculations, test reports and a FR/EN interface.",
                    "technologies": [
                        "React",
                        "Node.js",
                        "PostgreSQL",
                        "Prisma",
                        "WebSocket"
                    ],
                    "image": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500'%3E%3Crect width='800' height='500' fill='%23667eea'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='monospace' font-size='32' fill='white'%3ETunisie Transformateur%3C/text%3E%3C/svg%3E",
                    "github": "https://github.com/bassemdridi577-web/global-managment-App-TTF",
                    "demo": "https://bassemdridi577-web.github.io/global-managment-App-TTF/"
                },
                {
                    "title": "Workshop Coordination System",
                    "description": "Digital coordination between workshops: role-based access, live requests on a wall screen with sound alerts, a mobile interface and local network deployment.",
                    "technologies": [
                        "React",
                        "Socket.io",
                        "Express",
                        "PostgreSQL"
                    ],
                    "image": "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27800%27%20height%3D%27500%27%3E%3Crect%20width%3D%27800%27%20height%3D%27500%27%20fill%3D%27%230f766e%27%2F%3E%3Ctext%20x%3D%27400%27%20y%3D%27250%27%20text-anchor%3D%27middle%27%20font-family%3D%27monospace%27%20font-size%3D%2732%27%20fill%3D%27white%27%3ECoordination%3C%2Ftext%3E%3C%2Fsvg%3E",
                    "github": "",
                    "demo": ""
                },
                {
                    "title": "Transcope",
                    "description": "AI strategic monitoring platform for a transformer manufacturer: multilingual monitoring, tender tracking, chatbot and raw material price forecasting.",
                    "technologies": [
                        "React",
                        "TypeScript",
                        "Express",
                        "PostgreSQL",
                        "Gemini"
                    ],
                    "image": "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27800%27%20height%3D%27500%27%3E%3Crect%20width%3D%27800%27%20height%3D%27500%27%20fill%3D%27%239a3412%27%2F%3E%3Ctext%20x%3D%27400%27%20y%3D%27250%27%20text-anchor%3D%27middle%27%20font-family%3D%27monospace%27%20font-size%3D%2732%27%20fill%3D%27white%27%3ETranscope%3C%2Ftext%3E%3C%2Fsvg%3E",
                    "github": "",
                    "demo": ""
                }
            ],
            "freelance": [
                {
                    "title": "Smartovate Insights",
                    "description": "Decision support dashboard: real-time KPIs, AI anomaly detection, a conversational assistant and PDF/Excel export.",
                    "technologies": [
                        "Next.js",
                        "TypeScript",
                        "Python/Flask",
                        "PostgreSQL",
                        "Docker"
                    ],
                    "image": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500'%3E%3Cdefs%3E%3ClinearGradient id='grad1' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%237c3aed;stop-opacity:1' /%3E%3Cstop offset='100%25' style='stop-color:%234f46e5;stop-opacity:1' /%3E%3C/linearGradient%3E%3C/defs%3E%3Crect width='800' height='500' fill='url(%23grad1)'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='monospace' font-size='36' font-weight='bold' fill='white'%3ESmartovate Insights%3C/text%3E%3C/svg%3E",
                    "github": "https://github.com/bassemdridi577-web/smartovate",
                    "demo": "https://bassemdridi577-web.github.io/smartovate/"
                }
            ],
            "passion": [
                {
                    "title": "Innovatek Website",
                    "description": "A website of a company called Innovatek integrating an interactive chatbot.",
                    "technologies": [
                        "JavaScript",
                        "HTML",
                        "CSS"
                    ],
                    "image": "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='500'%3E%3Crect width='800' height='500' fill='%2364ffda'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='monospace' font-size='32' fill='%23000'%3EInnovatek%3C/text%3E%3C/svg%3E",
                    "github": "https://github.com/bassem127127/innovatek2",
                    "demo": "https://bassem127127.github.io/innovatek2/"
                }
            ]
        },
        "contact": {
            "text": "I'm open to opportunities in full-stack development and systems administration, remote, hybrid or on-site. Get in touch!"
        }
    },
    "translations": {
        "fr": {
            "navHome": "Accueil",
            "navAbout": "À Propos",
            "navSkills": "Compétences",
            "navProjects": "Projets",
            "navContact": "Contact",
            "heroGreeting": "Bonjour, je suis",
            "heroCtaProjects": "Voir Mes Projets",
            "heroCtaContact": "Me Contacter",
            "heroScroll": "Défiler vers le bas",
            "aboutTitle": "À Propos de Moi",
            "aboutAcademicLabel": "Diplôme Académique",
            "aboutAcademicTitle": "Licence en Informatique de Gestion",
            "aboutAcademicSpecialty": "Business Intelligence (BI)",
            "aboutAcademicDesc": "Ma formation académique allie les technologies de l'information (IT) et la gestion d'entreprise. Elle me dote d'une vision transversale me permettant de concevoir des architectures applicatives robustes, d'optimiser les flux de données complexes, et de concevoir des systèmes décisionnels performants alignés sur les besoins métiers.",
            "aboutBiTitle": "Expertise Décisionnelle & BI",
            "skillsTitle": "Compétences & Expertise",
            "techStackSubtitle": "Mon Arsenal",
            "techStackTitle": "Mes Technologies",
            "projectsTitle": "Projets en Vedette",
            "projectsDisclaimer": "<strong>Note importante :</strong> Tous les projets présentés ci-dessous sont des versions de <strong>démonstration</strong>. Certaines fonctionnalités avancées ou intégrations d'infrastructure peuvent être absentes ou limitées par rapport aux applications réelles déployées en production.",
            "projectsCatCompany": "Projets d'Entreprise",
            "projectsCatFreelance": "Projets Freelance",
            "projectsCatPassion": "Projets Passion & Explorations",
            "contactTitle": "Me Contacter",
            "footerText": "Bassem Dridi. Créé avec passion et café."
        },
        "en": {
            "navHome": "Home",
            "navAbout": "About",
            "navSkills": "Skills",
            "navProjects": "Projects",
            "navContact": "Contact",
            "heroGreeting": "Hello, I am",
            "heroCtaProjects": "View My Work",
            "heroCtaContact": "Get In Touch",
            "heroScroll": "Scroll down",
            "aboutTitle": "About Me",
            "aboutAcademicLabel": "Academic Degree",
            "aboutAcademicTitle": "Bachelor in Management Information Systems",
            "aboutAcademicSpecialty": "Business Intelligence (BI)",
            "aboutAcademicDesc": "My academic background bridges information technology (IT) and business management. It equips me with a cross-functional vision to design robust application architectures, optimize complex data flows, and build high-performance decision support systems aligned with business needs.",
            "aboutBiTitle": "Decision Support & BI Expertise",
            "skillsTitle": "Skills & Expertise",
            "techStackSubtitle": "My Arsenal",
            "techStackTitle": "My Tech Stack",
            "projectsTitle": "Featured Projects",
            "projectsDisclaimer": "<strong>Important note:</strong> All projects presented below are <strong>demonstration</strong> versions. Some advanced features or infrastructure integrations may be absent or limited compared to actual production-deployed applications.",
            "projectsCatCompany": "Enterprise Projects",
            "projectsCatFreelance": "Freelance Projects",
            "projectsCatPassion": "Passion Projects & Explorations",
            "contactTitle": "Contact Me",
            "footerText": "Bassem Dridi. Created with passion and coffee."
        }
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = portfolioData;
}

Object.assign(portfolioData.translations.fr, { engTitle: "Cycle Ingénieur en Informatique", engStatus: "ESPRIT, en cours depuis octobre 2026" });
Object.assign(portfolioData.translations.en, { engTitle: "Computer Engineering Degree", engStatus: "ESPRIT, in progress since October 2026" });
