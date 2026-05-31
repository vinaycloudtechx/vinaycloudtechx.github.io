document.addEventListener('DOMContentLoaded', () => {

    // Dynamic Configuration Injection (Reads from config.js CONFIG global object)
    if (typeof CONFIG !== 'undefined') {
        if (CONFIG.name) {
            CONFIG.nameLower = CONFIG.name.toLowerCase();
        }

        const injectConfig = () => {
            // Replace text content
            document.querySelectorAll('[data-config-text]').forEach(el => {
                const key = el.getAttribute('data-config-text');
                if (CONFIG[key] !== undefined) {
                    el.textContent = CONFIG[key];
                }
            });

            // Replace href attributes
            document.querySelectorAll('[data-config-href]').forEach(el => {
                const key = el.getAttribute('data-config-href');
                if (CONFIG[key] !== undefined) {
                    const prefix = el.getAttribute('data-config-prefix') || '';
                    el.href = prefix + CONFIG[key];
                }
            });

            // Replace other custom attributes (e.g. action, content, etc.)
            document.querySelectorAll('[data-config-attr]').forEach(el => {
                const attr = el.getAttribute('data-config-attr');
                const key = el.getAttribute('data-config-val');
                if (attr && CONFIG[key] !== undefined) {
                    const prefix = el.getAttribute('data-config-prefix') || '';
                    el.setAttribute(attr, prefix + CONFIG[key]);
                }
            });
        };

        injectConfig();
    }

    // Contact form pre-fill from localStorage (used when redirected from generators)
    const prefillMsg = localStorage.getItem('contactPrefillMsg');
    if (prefillMsg) {
        const messageTextarea = document.getElementById('message');
        if (messageTextarea) {
            messageTextarea.value = prefillMsg;
            localStorage.removeItem('contactPrefillMsg');
            
            // Focus on the input to make it active for typing
            messageTextarea.focus();
            
            // Scroll smoothly to the contact section
            const contactSection = document.getElementById('contact');
            if (contactSection) {
                setTimeout(() => {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                }, 300);
            }
        }
    }

    // Configuration fallback variables for JS logic
    const gitUser = (typeof CONFIG !== 'undefined' && CONFIG.githubUrl) ? CONFIG.githubUrl.split('/').pop() : 'vinaycloudtech';
    const contactEmail = (typeof CONFIG !== 'undefined' && CONFIG.email) ? CONFIG.email : 'vinaycloudtech@gmail.com';
    const contactPhoneIndia = (typeof CONFIG !== 'undefined' && CONFIG.phoneIndia) ? CONFIG.phoneIndia : '+91 90361 33549';
    const contactPhoneGlobal = (typeof CONFIG !== 'undefined' && CONFIG.phoneGlobal) ? CONFIG.phoneGlobal : '+1 571 685 2220';


    /* ==========================================================================
       THEME TOGGLE
       ========================================================================== */
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = themeToggleBtn.querySelector('i');

    // Check local storage for preference, falling back to CONFIG default
    const defaultTheme = (typeof CONFIG !== 'undefined' && CONFIG.defaultTheme) ? CONFIG.defaultTheme : 'light';
    const savedTheme = localStorage.getItem('theme') || defaultTheme;
    if (savedTheme === 'light') {
        document.body.classList.remove('dark-theme');
        document.body.classList.add('light-theme');
        themeIcon.className = 'fa-solid fa-sun';
    } else {
        document.body.classList.add('dark-theme');
        document.body.classList.remove('light-theme');
        themeIcon.className = 'fa-solid fa-moon';
    }

    themeToggleBtn.addEventListener('click', () => {
        if (document.body.classList.contains('dark-theme')) {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            themeIcon.className = 'fa-solid fa-sun';
            localStorage.setItem('theme', 'light');
        } else {
            document.body.classList.remove('light-theme');
            document.body.classList.add('dark-theme');
            themeIcon.className = 'fa-solid fa-moon';
            localStorage.setItem('theme', 'dark');
        }
    });

    /* ==========================================================================
       PAGE SWITCHER (Portfolio / DevOps Second Opinion)
       ========================================================================== */
    const pageSwitchBtns = document.querySelectorAll('.page-switch-btn');
    const pagePortfolio = document.getElementById('page-portfolio');
    const pageDso = document.getElementById('page-dso');
    const navPortfolio = document.getElementById('nav-portfolio');
    const navDso = document.getElementById('nav-dso');
    const mobileToggleBtn = document.getElementById('mobile-toggle-btn');

    // Identify current page filename
    const currentFilename = window.location.pathname.split('/').pop() || 'index.html';

    // 1. Set active switcher class based on current page path
    pageSwitchBtns.forEach(btn => {
        const href = btn.getAttribute('href');
        if (href === currentFilename || 
            (currentFilename === 'index.html' && href === 'index.html') ||
            (href === 'products-dashboard.html' && (currentFilename === 'idea-generator.html' || currentFilename === 'viral-generator.html'))) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // 2. Set activePage state in localStorage
    if (currentFilename === 'index.html') {
        localStorage.setItem('activePage', 'portfolio');
    } else if (currentFilename === 'dso.html') {
        localStorage.setItem('activePage', 'dso');
    } else if (currentFilename === 'products-dashboard.html' || currentFilename === 'idea-generator.html' || currentFilename === 'viral-generator.html') {
        localStorage.setItem('activePage', 'products');
    }

    // 3. Restore last page from localStorage and redirect if user lands on root index.html from external site
    const savedPage = localStorage.getItem('activePage');
    if (savedPage && (currentFilename === 'index.html' || currentFilename === '')) {
        if (savedPage === 'dso' && document.referrer.indexOf(window.location.host) === -1) {
            window.location.replace('dso.html');
        } else if (savedPage === 'products' && document.referrer.indexOf(window.location.host) === -1) {
            window.location.replace('products-dashboard.html');
        }
    }

    /* ==========================================================================
       MOBILE NAVIGATION MENU
       ========================================================================== */
    function getActiveNav() {
        if (navPortfolio && !navPortfolio.classList.contains('hidden')) return navPortfolio;
        if (navDso && !navDso.classList.contains('hidden')) return navDso;
        return null;
    }

    if (mobileToggleBtn) {
        mobileToggleBtn.addEventListener('click', () => {
            const navMenu = getActiveNav();
            if (navMenu) {
                navMenu.classList.toggle('open');
                const isOpen = navMenu.classList.contains('open');
                mobileToggleBtn.querySelector('i').className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
            }
        });
    }

    // Close menu when any nav link is clicked
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            const activeNav = getActiveNav();
            if (activeNav) {
                activeNav.classList.remove('open');
                if (mobileToggleBtn) {
                    mobileToggleBtn.querySelector('i').className = 'fa-solid fa-bars';
                }
            }
        });
    });

    /* ==========================================================================
       SCROLL ACTIVE NAV LINKS (SCROLL SPY)
       ========================================================================== */
    const portfolioSections = pagePortfolio ? pagePortfolio.querySelectorAll('section') : null;
    const portfolioNavLinks = navPortfolio ? navPortfolio.querySelectorAll('.nav-link') : null;

    const dsoAnchors = ['dso-top', 'dso-how', 'dso-expertise', 'dso-compare', 'dso-examples', 'dso-submit'];
    const dsoNavLinks = navDso ? navDso.querySelectorAll('.nav-link') : null;

    window.addEventListener('scroll', () => {
        if (currentFilename === 'index.html' && portfolioSections && portfolioNavLinks) {
            let current = '';
            portfolioSections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (pageYOffset >= (sectionTop - 150)) {
                    current = section.getAttribute('id');
                }
            });

            portfolioNavLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').slice(1) === current) {
                    link.classList.add('active');
                }
            });
        } else if (currentFilename === 'dso.html' && dsoNavLinks) {
            // DSO scroll spy
            let current = '';
            dsoAnchors.forEach(id => {
                const el = document.getElementById(id);
                if (el && pageYOffset >= (el.offsetTop - 180)) {
                    current = id;
                }
            });

            dsoNavLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href').slice(1) === current) {
                    link.classList.add('active');
                }
            });
        }
    });

    /* ==========================================================================
       LAB TABS SWITCHING
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.lab-tab-btn');
    const tabContents = document.querySelectorAll('.lab-tab-content');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const tabId = btn.getAttribute('data-tab');

            tabButtons.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(tabId).classList.add('active');

            // Auto focus terminal input if switching to terminal tab
            if (tabId === 'terminal-tab') {
                setTimeout(() => document.getElementById('terminal-input').focus(), 50);
            }
        });
    });

    /* ==========================================================================
       DEVSECOPS PIPELINE SIMULATOR
       ========================================================================== */
    const runPipelineBtn = document.getElementById('run-pipeline-btn');
    const resetPipelineBtn = document.getElementById('reset-pipeline-btn');
    const pipelineConsole = document.getElementById('pipeline-console-output');

    const pipelineSteps = [
        {
            id: 'step-commit', name: 'Commit stage', delay: 1200, logs: [
                { type: 'info', text: `[GIT] Commit hook triggered by ${gitUser} (SHA: 8f2a1b9)` },
                { type: 'info', text: `[GIT] Cloning remote repository git@github.com:${gitUser}/portfolio.git...` },
                { type: 'success', text: '[GIT] Repository cloned successfully.' }
            ]
        },
        {
            id: 'step-build', name: 'Build stage', delay: 2000, logs: [
                { type: 'info', text: '[BUILD] Executing maven automation tasks: mvn clean package' },
                { type: 'info', text: '[BUILD] Compiling java source files & resolving sub-dependencies...' },
                { type: 'info', text: '[IAC] Executing Terraform configuration check: terraform plan' },
                { type: 'success', text: '[IAC] Terraform plan: 4 resources to add, 0 to destroy. Blueprint valid.' },
                { type: 'success', text: '[BUILD] Build succeeded. Created target/app.jar (32.4MB)' }
            ]
        },
        {
            id: 'step-sast', name: 'SAST stage', delay: 1600, logs: [
                { type: 'info', text: '[SONAR] Initializing SonarQube scanner scan...' },
                { type: 'info', text: '[SONAR] Scanning code complexity, duplications, and standard smells...' },
                { type: 'success', text: '[SONAR] SonarQube quality gate PASSED (0 Bugs, 0 Vulnerabilities, 0 Security Hotspots)' }
            ]
        },
        {
            id: 'step-security', name: 'SecOps stage', delay: 1800, logs: [
                { type: 'info', text: '[SNYK] Executing dependency vulnerability check: snyk test' },
                { type: 'info', text: '[SNYK] Running Snyk IaC scan on terraform configuration files...' },
                { type: 'warn', text: '[SNYK] Found 0 critical, 0 high, 2 medium vulnerabilities (non-breaking)' },
                { type: 'success', text: '[SNYK] Security compliance verification: PASSED.' }
            ]
        },
        {
            id: 'step-deploy', name: 'Deployment stage', delay: 2400, logs: [
                { type: 'info', text: '[ARGOCD] Synchronizing git state with live AKS Cluster...' },
                { type: 'info', text: '[ARGOCD] Deploying container pods to Azure Kubernetes Service...' },
                { type: 'info', text: '[ANSIBLE] Executing Ansible playbook: site.yml for post-deploy configurations...' },
                { type: 'success', text: '[ANSIBLE] Ansible tasks completed: 12 changed, 0 failed.' },
                { type: 'success', text: '[K8S] Pod replicas active. Routing verified in namespace: production.' }
            ]
        },
        {
            id: 'step-monitor', name: 'Monitoring stage', delay: 1600, logs: [
                { type: 'info', text: '[MONITOR] Configuring Grafana dashboards & Prometheus alerts...' },
                { type: 'info', text: '[N8N] Triggering post-deployment notification workflow webhook...' },
                { type: 'success', text: '[N8N] Workflow execution success: Email & Slack alerts dispatched!' },
                { type: 'success', text: '[SUCCESS] Pipeline run complete! Application is live at client endpoint. 🎉' }
            ]
        }
    ];

    function appendLog(text, type = 'info') {
        if (!pipelineConsole) return;
        const line = document.createElement('div');
        line.className = `log-line ${type}`;
        line.textContent = text;
        pipelineConsole.appendChild(line);
        pipelineConsole.scrollTop = pipelineConsole.scrollHeight;
    }

    async function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async function runPipeline() {
        if (!runPipelineBtn || !resetPipelineBtn || !pipelineConsole) return;
        runPipelineBtn.disabled = true;
        resetPipelineBtn.disabled = true;

        // Clear old logs
        pipelineConsole.innerHTML = '';
        appendLog('// Initiating pipeline execution...', 'info');
        await sleep(600);

        for (const step of pipelineSteps) {
            const stepEl = document.getElementById(step.id);
            if (stepEl) stepEl.className = 'pipeline-step running';
            appendLog(`// Starting ${step.name}...`, 'info');
            await sleep(300);

            // Print the logs for this step sequentially
            for (const log of step.logs) {
                appendLog(log.text, log.type);
                await sleep(step.delay / step.logs.length);
            }

            if (stepEl) stepEl.className = 'pipeline-step success';
            appendLog(`// Finished ${step.name} successfully.`, 'success');
            appendLog('----------------------------------------------------', 'text-muted');
            await sleep(400);
        }

        runPipelineBtn.disabled = false;
        resetPipelineBtn.disabled = false;
    }

    function resetPipeline() {
        if (!resetPipelineBtn || !pipelineConsole) return;
        pipelineSteps.forEach(step => {
            const stepEl = document.getElementById(step.id);
            if (stepEl) stepEl.className = 'pipeline-step';
        });
        pipelineConsole.innerHTML = '';
        appendLog('// Pipeline simulator reset. Ready for next build trigger.', 'text-muted');
        resetPipelineBtn.disabled = true;
    }

    if (runPipelineBtn) runPipelineBtn.addEventListener('click', runPipeline);
    if (resetPipelineBtn) resetPipelineBtn.addEventListener('click', resetPipeline);

    /* ==========================================================================
       INTERACTIVE TERMINAL CLI
       ========================================================================== */
    const terminalInput = document.getElementById('terminal-input');
    const terminalBody = document.getElementById('terminal-body');

    if (terminalInput && terminalBody) {
        const terminalCommands = {
            help: `Available commands:
      <span class="terminal-cmd-btn" data-cmd="about">about</span>       - Get overview of Vinay's background
      <span class="terminal-cmd-btn" data-cmd="skills">skills</span>      - List engineering skills and technologies
      <span class="terminal-cmd-btn" data-cmd="experience">experience</span>  - Show career path and former clients
      <span class="terminal-cmd-btn" data-cmd="certs">certs</span>       - Show list of active certifications
      <span class="terminal-cmd-btn" data-cmd="contact">contact</span>     - Display contact options
      <span class="terminal-cmd-btn" data-cmd="pipeline">pipeline</span>    - Run the DevSecOps pipeline simulator
      <span class="terminal-cmd-btn" data-cmd="clear">clear</span>       - Clear the terminal console screen`,

            about: `DevSecOps and Cloud Architect with 10+ years of experience.
    Expert in Azure, AWS, and GCP cloud platforms. Specialist in IaC (Terraform, Ansible),
    workflow automation (n8n), continuous integration/delivery (Jenkins, Azure DevOps, Tekton),
    and secure container workloads (Kubernetes, RedHat OpenShift, Docker).`,

            skills: `TECHNICAL SKILLS SUMMARY:
    - Cloud Platforms: Microsoft Azure, Google Cloud (GCP), AWS
    - Containers: Kubernetes (AKS/GKE), Docker, Red-Hat OpenShift, Service Fabric
    - CI/CD & Automation: Azure DevOps, Jenkins, Tekton, GitLab CI, ArgoCD, n8n Workflows
    - Security & SAST/DAST: SonarQube, Snyk, Sentinel, Veracode, Checkmarx
    - Infrastructure as Code: Terraform, ARM Templates, Ansible, Packer
    - Scripting & Languages: Python, Shell Scripting, PowerShell`,

            experience: `CAREER TIMELINE HIGHLIGHTS:
    - 2024 - Present: Platform Engineer & AI Ops @ SpireZen (Stanley Black & Decker)
    - 2020 - 2024:   DevOps Lead Architect @ HCL Technology (Healthcare Domain)
    - 2017 - 2019:   Cloud Senior Engineer @ Amazon (Banking Domain)
    - 2014 - 2017:   DevOps Engineer @ Microsoft Corporation (Retail Domain)`,

            certs: `ACTIVE PROFESSIONAL CERTIFICATIONS:
    - Certified Kubernetes Administrator (CKA)
    - Red-Hat Certified System Administrator (RHCSA)
    - Microsoft Azure Administrator (AZ-104)
    - AWS Certified Solutions Architect (Associate & Professional)`,

            contact: `CONTACT CHANNELS:
    - Email:    ${contactEmail}
    - India:    ${contactPhoneIndia}
    - USA:      ${contactPhoneGlobal}
    - LinkedIn/GitHub: Available via contact footer`
        };

        function handleCommand(cmdText) {
            const cmdClean = cmdText.trim().toLowerCase();

            // Print command echo
            const echoLine = document.createElement('div');
            echoLine.className = 'terminal-output';
            echoLine.innerHTML = `<p class="terminal-text"><span class="terminal-prompt">vinay@devops-shell:~$</span> ${cmdText}</p>`;

            // Append echo
            terminalBody.insertBefore(echoLine, terminalInput.parentNode);

            if (cmdClean === '') {
                return;
            }

            const outputDiv = document.createElement('div');
            outputDiv.className = 'terminal-output';

            if (cmdClean === 'clear') {
                // Remove all elements except input-line
                const outputs = terminalBody.querySelectorAll('.terminal-output');
                outputs.forEach(el => el.remove());
                return;
            } else if (cmdClean === 'pipeline') {
                outputDiv.innerHTML = `<p class="terminal-text text-accent">Triggering DevSecOps pipeline simulation in background...</p>`;
                terminalBody.insertBefore(outputDiv, terminalInput.parentNode);

                // Switch tab and run pipeline
                const tabBtn = document.querySelector('[data-tab="pipeline-tab"]');
                if (tabBtn) tabBtn.click();
                setTimeout(() => runPipeline(), 300);
                return;
            } else if (terminalCommands[cmdClean]) {
                const resp = terminalCommands[cmdClean].replace(/\n/g, '<br>');
                outputDiv.innerHTML = `<p class="terminal-text">${resp}</p><br>`;
            } else {
                outputDiv.innerHTML = `<p class="terminal-text text-muted">Command not found: ${cmdClean}. Type <span class="text-accent">help</span> for a list of commands.</p><br>`;
            }

            terminalBody.insertBefore(outputDiv, terminalInput.parentNode);
            terminalBody.scrollTop = terminalBody.scrollHeight;
        }

        terminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const val = terminalInput.value;
                handleCommand(val);
                terminalInput.value = '';
            }
        });

        // Make clicking anywhere inside terminal body focus the input
        terminalBody.addEventListener('click', () => {
            terminalInput.focus();
        });
    }

    /* ==========================================================================
       DSO FORM SUBMISSION & SUCCESS INTERACTIVE LOGIC
       ========================================================================== */
    const dsoForm = document.getElementById('dso-form');
    const dsoFormWrapper = document.getElementById('dso-form-wrapper');
    const dsoSuccessWrapper = document.getElementById('dso-success-wrapper');
    const mailtoRetryBtn = document.getElementById('dso-mailto-retry');
    const submitAnotherBtn = document.getElementById('dso-submit-another');
    
    let currentMailtoUrl = '';

    if (dsoForm) {
        dsoForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Extract values
            const name = document.getElementById('dso-name').value;
            const email = document.getElementById('dso-email').value;
            const errorType = document.getElementById('dso-error-type').value;
            const errorLogs = document.getElementById('dso-error-logs').value;
            const context = document.getElementById('dso-context').value;

            // Formulate subject & body
            const subject = `[DevOps Second Opinion] Incident Review Request - ${name}`;
            const body = `Name: ${name}
Email: ${email}
Incident Category: ${errorType}

--------------------------------------------------
CONSOLE OUTPUT / ERROR LOGS:
--------------------------------------------------
${errorLogs}

--------------------------------------------------
ENVIRONMENT & TROUBLESHOOTING CONTEXT:
--------------------------------------------------
${context || 'None provided.'}
`;

            // Build mailto link
            currentMailtoUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

            // Trigger mailto client
            window.location.href = currentMailtoUrl;

            // Smooth transition to success container
            dsoFormWrapper.classList.add('hidden');
            dsoSuccessWrapper.classList.remove('hidden');

            // Scroll to the submit section top so they see the success message
            const submitSection = document.getElementById('dso-submit');
            if (submitSection) {
                submitSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    if (mailtoRetryBtn) {
        mailtoRetryBtn.addEventListener('click', (e) => {
            e.preventDefault();
            if (currentMailtoUrl) {
                window.location.href = currentMailtoUrl;
            }
        });
    }

    if (submitAnotherBtn && dsoForm) {
        submitAnotherBtn.addEventListener('click', () => {
            dsoForm.reset();
            dsoSuccessWrapper.classList.add('hidden');
            dsoFormWrapper.classList.remove('hidden');
            
            const submitSection = document.getElementById('dso-submit');
            if (submitSection) {
                submitSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    }

    // Interactive tabs for "AI vs Expert" examples inside the success wrapper
    const exampleTabButtons = document.querySelectorAll('.example-tab-btn');
    const exampleContentPanels = document.querySelectorAll('.example-content-panel');

    exampleTabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const exampleId = btn.getAttribute('data-example');
            
            exampleTabButtons.forEach(b => b.classList.remove('active'));
            exampleContentPanels.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            
            const targetPanel = document.getElementById(`example-${exampleId}`);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });

    /* ==========================================================================
       MODERN DYNAMIC INTERACTIONS
       ========================================================================== */

    // 1. Mouse Spotlight Hover Effect for Premium Cards
    const cardSelectors = '.resource-card, .skill-card, .cert-card, .info-card, .dso-step-card, .dso-expertise-card, .dso-audience-card, .product-tile';
    document.querySelectorAll(cardSelectors).forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // 2. Interactive Click-to-Run CLI Command Links
    if (terminalBody && terminalInput) {
        terminalBody.addEventListener('click', (e) => {
            const btn = e.target.closest('.terminal-cmd-btn');
            if (btn) {
                const cmd = btn.getAttribute('data-cmd');
                if (cmd) {
                    // Animate typing effect into input
                    let i = 0;
                    terminalInput.value = '';
                    terminalInput.focus();
                    
                    // Disable input temporarily during typing animation
                    terminalInput.disabled = true;
                    
                    const typing = setInterval(() => {
                        if (i < cmd.length) {
                            terminalInput.value += cmd.charAt(i);
                            i++;
                        } else {
                            clearInterval(typing);
                            terminalInput.disabled = false;
                            terminalInput.focus();
                            
                            // Execute command after a tiny delay
                            setTimeout(() => {
                                handleCommand(cmd);
                                terminalInput.value = '';
                            }, 150);
                        }
                    }, 40);
                }
            }
        });
    }

    // 3. Scroll Reveal Animations (Intersection Observer)
    const revealSections = document.querySelectorAll('section, .info-card, .resource-card, .skill-card, .cert-card');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px'
    });

    revealSections.forEach(el => {
        el.classList.add('reveal-init');
        revealObserver.observe(el);
    });

    // 4. Dynamic DSO Form Placeholders
    const errorTypeSelect = document.getElementById('dso-error-type');
    const errorLogsTextarea = document.getElementById('dso-error-logs');
    const placeholders = {
        k8s: "Paste your kubectl logs, Pod describe events, or CrashLoopBackOff details here...",
        terraform: "Paste your Terraform apply trace, state lock error, or plan failure logs here...",
        iam: "Paste your AWS KMS/IAM rejection logs, STS auth failure message, or permission block trace here...",
        ingress: "Paste your Nginx Ingress Controller logs, 502 Bad Gateway output, or cert-manager failure details here...",
        other: "Paste your CI/CD runner output, GitHub Actions failure, Docker build logs, or cloud deployment trace here..."
    };

    if (errorTypeSelect && errorLogsTextarea) {
        errorTypeSelect.addEventListener('change', () => {
            const val = errorTypeSelect.value;
            if (placeholders[val]) {
                errorLogsTextarea.placeholder = placeholders[val];
            }
        });
    }

    /* ==========================================================================
       AI IDEA GENERATOR DATA MODELS
       ========================================================================== */

    const TOOL_MAPPING = {
        aws: {
            vpc: "VPC",
            k8s: "Amazon EKS",
            db: "RDS PostgreSQL",
            sec: "AWS IAM & KMS",
            dns: "Route 53 & ACM",
            mon: "Amazon CloudWatch"
        },
        azure: {
            vpc: "VNet",
            k8s: "Azure Kubernetes Service (AKS)",
            db: "Azure Database for PostgreSQL",
            sec: "Azure Key Vault & Entra ID",
            dns: "Azure DNS & App Gateway",
            mon: "Azure Monitor & Log Analytics"
        },
        gcp: {
            vpc: "VPC Network",
            k8s: "Google Kubernetes Engine (GKE)",
            db: "Cloud SQL for PostgreSQL",
            sec: "GCP KMS & IAM",
            dns: "Cloud DNS & Load Balancing",
            mon: "Google Cloud Operations (Stackdriver)"
        },
        multi: {
            vpc: "VPC / VNet Hybrid",
            k8s: "Multi-Cloud Kubernetes (EKS/AKS/GKE)",
            db: "CockroachDB (Distributed SQL)",
            sec: "HashiCorp Vault & OIDC Identity Providers",
            dns: "Cloudflare GSLB & SSL Certificates",
            mon: "Prometheus, Grafana & OpenTelemetry"
        }
    };

    const IDEA_DATABASE = {
        kubernetes: {
            junior: {
                title: "Single-Cluster Microservices Deployment with Ingress",
                desc: "Set up a fundamental Kubernetes cluster hosting a multi-tier microservice application (frontend web, backend REST API, and cache). Secure external access via ingress routing, and define resource quotas to prevent CPU starvation.",
                tech: ["Kubernetes", "Nginx Ingress Controller", "Docker", "Helm", "Redis"],
                challenge: "Configure ingress paths correctly, establish namespace isolation, and ensure secure secret retrieval for the backend application database parameters.",
                steps: [
                    "Build Docker images for the frontend and backend microservices.",
                    "Create a local Kubernetes cluster using Kind, Minikube, or a managed cloud node.",
                    "Write Kubernetes YAML manifests (Deployments, ClusterIP Services, ConfigMaps).",
                    "Install the Nginx Ingress Controller using Helm and map a local host file domain to the ingress controller IP.",
                    "Implement resource limits (CPU/Memory requests & limits) on the pod manifests and verify namespace quotas."
                ]
            },
            mid: {
                title: "GitOps Continuous Delivery with ArgoCD & Sealed Secrets",
                desc: "Deploy a production-ready application pipeline utilizing GitOps principles. The cluster state is continuously reconciled with a Git repository using ArgoCD. External application parameters are encrypted as Sealed Secrets stored safely in public Git.",
                tech: ["ArgoCD", "Kubernetes", "Bitnami Sealed Secrets", "GitHub Actions", "Kustomize"],
                challenge: "Establish dynamic sync waves so that databases boot up and run migrations before application pods start, and configure secure off-cluster webhook alerts.",
                steps: [
                    "Set up a target Kubernetes cluster and install ArgoCD.",
                    "Define Kustomize overlays for staging and production environments.",
                    "Deploy Sealed Secrets controller in-cluster to decrypt variables committed to Git.",
                    "Create a GitHub repository containing deployment configs, and register it inside ArgoCD Application manifests.",
                    "Implement a pipeline that builds images on code push and updates image tags inside the GitOps repo automatically."
                ]
            },
            senior: {
                title: "Multi-Region High-Availability Kubernetes with Istio Mesh",
                desc: "Architect a multi-region active-active Kubernetes infrastructure spanning multiple zones or cloud providers. Traffic is dynamically routed via Global Server Load Balancing (GSLB). A cross-cluster Istio service mesh enables secure, zero-trust mutual TLS communication between microservices.",
                tech: ["Istio Service Mesh", "Managed Kubernetes (AKS/EKS)", "ExternalDNS", "Cert-Manager", "Prometheus & Grafana"],
                challenge: "Resolve multi-cluster DNS resolution across regions, handle cross-cluster traffic latency, and configure zero-downtime failover routing.",
                steps: [
                    "Provision two distinct Kubernetes clusters in separate geographic regions.",
                    "Install Istio in multi-primary on different networks mode and configure mutual trust.",
                    "Deploy cert-manager to automatically distribute Let's Encrypt certificates across ingress controllers.",
                    "Configure ExternalDNS to dynamically update public Route53/Azure DNS records.",
                    "Deploy a sample app across both clusters and inject Istio sidecars, then execute a synthetic regional outage to verify active-active failover."
                ]
            }
        },
        iac: {
            junior: {
                title: "Modular Infrastructure Provisioning with Terraform",
                desc: "Write modular, reuseable Terraform code to deploy virtual private cloud networking, virtual subnets, route tables, and a secure virtual machine acting as a jumpbox/bastion host.",
                tech: ["Terraform", "Cloud Networking (VPC/VNet)", "SSH Key Management", "Terraform State Locking"],
                challenge: "Implement remote backend storage with state locking to prevent concurrency collisions when working in small teams.",
                steps: [
                    "Establish a remote Terraform backend (S3 bucket or Azure Blob Storage) with DynamoDB or state locking enabled.",
                    "Write a reusable network module mapping custom subnets and routing policies.",
                    "Deploy a virtual machine jumpbox restricted to specific administrator SSH IPs.",
                    "Format and lint code using 'terraform fmt' and validate with 'terraform validate'.",
                    "Execute terraform destroy to test lifecycle teardown cleanups."
                ]
            },
            mid: {
                title: "Infrastructure CI/CD Pipeline with Plan Testing & Linting",
                desc: "Design an automated Git-driven infrastructure delivery pipeline. Whenever a pull request is raised, the pipeline automatically checks code quality, scans for security misconfigurations, runs a dry-run Terraform plan, and prints the delta plan back into the PR comments.",
                tech: ["Terraform", "GitHub Actions / GitLab CI", "TFLint", "Trivy / TFSec", "Infracost"],
                challenge: "Ensure infrastructure modifications are fully audited, prevent accidental resource deletions, and estimate billing budgets before merging code.",
                steps: [
                    "Create a GitHub Actions workflow triggered on pull requests to infrastructure directories.",
                    "Run static security scans using Trivy or TFSec to identify open firewall ports or unencrypted storage.",
                    "Run TFLint to check for naming standard violations and syntax errors.",
                    "Configure Terraform plan and pipe the console plan output directly back as a GitHub PR comment.",
                    "Implement an approval gate requiring manual review before runs are applied to production."
                ]
            },
            senior: {
                title: "Enterprise Multi-Account Cloud Foundation with Landing Zones",
                desc: "Implement a scalable multi-account cloud landing zone environment utilizing IaC. Set up organizational units, service control policies (SCPs), unified billing, centralized VPC peering, and secure hub-and-spoke transit gateways using automated pipelines.",
                tech: ["Terraform", "Terragrunt", "Transit Gateway", "Cloud Organizations", "IAM Identity Center"],
                challenge: "Establish dynamic subnet route tables across multiple peering networks, enforce strict identity boundaries, and centralize all CloudTrail audit logs.",
                steps: [
                    "Configure Terragrunt to manage multi-account state trees cleanly.",
                    "Provision a Hub account holding the Transit Gateway and firewalls.",
                    "Deploy Service Control Policies (SCPs) preventing root credential abuse and restricting geographical regions.",
                    "Write network modules peers connecting development, staging, and production spoke accounts to the Transit Gateway.",
                    "Deploy unified threat detection monitoring (GuardDuty / Sentinel) forwarding to a security operations account."
                ]
            }
        },
        secops: {
            junior: {
                title: "Automated Web App Dependency & Container Image Scanning",
                desc: "Integrate automatic vulnerability scanning into a web application build pipeline. Detect insecure open-source dependencies and outdated base OS libraries before container images are published to the registry.",
                tech: ["Snyk / Trivy", "Docker", "GitHub Actions", "Container Registry (ECR/ACR)"],
                challenge: "Establish fail-fast thresholds that break the build only when CRITICAL or HIGH vulnerabilities are detected, preventing pipeline fatigue.",
                steps: [
                    "Configure a Snyk test scanner inside a Node.js/Python project build pipeline.",
                    "Write a Dockerfile utilizing minimal distroless or Alpine base images.",
                    "Scan the built container image using Trivy before pushing to the registry.",
                    "Verify the pipeline breaks and reports errors when introducing a library with known CVE exploits."
                ]
            },
            mid: {
                title: "Secure Secret Injection with HashiCorp Vault",
                desc: "Move hardcoded database credentials out of config files and environment variables. Integrate HashiCorp Vault inside a Kubernetes cluster to automatically inject dynamic, short-lived database login credentials directly into application pods via sidecar agents.",
                tech: ["HashiCorp Vault", "Vault K8s Sidecar Agent", "Kubernetes Secrets", "PostgreSQL"],
                challenge: "Manage safe bootstrap token distribution, configure automatic secret lease rotation, and ensure fallback options when Vault is unavailable.",
                steps: [
                    "Deploy HashiCorp Vault in-cluster or set up a cloud-managed Vault instance.",
                    "Enable the Kubernetes authentication method inside Vault.",
                    "Write Vault policies restricting secrets access to specific application service accounts.",
                    "Configure the Vault Agent Injector annotations on application pod deployment manifests.",
                    "Verify the application successfully reads dynamic credentials written to local container memory paths."
                ]
            },
            senior: {
                title: "Zero-Trust Infrastructure Hardening & Runtime Threat Detection",
                desc: "Implement a holistic zero-trust environment on a managed Kubernetes cluster. Apply strict network policies restricting pod-to-pod communication, run containers as non-root with read-only root filesystems, and install runtime scanners to alert on zero-day terminal executions in pods.",
                tech: ["Falco Runtime Security", "Kubernetes NetworkPolicies", "OPA Gatekeeper / Kyverno", "Azure Defender / GuardDuty"],
                challenge: "Fine-tune runtime alerting alerts to filter false positives from normal application routines without dropping critical audit trail alerts.",
                steps: [
                    "Deploy OPA Gatekeeper policies enforcing read-only root filesystems and blocking root container runtimes.",
                    "Write default-deny network security policies, whitelist only required inter-namespace ports.",
                    "Install Falco runtime threat detector to analyze kernel calls inside nodes.",
                    "Simulate a container hijack (e.g., executing a bash shell inside a web frontend container) and verify Falco instantly triggers a Slack/Opsgenie alert."
                ]
            }
        },
        observability: {
            junior: {
                title: "Basic Prometheus & Grafana Dashboard Monitoring",
                desc: "Configure Prometheus scraper rules to read metrics from a node-exporter client. Construct Grafana dashboards to monitor vital virtual machine parameters.",
                tech: ["Prometheus", "Grafana", "Node Exporter", "Docker Compose"],
                challenge: "Define standard dashboard thresholds, configure Grafana alerting channels, and resolve network connectivity issues.",
                steps: [
                    "Boot Prometheus, Node Exporter, and Grafana using Docker Compose.",
                    "Configure Prometheus to scrape metrics from Node Exporter.",
                    "Import standard Linux CPU/Memory dashboards into Grafana.",
                    "Set up an alert threshold (e.g., CPU > 85% for 5 minutes) sending email alerts."
                ]
            },
            mid: {
                title: "Centralized Logging & Alerting with the ELK Stack",
                desc: "Build centralized logging pipelines where all application logs are forwarded, parsed, and indexed for rapid debugging. Define alerts that trigger on sudden spikes in HTTP 5xx responses.",
                tech: ["Elasticsearch", "Logstash", "Kibana", "Filebeat", "APM Monitoring"],
                challenge: "Write grok parse filters to structure unstructured text logs into clean JSON indices, and optimize index retention policies to reduce storage costs.",
                steps: [
                    "Deploy Filebeat sidecars on server nodes to forward files to Logstash.",
                    "Configure Logstash filters to parse HTTP status codes, response times, and timestamps.",
                    "Configure index patterns in Kibana for search queries.",
                    "Establish real-time anomaly alerts triggering slack webhooks on error status spikes."
                ]
            },
            senior: {
                title: "Enterprise Observability with Distributed Tracing & SLO Alerts",
                desc: "Implement distributed tracing across a complex microservice architecture to isolate network bottleneck latency. Establish Service Level Objectives (SLOs) and Error Budgets alerting on budget burn rates.",
                tech: ["OpenTelemetry", "Jaeger / Zipkin", "Prometheus Operator", "Grafana Mimir", "PagerDuty"],
                challenge: "Configure OpenTelemetry context propagation across HTTP boundaries without introducing system overhead, and map multi-tier SLO calculations.",
                steps: [
                    "Instrument microservices using OpenTelemetry libraries to collect trace data.",
                    "Deploy Jaeger collectors to index trace spans.",
                    "Write Prometheus Alertmanager alerts based on multi-window multi-burn-rate SLO dashboards.",
                    "Diagnose performance bottlenecks using trace dependency charts."
                ]
            }
        },
        serverless: {
            junior: {
                title: "Serverless Static Web App with CDN",
                desc: "Host a fast static website using cloud serverless hosting (S3/Azure Blob Storage) backed by a global Content Delivery Network (CDN) with automatic SSL certificates.",
                tech: ["AWS S3 / Azure Storage", "CloudFront / CDN", "ACM (SSL)", "Route 53"],
                challenge: "Ensure correct cache invalidation policies, force HTTP-to-HTTPS redirecting, and configure root-domain redirects.",
                steps: [
                    "Upload site files to an encrypted storage bucket.",
                    "Configure global CDN distributions mapping the storage bucket as origin.",
                    "Request SSL certificates and associate with the custom domain.",
                    "Implement cache invalidation tasks inside build pipelines."
                ]
            },
            mid: {
                title: "Serverless REST API with Secure Database Storage",
                desc: "Deploy a serverless backend API. Requests are handled by function-as-a-service runtimes and stored inside fully managed serverless NoSQL databases.",
                tech: ["AWS Lambda / Azure Functions", "API Gateway", "DynamoDB / CosmosDB", "IAM Policies"],
                challenge: "Configure function network routing to access database resources securely inside VPC zones, optimize cold start latency, and define granular IAM roles.",
                steps: [
                    "Write Lambda serverless routines handling REST actions.",
                    "Provision DynamoDB tables with billing-per-request throughput.",
                    "Configure API Gateway routes with custom authorization guards.",
                    "Implement serverless framework scripts to manage environment deployments."
                ]
            },
            senior: {
                title: "Global Multi-Region Active-Active Serverless Architecture",
                desc: "Architect a global-scale serverless SaaS backend active across multiple continents. User queries are dynamically routed to the lowest-latency region. Databases are continuously synchronized in active-active configurations.",
                tech: ["AWS Lambda@Edge / Cloudflare Workers", "DynamoDB Global Tables", "Route53 Latency Routing", "API Gateway WebSockets"],
                challenge: "Solve database collision resolutions across regional replication lag, design idempotent function execution, and minimize synchronization overhead.",
                steps: [
                    "Deploy serverless Lambda handlers across multiple regions.",
                    "Configure DynamoDB Global Tables with replication in EU, US, and AP regions.",
                    "Set up Route 53 GSLB latency-based DNS records.",
                    "Deploy Cloudflare Workers to handle edge cache decryptions and custom redirects.",
                    "Verify cross-region database data synchronization."
                ]
            }
        }
    };

    /* ==========================================================================
       AI IDEA GENERATOR ENGINE
       ========================================================================== */

    const generateIdeaBtn = document.getElementById('generate-idea-btn');
    const ideaCategorySelect = document.getElementById('idea-category');
    const ideaCloudSelect = document.getElementById('idea-cloud');
    const complexityBtns = document.querySelectorAll('.complexity-btn');

    const ideaOutputPlaceholder = document.getElementById('idea-output-placeholder');
    const ideaOutputLoading = document.getElementById('idea-output-loading');
    const ideaOutputContent = document.getElementById('idea-output-content');
    const ideaLoadingLogs = document.getElementById('idea-loading-logs');

    const ideaTitle = document.getElementById('idea-title');
    const ideaDesc = document.getElementById('idea-desc');
    const ideaChallenge = document.getElementById('idea-challenge');
    const ideaTechList = document.getElementById('idea-tech-list');
    const ideaStepsList = document.getElementById('idea-steps-list');
    
    const ideaBadgeComplexity = document.getElementById('idea-badge-complexity');
    const ideaBadgeCloud = document.getElementById('idea-badge-cloud');

    const copyIdeaBtn = document.getElementById('copy-idea-btn');
    const discussIdeaBtn = document.getElementById('discuss-idea-btn');

    let selectedComplexity = 'junior';

    // Complexity selection handler
    complexityBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            complexityBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedComplexity = btn.getAttribute('data-complexity');
        });
    });

    // Generator logic
    if (generateIdeaBtn) {
        generateIdeaBtn.addEventListener('click', async () => {
            const category = ideaCategorySelect.value;
            const cloud = ideaCloudSelect.value;

            // Reset view to loading
            if (ideaOutputPlaceholder) ideaOutputPlaceholder.classList.add('hidden');
            if (ideaOutputContent) ideaOutputContent.classList.add('hidden');
            if (ideaOutputLoading) ideaOutputLoading.classList.remove('hidden');

            // Simulate AI compiler logs
            if (ideaLoadingLogs) {
                ideaLoadingLogs.innerHTML = '';
                const logs = [
                    "// Connecting to DevOps AI Logic Engine...",
                    `// Fetching blueprint template for category: ${category}...`,
                    `// Resolving cloud services for provider: ${cloud.toUpperCase()}...`,
                    "// Inspecting security standards and CIS benchmark rules...",
                    "// Compiling modular IaC configurations...",
                    "// Analyzing observability telemetry stack...",
                    "// Blueprint compiled successfully!"
                ];

                for (const log of logs) {
                    const logLine = document.createElement('p');
                    logLine.textContent = log;
                    if (log.includes('successfully')) {
                        logLine.className = 'text-success';
                    } else if (log.includes('Resolving') || log.includes('Fetching')) {
                        logLine.className = 'text-accent';
                    }
                    ideaLoadingLogs.appendChild(logLine);
                    ideaLoadingLogs.scrollTop = ideaLoadingLogs.scrollHeight;
                    await new Promise(r => setTimeout(r, 450));
                }
            }

            // Retrieve data
            const template = IDEA_DATABASE[category][selectedComplexity];
            const mapping = TOOL_MAPPING[cloud];

            // Setup display text
            const cloudLabel = ideaCloudSelect.options[ideaCloudSelect.selectedIndex].text;
            const complexityLabel = selectedComplexity.charAt(0).toUpperCase() + selectedComplexity.slice(1);

            let title = template.title;
            let desc = template.desc;
            let challenge = template.challenge;
            let tech = [...template.tech];
            let steps = [...template.steps];

            // Perform dynamic word replacements to specialize for the cloud provider
            if (cloud === 'aws') {
                title = `AWS-Native: ${title}`;
                desc = desc.replace(/cloud serverless hosting \(S3\/Azure Blob Storage\)/g, "AWS S3 serverless bucket hosting");
                desc = desc.replace(/cloud platforms/g, "Amazon Web Services");
                desc = desc.replace(/virtual private cloud networking/g, "AWS Virtual Private Cloud (VPC) subnets");
                desc = desc.replace(/managed Kubernetes/g, "Amazon Elastic Kubernetes Service (EKS)");
            } else if (cloud === 'azure') {
                title = `Azure-Native: ${title}`;
                desc = desc.replace(/cloud serverless hosting \(S3\/Azure Blob Storage\)/g, "Azure Blob Storage static web hosting");
                desc = desc.replace(/cloud platforms/g, "Microsoft Azure cloud environment");
                desc = desc.replace(/virtual private cloud networking/g, "Azure Virtual Network (VNet) subnets");
                desc = desc.replace(/managed Kubernetes/g, "Azure Kubernetes Service (AKS)");
            } else if (cloud === 'gcp') {
                title = `GCP-Native: ${title}`;
                desc = desc.replace(/cloud serverless hosting \(S3\/Azure Blob Storage\)/g, "Google Cloud Storage static hosting");
                desc = desc.replace(/cloud platforms/g, "Google Cloud Platform");
                desc = desc.replace(/virtual private cloud networking/g, "GCP VPC network peering");
                desc = desc.replace(/managed Kubernetes/g, "Google Kubernetes Engine (GKE)");
            } else {
                title = `Multi-Cloud: ${title}`;
                desc = desc.replace(/cloud serverless hosting \(S3\/Azure Blob Storage\)/g, "Hybrid AWS S3 and Azure Blob hosting");
            }

            // Swap technology stack tags
            tech = tech.map(item => {
                if (item === "Kubernetes") return mapping.k8s;
                if (item === "Managed Kubernetes (AKS/EKS)") return mapping.k8s;
                if (item === "Cloud Networking (VPC/VNet)") return mapping.vpc;
                if (item === "PostgreSQL") return mapping.db;
                return item;
            });

            // Set content in DOM
            if (ideaTitle) ideaTitle.textContent = title;
            if (ideaDesc) ideaDesc.textContent = desc;
            if (ideaChallenge) ideaChallenge.textContent = challenge;
            
            if (ideaBadgeComplexity) {
                ideaBadgeComplexity.textContent = complexityLabel;
                ideaBadgeComplexity.className = `idea-badge complexity-${selectedComplexity}`;
            }
            if (ideaBadgeCloud) ideaBadgeCloud.textContent = cloud.toUpperCase();

            // Tech Stack list
            if (ideaTechList) {
                ideaTechList.innerHTML = '';
                tech.forEach(t => {
                    const li = document.createElement('li');
                    li.textContent = t;
                    ideaTechList.appendChild(li);
                });
            }

            // Steps list
            if (ideaStepsList) {
                ideaStepsList.innerHTML = '';
                steps.forEach(s => {
                    const li = document.createElement('li');
                    li.textContent = s;
                    ideaStepsList.appendChild(li);
                });
            }

            // Toggle view to output
            if (ideaOutputLoading) ideaOutputLoading.classList.add('hidden');
            if (ideaOutputContent) ideaOutputContent.classList.remove('hidden');
        });
    }

    // Copy to clipboard
    if (copyIdeaBtn) {
        copyIdeaBtn.addEventListener('click', () => {
            const title = ideaTitle.textContent;
            const desc = ideaDesc.textContent;
            const challenge = ideaChallenge.textContent;
            const tech = Array.from(ideaTechList.querySelectorAll('li')).map(li => li.textContent).join(', ');
            const steps = Array.from(ideaStepsList.querySelectorAll('li')).map((li, idx) => `${idx + 1}. ${li.textContent}`).join('\n');

            const text = `DEVSECOPS BLUEPRINT: ${title}
Complexity: ${ideaBadgeComplexity.textContent} | Cloud: ${ideaBadgeCloud.textContent}

OVERVIEW:
${desc}

CORE CHALLENGE:
${challenge}

TECH STACK:
${tech}

IMPLEMENTATION PATH:
${steps}
`;

            navigator.clipboard.writeText(text).then(() => {
                const originalText = copyIdeaBtn.innerHTML;
                copyIdeaBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Copied!';
                setTimeout(() => {
                    copyIdeaBtn.innerHTML = originalText;
                }, 2000);
            });
        });
    }

    // Discuss blueprint (takes user to contact form)
    if (discussIdeaBtn) {
        discussIdeaBtn.addEventListener('click', () => {
            const prefillMsg = `Hi Vinay, I generated the DevOps blueprint: "${ideaTitle.textContent}" inside your AI Idea Generator. I'd love to discuss implementing this solution.`;
            localStorage.setItem('contactPrefillMsg', prefillMsg);
            window.location.href = 'index.html#contact';
        });
    }

    /* ==========================================================================
       VIRAL TOPIC GENERATOR ENGINE
       ========================================================================== */

    const VIRAL_DATABASE = {
        k8s: {
            debate: {
                title: "Is Kubernetes becoming too bloated for 90% of companies?",
                hook: "🔥 Hot Take: 90% of companies running Kubernetes don't actually need it.\n\nThey need a simple PaaS. But they build a massive cluster anyway.",
                body: "Here is what happens:\n\n1. Company starts with 2 microservices.\n2. Engineer reads about GKE/EKS and Istio mesh.\n3. Six months later: they are spending $5k/month on cluster overhead, ingress configurations, and debugging DNS route loops.\n\nAll for an app that gets 100 requests a day.\n\nKubernetes is a brilliant tool. But it was designed for Google-scale engineering, not a 5-person startup.",
                cta: "Do you think K8s has become the default choice too quickly? Or is it always worth it for the day-two scaling?",
                tags: "#Kubernetes #DevOps #CloudArchitecture #PlatformEngineering"
            },
            story: {
                title: "How a single replica configuration cost a startup $12,000",
                hook: "📉 A single YAML typo cost a client $12,000 in less than 72 hours.\n\nHere is how one missing line of Kubernetes config caused an infrastructure nightmare.",
                body: "We were auditing an early-stage SaaS platform.\n\nThey had deployed a node-heavy API service. But they forgot to specify:\n1. Resource limits (`resources.limits.cpu`)\n2. Horizontal Pod Autoscaler (HPA) boundaries\n\nA memory leak in their application code triggered a slow drain. Instead of restarting the pod, Kubernetes nodes kept spinning up new node instances to handle the resource request.\n\nThe cluster scaled from 3 nodes to 45 nodes overnight. \n\nWe fixed it by defining tight resource limits and namespace quotas in under 10 minutes.",
                cta: "What is the most expensive mistake you've seen in a Kubernetes YAML?",
                tags: "#Kubernetes #CloudComputing #AWS #SRE"
            },
            value: {
                title: "5 Kubernetes commands that will save you hours of debugging",
                hook: "💡 Kubernetes debugging doesn't have to be a guessing game.\n\nHere are 5 commands every cloud engineer needs to bookmark today.",
                body: "1. View event logs chronologically:\n`kubectl get events --sort-by='.metadata.creationTimestamp'`\n\n2. Stream logs from all pods with a specific label:\n`kubectl logs -l app=nginx --all-containers=true -f`\n\n3. Temporarily port-forward to a database service to run local queries:\n`kubectl port-forward svc/postgres-db 5432:5432`\n\n4. Force-restart a deployment instantly (zero-downtime rolling restart):\n`kubectl rollout restart deployment/web-api`\n\n5. Get a YAML printout of a running pod to check runtime limits:\n`kubectl get pod web-pod-xyz -o yaml`",
                cta: "Which kubectl command is your absolute lifesaver?",
                tags: "#Kubernetes #PlatformOps #CloudNative #DevOpsTools"
            }
        },
        iac: {
            debate: {
                title: "Manual changes in the cloud console should be disabled in production",
                hook: "🚫 If you are still editing firewall rules or creating VM databases manually in the cloud console, stop.\n\nGitOps and Terraform are not 'nice-to-haves'. They are mandatory.",
                body: "Console click-ops is the number one cause of:\n\n- Configuration drift (Staging doesn't match Production)\n- Orphaned resources billing thousands of dollars\n- Security vulnerabilities introduced by tired engineers at 3 AM\n\nIf it is not written in Terraform, it does not exist. Period.",
                cta: "Should console modification permissions be completely revoked in prod accounts? Or do you support breaking glass in emergencies?",
                tags: "#Terraform #InfrastructureAsCode #GitOps #AWS"
            },
            story: {
                title: "Debugging the nightmare of Terraform state locking conflicts",
                hook: "🧩 Two engineers. One Terraform state. A missing lock file.\n\nHere is how we resolved a state drift that blocked a team for two days.",
                body: "A developer applied a terraform plan locally. At the exact same time, a CI/CD runner triggered a deployment in the background.\n\nBecause they had configured local state instead of a remote state bucket with locking, both runs modified resources simultaneously.\n\nThe result? Cloud resources were created, but the state metadata became corrupt. Resources existed in AWS but Terraform lost track of them.\n\nWe fixed it by creating an S3 remote backend with DynamoDB locking, running import statements for the drifted resources, and syncing the state trees.",
                cta: "What is your best tip for managing state files in large teams?",
                tags: "#Terraform #CloudInfrastructure #DevOpsIssues #PlatformEngineering"
            },
            value: {
                title: "3 Terraform best practices to prevent configuration drift",
                hook: "🛡️ Stop writing flat, unorganized Terraform files.\n\nHere are 3 modular conventions that keep your infrastructure audits clean.",
                body: "1. Enforce strict Remote State Locking:\nAlways lock states using AWS DynamoDB, GCP Storage Locks, or Azure Blob Storage leases.\n\n2. Use granular Variables and Output Outputs:\nNever hardcode IDs or IPs. Use dynamic datasources and module cross-references.\n\n3. Run validation checks in CI/CD:\nImplement TFLint and TFSec scans on every pull request to catch standard violations before running an apply.",
                cta: "What Terraform rule is non-negotiable on your team?",
                tags: "#Terraform #IaC #CloudSecurity #DevOpsBestPractices"
            }
        },
        sre: {
            debate: {
                title: "Alert fatigue is killing developer productivity",
                hook: "🚨 If your engineering team receives 50+ Slack alerts a day, your monitoring is broken.\n\nYou don't have 'great observability'. You have noise.",
                body: "Alert fatigue leads to developers ignoring warning channels. Then, when a real, critical database outage happens, it is missed.\n\nAlert on symptoms that affect customers (SLOs), not causes (CPU spikes).\n\nIf an alert doesn't require immediate, actionable intervention, it should be a warning in a daily report, not a high-priority page.",
                cta: "How does your team keep the alert channels clean and actionable?",
                tags: "#SRE #SiteReliability #Observability #Prometheus #Alerting"
            },
            story: {
                title: "The 3 AM post-mortem: When an unexpired SSL cert took down a billing portal",
                hook: "⏰ It was 3:14 AM. Our main client's billing portal threw a 502 Bad Gateway.\n\nHere is how a misconfigured ingress certificate took us offline.",
                body: "The SSL certificate was successfully auto-renewed by Let's Encrypt in the backend storage. \n\nHowever, the ingress controller (Nginx) was caching the certificate in memory. Because the controller pod had been running uninterrupted for 120 days, it did not reload the certificate files from disk.\n\nWe diagnosed the expired handshake, performed a rolling restart on the ingress deployment, and added a automated HUP signal hook to the cert-manager lifecycle.",
                cta: "What is the weirdest cause of a downtime you have ever resolved?",
                tags: "#SRE #PostMortem #SystemArchitecture #Kubernetes"
            },
            value: {
                title: "The SRE Cheat Sheet: Golden signals you must monitor",
                hook: "📊 Observability is not just collecting metrics. It is collecting the *right* metrics.\n\nHere are the 4 Golden Signals of SRE you should monitor.",
                body: "1. Latency:\nThe time it takes to service a request. (Measure 95th and 99th percentiles, not averages).\n\n2. Traffic:\nA measure of demand (HTTP requests/sec or network I/O).\n\n3. Errors:\nThe rate of requests that fail (HTTP 5xx responses or database timeouts).\n\n4. Saturation:\nHow full your system is (memory consumption, disk queue depth, thread pool limits).",
                cta: "Which of the four signals is the hardest to measure accurately in your stack?",
                tags: "#SRE #Observability #Grafana #MonitoringMetrics"
            }
        },
        career: {
            debate: {
                title: "DevOps is a role, not just a title",
                hook: "💼 Why are companies hiring 'DevOps Engineers' and just making them build Jenkins pipelines all day?\n\nThat is not DevOps. That is just build engineering.",
                body: "DevOps was created to break down silos between development and operations. \n\nBut many organizations just created a new 'DevOps team', adding another silo in the middle. Developers write code, throw it over the wall, and DevOps engineers try to write YAML files to fix it.\n\nDevOps is a culture of shared responsibility, automated feedback loops, and self-service platform tools.",
                cta: "Are 'DevOps teams' a symptom of broken organization cultures? Let's discuss.",
                tags: "#DevOpsCulture #SoftwareEngineering #TechManagement #PlatformOps"
            },
            story: {
                title: "From Developer to Lead DevOps Architect: A 10-year transition",
                hook: "🚀 I spent years writing software code before shifting entirely to platform infrastructure.\n\nHere is why that transition made me a 10x better cloud architect.",
                body: "When you understand application runtime, thread safety, and API routing, you build better platforms. You don't build platforms that just satisfy network security, you build systems that developers actually want to deploy on.\n\nSelf-service platform tools (IDPs) are the future of DevOps.",
                cta: "Did you start your tech career in development or operations?",
                tags: "#DevOpsCareer #SoftwareEngineer #CloudArchitect #CareerAdvice"
            },
            value: {
                title: "How to stand out as a DevOps Candidate in 2026",
                hook: "📈 The job market is highly competitive. Standard certification badges aren't enough anymore.\n\nHere are 3 portfolio projects that will get you hired instantly.",
                body: "1. Build a complete GitOps Repo:\nHost a public GitHub repository demonstrating ArgoCD configurations, sealed secrets, and modular ingress setups.\n\n2. Write a Custom Terraform Provider/Module:\nDon't just use public modules. Write a robust module enforcing CIS controls, security scanning, and unit-tested Terratests.\n\n3. Create an SRE Incident Playground:\nCreate a repository that intentionally breaks a Kubernetes cluster (injecting network latency or memory leaks) and build a Grafana dashboard to track and alert on it.",
                cta: "What project are you currently building to showcase your skills?",
                tags: "#DevOpsPortfolio #CloudEngineer #JobSearch #TechCareers"
            }
        },
        ai: {
            debate: {
                title: "Why AI Coding Assistants fail on complex infrastructure tasks",
                hook: "🤖 AI can write a simple Python script in 5 seconds.\n\nBut when a Terraform apply breaks or a Kubernetes ingress controller loops, AI fails.",
                body: "AI models lack contextual awareness of real-world clouds. They don't know that: \n\n- The subnet CIDR blocks overlap in your VPC\n- The routing table is missing a route to the NAT Gateway\n- An IAM policy boundary blocks the STS role\n\nAI gives generic solutions based on documentation, not the nuanced runtime state of your active cloud environment.",
                cta: "Have you ever been misled by a coding assistant on a cloud bug? Tell me your story.",
                tags: "#ArtificialIntelligence #CloudComputing #TerraformErrors #PlatformEngineering"
            },
            story: {
                title: "How I spent 6 hours correcting an AI-generated Terraform plan",
                hook: "🤦‍♂️ A startup founder tried to deploy a multi-region RDS setup using AI-generated Terraform.\n\nIt took 15 minutes to generate. It took 6 hours to correct the drift.",
                body: "The AI script suggested a flat layout with hardcoded credentials and omitted the subnet association groups. \n\nWhen applied, AWS provisioned the databases in public subnets with open access rules. The state was unversioned and committed to the local workspace.\n\nWe had to import the databases into a secure private subnet module, rebuild the state references, and set up HashiCorp Vault to rotation keys.",
                cta: "Has an AI-generated script ever broken your staging/production environments?",
                tags: "#DevOpsStruggles #Terraform #AWSCloud #InfrastructureErrors"
            },
            value: {
                title: "How to use AI assistants safely for cloud infrastructure tasks",
                hook: "🛠️ AI is a great coding partner. But it is a terrible cloud administrator.\n\nHere are 3 rules to protect your cloud infrastructure from AI errors.",
                body: "1. Never run code blindly:\nAlways verify the resources in a dry-run plan (`terraform plan` / `kubectl diff`) before running an apply.\n\n2. Scan generated code:\nRun static analysis tools (TFLint, tfsec, Trivy) on all AI-generated manifests before committing to Git.\n\n3. Ask AI to explain the warnings:\nInstead of asking AI to write the script, ask it to explain the error logs or trace loops. Use it to diagnose, not to admin.",
                cta: "What is your main rule when using AI coding assistants?",
                tags: "#AICoding #CloudOps #SystemAdministration #PlatformDesign"
            }
        }
    };

    const generateViralBtn = document.getElementById('generate-viral-btn');
    const viralTopicSelect = document.getElementById('viral-topic');
    const viralToneBtns = document.querySelectorAll('.viral-tone-btn');

    const viralOutputPlaceholder = document.getElementById('viral-output-placeholder');
    const viralOutputLoading = document.getElementById('viral-output-loading');
    const viralOutputContent = document.getElementById('viral-output-content');
    const viralLoadingLogs = document.getElementById('viral-loading-logs');

    const viralTitleOutput = document.getElementById('viral-suggested-title');
    const viralVisualConcept = document.getElementById('viral-visual-concept');
    const viralHookAngle = document.getElementById('viral-hook-angle');
    const viralTagsList = document.getElementById('viral-tags-list');
    const viralScoreNumber = document.getElementById('viral-score-number');
    const viralScoreBarFill = document.getElementById('viral-score-bar-fill');

    const viralPostText = document.getElementById('viral-post-text');
    const viralBadgeStyle = document.getElementById('viral-badge-style');
    const viralBadgeTopic = document.getElementById('viral-badge-topic');

    const copyViralBtn = document.getElementById('copy-viral-btn');
    const discussViralBtn = document.getElementById('discuss-viral-btn');

    let selectedViralTone = 'debate';

    // Tone button listeners
    viralToneBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            viralToneBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            selectedViralTone = btn.getAttribute('data-tone');
        });
    });

    // Viral Generator Trigger
    if (generateViralBtn) {
        generateViralBtn.addEventListener('click', async () => {
            const topic = viralTopicSelect.value;
            const keywordInput = document.getElementById('viral-keyword');
            const customKeyword = keywordInput ? keywordInput.value.trim() : '';

            // Reset view to loading
            if (viralOutputPlaceholder) viralOutputPlaceholder.classList.add('hidden');
            if (viralOutputContent) viralOutputContent.classList.add('hidden');
            if (viralOutputLoading) viralOutputLoading.classList.remove('hidden');

            // Reset score bar
            if (viralScoreBarFill) viralScoreBarFill.style.width = '0%';

            // Simulate Compiler logs
            if (viralLoadingLogs) {
                viralLoadingLogs.innerHTML = '';
                const logs = [
                    "// Triggering viral indexing engine...",
                    `// Fetching high-performance copy layouts for subject: ${topic.toUpperCase()}...`,
                    `// Applying writing frameworks for tone: ${selectedViralTone.toUpperCase()}...`,
                    "// Analyzing developer audience CTR triggers...",
                    "// Structuring copy breaks and emojis...",
                    "// Content generation complete!"
                ];

                for (const log of logs) {
                    const logLine = document.createElement('p');
                    logLine.textContent = log;
                    if (log.includes('complete')) {
                        logLine.className = 'text-success';
                    } else if (log.includes('Applying') || log.includes('Fetching')) {
                        logLine.className = 'text-accent';
                    }
                    viralLoadingLogs.appendChild(logLine);
                    viralLoadingLogs.scrollTop = viralLoadingLogs.scrollHeight;
                    await new Promise(r => setTimeout(r, 400));
                }
            }

            // Retrieve data
            const post = VIRAL_DATABASE[topic][selectedViralTone];
            const topicLabel = viralTopicSelect.options[viralTopicSelect.selectedIndex].text.split(',')[0];
            const toneLabel = selectedViralTone === 'debate' ? 'Debate Hook' : (selectedViralTone === 'story' ? 'Case Study' : 'Value Bomb');

            // Helper to dynamically replace words based on custom keyword
            const topicWord = customKeyword ? customKeyword : topicLabel;
            function specializeText(text, topicKey, word) {
                if (!text) return "";
                let res = text;
                if (topicKey === 'k8s') {
                    res = res.replace(/Kubernetes/g, word).replace(/Kubectl/gi, `management CLI for ${word}`).replace(/K8s/g, word);
                } else if (topicKey === 'iac') {
                    res = res.replace(/Infrastructure as Code/gi, word).replace(/Terraform/g, word);
                } else if (topicKey === 'sre') {
                    res = res.replace(/Observability/gi, word).replace(/SRE/g, word);
                } else if (topicKey === 'career') {
                    res = res.replace(/DevOps/g, word).replace(/Platform Engineering/gi, word);
                } else if (topicKey === 'ai') {
                    res = res.replace(/AI Coding Assistants/gi, word).replace(/AI/g, word);
                }
                return res;
            }

            const title = specializeText(post.title, topic, topicWord);
            const hook = specializeText(post.hook, topic, topicWord);
            const body = specializeText(post.body, topic, topicWord);
            const cta = specializeText(post.cta, topic, topicWord);

            // Compute Virality Score
            const baseScore = selectedViralTone === 'debate' ? 93 : (selectedViralTone === 'story' ? 90 : 88);
            const randomOffset = Math.floor((Math.sin(topicWord.length) + 1) * 5); // stable offset
            const score = Math.min(baseScore + randomOffset, 99);

            // Generate thumbnail visual concept
            function generateThumbnailConcept(topicKey, keyword) {
                const concepts = {
                    k8s: `A high-contrast visual showing a massive shipping container ship tip over in a narrow canal, with a red glowing overlay of "${keyword}" in block capitals.`,
                    iac: `Split-screen design: Left side shows clean automated code, right side shows a server rack literally on fire with a large yellow caution symbol and text "drift warning".`,
                    sre: `A dark interface displaying a 3:00 AM clock glowing neon red, with a pager displaying alerts, and a background line graph suddenly dropping to zero.`,
                    career: `A developer's desk showing three screens: one with a high salary offer, one with an empty coffee cup, and one showing burnout meters.`,
                    ai: `A robot hand typing on a laptop next to a human hand, with a green checkmark on the human side and a red warning indicator on the robot side.`
                };
                return concepts[topicKey] || `A clean slate card with neon highlights showing a server rack and the text "${keyword}".`;
            }
            const visualConcept = generateThumbnailConcept(topic, topicWord);

            // Get Hook Angle Explanation
            function getHookAngleExplanation(tone, word) {
                const explanations = {
                    debate: `This angle leverages **Contrarian Friction**. By challenging the default consensus surrounding ${word}, it instantly triggers debate and drives comments, which boosts platform algorithm visibility.`,
                    story: `This angle uses **Vivid Storytelling**. Sharing a specific, high-cost disaster and its fast resolution builds massive credibility and empathy, keeping readers hooked till the final line.`,
                    value: `This angle leverages **Practical Utility**. Presenting immediate, actionable cheat sheets or rules establishes you as an authority and encourages users to save the post for future reference.`
                };
                return explanations[tone] || `An attention-grabbing angle designed to hook tech professionals.`;
            }
            const hookAngle = getHookAngleExplanation(selectedViralTone, topicWord);

            // Set content in DOM
            if (viralTitleOutput) viralTitleOutput.textContent = title;
            if (viralBadgeStyle) viralBadgeStyle.textContent = toneLabel;
            if (viralBadgeTopic) viralBadgeTopic.textContent = topicWord;
            if (viralVisualConcept) viralVisualConcept.textContent = visualConcept;
            if (viralHookAngle) viralHookAngle.innerHTML = hookAngle;

            // Set tags
            const tags = post.tags.split(' ');
            if (viralTagsList) {
                viralTagsList.innerHTML = '';
                tags.forEach(t => {
                    const li = document.createElement('li');
                    li.textContent = t;
                    viralTagsList.appendChild(li);
                });
            }

            // Set Virality Score Text and Trigger Animation
            if (viralScoreNumber) viralScoreNumber.textContent = `${score}%`;
            setTimeout(() => {
                if (viralScoreBarFill) viralScoreBarFill.style.width = `${score}%`;
            }, 100);

            // Format full copy-paste post
            if (viralPostText) {
                const formattedText = `${hook}\n\n${body}\n\n${cta}\n\n${post.tags}`;
                viralPostText.innerHTML = formattedText.replace(/\n/g, '<br>');
            }

            // Toggle view to output
            if (viralOutputLoading) viralOutputLoading.classList.add('hidden');
            if (viralOutputContent) viralOutputContent.classList.remove('hidden');
        });
    }

    // Copy viral post to clipboard
    if (copyViralBtn) {
        copyViralBtn.addEventListener('click', () => {
            const rawHTML = viralPostText.innerHTML;
            const cleanText = rawHTML.replace(/<br>/g, '\n').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>');

            const fullContent = `RECOMMENDED TITLE: ${viralTitleOutput.textContent}
THUMBNAIL CONCEPT: ${viralVisualConcept.textContent}
VIRALITY SCORE: ${viralScoreNumber.textContent}

--------------------------------------------------
POST DRAFT:
--------------------------------------------------
${cleanText}
`;

            navigator.clipboard.writeText(fullContent).then(() => {
                const originalText = copyViralBtn.innerHTML;
                copyViralBtn.innerHTML = '<i class="fa-solid fa-circle-check"></i> Copied!';
                setTimeout(() => {
                    copyViralBtn.innerHTML = originalText;
                }, 2000);
            });
        });
    }

    // Discuss viral post (takes user to contact form)
    if (discussViralBtn) {
        discussViralBtn.addEventListener('click', () => {
            const prefillMsg = `Hi Vinay, I generated the viral post concept: "${viralTitleOutput.textContent}" inside your Viral Tech Topic Generator. I'd love to chat about DevOps content collaboration, platform sharing, or write a guest feature.`;
            localStorage.setItem('contactPrefillMsg', prefillMsg);
            window.location.href = 'index.html#contact';
        });
    }

});
