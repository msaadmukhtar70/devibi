// lib/services.js

// SEO-optimized service descriptions with human-centered copy
// Each service is crafted to rank well and convert visitors into customers

export const ALL_SERVICES = [
  {
    slug: "mobile-app-design",
    title: "Mobile App Design - Native iOS & Android User Experiences",
    headline: "Design intuitive mobile experiences that feel native to each platform and delight users",
    heroImage: "/assets/img_placeholder/th-1/mobile-app-development-hero.jpg",
    heroAlt: "Mobile app interface designs showing iOS and Android platform-specific patterns and interactions",
    deliverablesImage: "/assets/img_placeholder/th-1/mobile-app-development-main.jpg",
    deliverablesAlt: "Mobile app development deliverables including wireframes, user flows, and high-fidelity prototypes.",
    summary:
      "Mobile users expect apps that feel natural and responsive on their device. We design mobile experiences that follow platform conventions while maintaining your brand identity, ensuring excellent usability, App Store approval, and user satisfaction that drives retention and reviews.",
    facts: [
      { k: "Design Process", v: "3–6 weeks for complete mobile design" },
      { k: "Platform Coverage", v: "iOS and Android native patterns" },
      { k: "Design Standards", v: "Platform guidelines compliance" },
      { k: "Best for", v: "Consumer and B2B mobile applications" }
    ],
    chips: ["iOS Human Interface Guidelines", "Android Material Design", "Design Tokens", "Platform Native"],
    badges: ["App Store Ready", "Platform Optimized"],
    footerBadge: "Native Feel",
    technologies: ["Figma", "iOS Design Patterns", "Android Design System", "Prototyping"],
    challenges: [
      {
        title: "Apps feel generic and don't follow platform conventions",
        copy: "We design with platform-specific patterns that make your app feel native and intuitive to iOS and Android users.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg"
      },
      {
        title: "Complex features are difficult to use on small screens",
        copy: "Mobile-first design approach simplifies complex workflows for touch interfaces and limited screen real estate.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg"
      },
      {
        title: "Inconsistent experience across different device sizes",
        copy: "Responsive design systems ensure your app works beautifully on phones, tablets, and different screen densities.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg"
      }
    ],
    useCases: [
      { title: "Consumer mobile app design for App Store success", copy: "Create engaging user experiences that drive downloads, positive reviews, and long-term user retention." },
      { title: "B2B mobile tools for field workers and sales teams", copy: "Design productivity apps that work reliably in various environments and support business workflows." },
      { title: "Companion apps for existing web platforms", copy: "Extend your web application to mobile with optimized workflows for on-the-go usage." }
    ],
    process: [
      { step: 1, title: "User flow planning and platform analysis", items: ["Navigation patterns and user state management strategies", "Platform-specific interaction design and gesture optimization", "Device capability analysis and feature prioritization"] },
      { step: 2, title: "Platform pattern implementation", items: ["Native component usage and platform-specific interactions", "iOS Human Interface Guidelines and Android Material Design compliance", "Accessibility features and screen reader optimization"] },
      { step: 3, title: "Screen design and user journey optimization", items: ["Complete user journey interfaces with loading and error states", "Responsive design for different screen sizes and orientations", "Micro-interactions and animation specifications"] },
      { step: 4, title: "Developer specifications and asset preparation", items: ["Asset export and icon preparation for multiple densities", "Animation specifications and interaction documentation", "Implementation guidelines and platform-specific notes"] }
    ],
    deliverablesGroups: [
      {
        title: "Mobile Design System",
        items: [
          "Platform-optimized screen designs for iOS and Android",
          "Design tokens and component specifications",
          "Icon sets and imagery optimized for mobile devices"
        ]
      },
      {
        title: "Implementation Package",
        items: [
          "Developer handoff documentation with platform-specific notes",
          "Asset exports in all required formats and densities",
          "Animation and micro-interaction specifications"
        ]
      },
      {
        title: "App Store Optimization",
        wide: true,
        items: [
          "App Store screenshots and marketing assets",
          "User onboarding flow optimization for first-time users",
          "App icon design and branding guidelines for mobile platforms"
        ]
      }
    ],
    timelineNote: "Complete mobile app design typically delivered within 3-6 weeks including platform-specific optimizations.",
    benefits: [
      { title: "Higher App Store approval rates", copy: "Platform-compliant designs that follow Apple and Google guidelines reduce rejection risk and speed approval." },
      { title: "Better user engagement and retention", copy: "Native-feeling interfaces increase user satisfaction and long-term app usage." },
      { title: "Reduced development time", copy: "Comprehensive specifications and asset preparation accelerate developer implementation." }
    ],
    faqs: [
      { q: "Do you design for both iOS and Android or just one platform?", a: "We design for both platforms with platform-specific optimizations while maintaining brand consistency across devices." },
      { q: "Can you help with App Store optimization and marketing assets?", a: "Yes, we create App Store screenshots, icons, and marketing materials optimized for discovery and conversion." }
    ],
    approach: [
      { title: "Platform native first", desc: "Every design decision respects platform conventions while maintaining your unique brand identity.", delay: "0.05" },
      { title: "Touch-optimized interactions", desc: "All interface elements are designed for finger navigation with appropriate sizing and spacing.", delay: "0.1" },
      { title: "Performance conscious design", desc: "Visual designs account for battery life, data usage, and device performance limitations.", delay: "0.3" }
    ]
  },

  {
    slug: "web-development",
    title: "Web Development Services - Modern SaaS & Dashboard Applications",
    headline: "Build scalable web applications with modern architecture and enterprise-grade reliability",
    heroImage: "/assets/img_placeholder/th-1/web-development-hero.jpg",
    heroAlt: "Developer working on clean, well-structured web application code with automated testing",
    deliverablesImage: "/assets/img_placeholder/th-1/web-development-main.jpg",
    deliverablesAlt: "Web development deliverables including architecture diagrams, code samples, and testing reports.",
    summary:
      "Transform designs into robust web applications that can scale with your business growth. We build SaaS platforms, admin dashboards, and customer portals with automated testing, performance monitoring, security best practices, and operational excellence built in from the foundation.",
    facts: [
      { k: "Development Approach", v: "Timeline varies based on application complexity" },
      { k: "Architecture", v: "Modern full-stack with TypeScript" },
      { k: "Quality Standards", v: "Enterprise-grade testing and monitoring" },
      { k: "Best for", v: "SaaS platforms and business applications" }
    ],
    chips: ["Next.js Full-Stack", "Node.js Backend", "PostgreSQL Database", "TypeScript"],
    badges: ["Enterprise Quality", "Scalable Architecture"],
    footerBadge: "Production Grade",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "TypeScript", "CI/CD"],
    challenges: [
      {
        title: "Applications break under real user load and data volume",
        copy: "We build with scalability in mind, using proven architectures and performance optimization techniques from day one.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg"
      },
      {
        title: "Security vulnerabilities expose customer data and business risk",
        copy: "Security best practices, authentication systems, and data protection are built into every layer of the application.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg"
      },
      {
        title: "Poor code quality slows future development",
        copy: "Clean architecture, comprehensive testing, and code review processes maintain development velocity as features grow.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg"
      }
    ],
    useCases: [
      { title: "SaaS platform development for customer-facing applications", copy: "Build reliable platforms that customers depend on for their business operations with uptime guarantees." },
      { title: "Admin dashboard creation for business operations", copy: "Create powerful tools that help your team manage customers, data, and business processes efficiently." },
      { title: "Customer portal development for self-service", copy: "Enable customers to manage accounts, access resources, and get support through intuitive web interfaces." }
    ],
    process: [
      { step: 1, title: "Project setup and foundation", items: ["Repository setup with Git best practices and branch protection", "CI/CD pipeline configuration with automated testing and deployment", "Development, staging, and production environment configuration"] },
      { step: 2, title: "Iterative feature development", items: ["User story-driven development with clear acceptance criteria", "Code review process with senior developer oversight", "Regular stakeholder demos and feedback incorporation cycles"] },
      { step: 3, title: "Quality assurance and performance optimization", items: ["Comprehensive automated test suite with unit, integration, and E2E coverage", "Performance optimization including Core Web Vitals and load testing", "Security review with vulnerability scanning and penetration testing"] },
      { step: 4, title: "Production deployment and monitoring", items: ["Staged deployment strategy with rollback procedures", "Monitoring and alerting system setup with performance dashboards", "User documentation, API documentation, and operational runbooks"] }
    ],
    deliverablesGroups: [
      {
        title: "Application Development",
        items: [
          "Production-ready web application with responsive design",
          "User authentication and authorization systems",
          "API development with comprehensive documentation"
        ]
      },
      {
        title: "Quality Assurance",
        items: [
          "Automated test suite with high coverage",
          "Performance monitoring and optimization",
          "Security implementation and compliance documentation"
        ]
      },
      {
        title: "Operations Package",
        wide: true,
        items: [
          "Deployment guides and infrastructure documentation",
          "Monitoring dashboards and alerting systems",
          "User and administrator documentation with training materials"
        ]
      }
    ],
    timelineNote: "Development timeline varies based on feature complexity, integrations, and performance requirements.",
    benefits: [
      { title: "Reliable performance under growth", copy: "Applications built to handle user and data growth without performance degradation or downtime." },
      { title: "Maintainable codebase for long-term success", copy: "Clean architecture and comprehensive testing make adding features and fixing issues faster and safer." },
      { title: "Increase customer lifetime value", copy: "Built-in security practices and compliance documentation support enterprise sales and partnerships." }
    ],
    faqs: [
      { q: "Can you integrate with our existing databases and business systems?", a: "Yes, we specialize in integrating with existing CRMs, databases, payment systems, and third-party APIs." },
      { q: "How do you ensure the application will perform well as we scale?", a: "We use proven scalable architectures, implement performance monitoring from day one, and plan for 10x growth scenarios." }
    ],
    approach: [
      { title: "Architecture for tomorrow", desc: "Every technical decision considers future scaling needs, not just current requirements.", delay: "0.05" },
      { title: "Security from the start", desc: "Security isn't bolted on later—it's designed into every component and API from the beginning.", delay: "0.1" },
      { title: "Monitor everything", desc: "Comprehensive observability helps you understand user behavior and system performance in production.", delay: "0.3" }
    ]
  },

  {
    slug: "product-redesign",
    title: "Product Redesign - Scalable Design Systems & Modern UX Patterns",
    headline: "Transform legacy interfaces with component-based design systems that accelerate development",
    heroImage: "/assets/img_placeholder/th-1/product-redesign-hero.jpg",
    heroAlt: "Before and after comparison showing modern product redesign with improved usability",
    deliverablesImage: "/assets/img_placeholder/th-1/product-redesign-main.jpg",
    deliverablesAlt: "Product redesign deliverables including style guides, component libraries, and user research findings.",
    summary:
      "Don't let outdated product interfaces hurt user experience and slow development velocity. We modernize existing applications with component-based design systems, contemporary UX patterns, and accessibility improvements that make your product competitive and development faster.",
    facts: [
      { k: "Redesign Timeline", v: "6–10 weeks for complete transformation" },
      { k: "System Approach", v: "Component-based design systems" },
      { k: "Standards", v: "WCAG AA accessibility compliance" },
      { k: "Best for", v: "Mature products needing modernization" }
    ],
    chips: ["Design Systems", "Accessibility Compliance", "Component Libraries", "UX Modernization"],
    badges: ["System Approach", "Developer Friendly"],
    footerBadge: "Modern Standards",
    technologies: ["Figma", "Design Tokens", "Component Documentation", "Accessibility Tools"],
    challenges: [
      {
        title: "Inconsistent interface design slows development",
        copy: "Component-based design systems eliminate design debt and enable developers to build features faster with consistent patterns.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg"
      },
      {
        title: "Poor usability hurts customer satisfaction and retention",
        copy: "Modern UX patterns and user research-backed improvements make your product more intuitive and satisfying to use.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg"
      },
      {
        title: "Accessibility issues create legal risk and exclude users",
        copy: "WCAG AA compliance ensures your product is usable by everyone while protecting against accessibility-related legal issues.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg"
      }
    ],
    useCases: [
      { title: "Legacy application modernization", copy: "Update outdated interfaces with modern design patterns that improve user satisfaction and reduce support burden." },
      { title: "Design system creation for growing teams", copy: "Establish consistent design patterns that help design and development teams work more efficiently." },
      { title: "Accessibility compliance for enterprise sales", copy: "Meet enterprise accessibility requirements that unlock large customer opportunities." }
    ],
    process: [
      { step: 1, title: "Current state audit and analysis", items: ["Comprehensive UX heuristic evaluation", "UI consistency and pattern analysis", "User feedback and pain point identification"] },
      { step: 2, title: "Design system foundation creation", items: ["Design tokens and variable system setup", "Component library and interaction patterns", "Accessibility standards and guidelines"] },
      { step: 3, title: "Core application redesign", items: ["Apply new system to key user journeys", "Redesign critical workflows and interfaces", "Validate improvements with user testing"] },
      { step: 4, title: "Developer handoff and documentation", items: ["Component specifications and usage guidelines", "Implementation timeline and migration strategy", "Team training and adoption support"] }
    ],
    deliverablesGroups: [
      {
        title: "Design System Foundation",
        items: [
          "Comprehensive design tokens and variable system",
          "Reusable component library with interaction states",
          "Usage guidelines and best practices documentation"
        ]
      },
      {
        title: "Implementation Package",
        wide: true,
        items: [
          "Component specifications for developer implementation",
          "Complete Figma design system library",
          "Migration strategy and timeline for existing features"
        ]
      }
    ],
    timelineNote: "Complete redesign typically takes 6-10 weeks depending on application complexity and number of unique interface patterns.",
    benefits: [
      { title: "Faster feature development", copy: "Reusable components and clear patterns enable developers to build new features significantly faster." },
      { title: "Improved user satisfaction", copy: "Modern UX patterns and usability improvements directly increase user engagement and reduce churn." },
      { title: "Reduced maintenance burden", copy: "Consistent design systems eliminate one-off interface fixes and reduce ongoing design and development overhead." }
    ],
    faqs: [
      { q: "Can you redesign our product without disrupting current users?", a: "Yes, we plan phased rollouts and can implement progressive migration strategies that minimize user disruption." },
      { q: "How do you ensure the new design system works with our development workflow?", a: "We work closely with your development team to ensure components integrate smoothly with your existing codebase and build process." }
    ],
    approach: [
      { title: "User-centered design", desc: "Every design decision is backed by user research and usability principles, not just aesthetic preferences.", delay: "0.05" },
      { title: "System thinking", desc: "We create cohesive design systems that scale with your product and team, not just individual screen improvements.", delay: "0.1" },
      { title: "Developer partnership", desc: "Close collaboration with development teams ensures designs are both beautiful and technically feasible.", delay: "0.3" }
    ]
  },

  {
    slug: "launch-blueprint",
    title: "Launch Blueprint - MVP Strategy & Prototype",
    headline: "Turn your startup idea into investor-ready prototype in just 7 days",
    heroImage: "/assets/img_placeholder/th-1/launch-blueprint-hero.jpg",
    heroAlt: "Startup founder reviewing clickable MVP prototype on laptop",
    deliverablesImage: "/assets/img_placeholder/th-1/launch-blueprint-main.jpg",
    deliverablesAlt: "Clickable prototype, MVP scope, and risk register deliverables.",
    summary:
      "Don't waste months building the wrong product. Our Launch Blueprint transforms your startup idea into a clickable prototype with clear scope, budget, and timeline—giving you everything needed to secure funding and start building with confidence.",
    facts: [
      { k: "Delivery Time", v: "7 business days" },
      { k: "Format", v: "Interactive workshops + prototype" },
      { k: "Final Output", v: "Fixed-price MVP development plan" },
      { k: "Perfect for", v: "Pre-seed & seed stage startups" }
    ],
    chips: ["Product Discovery", "Interactive Prototype", "Scope Definition", "Risk Assessment"],
    badges: ["Investor Ready", "Clickable Demo"],
    footerBadge: "Blueprint to Build",
    technologies: ["Figma Prototyping", "User Journey Mapping", "Wireframe Tools"],
    challenges: [
      {
        title: "Unclear project scope leads to budget overruns",
        copy: "We help you separate must-have features from nice-to-haves, preventing costly scope creep and ensuring your budget stays on track throughout development.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg"
      },
      {
        title: "Investors need proof beyond just presentations",
        copy: "Show don't tell with interactive prototypes that demonstrate user flows and reduce the narrative risk that kills funding rounds.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg"
      },
      {
        title: "Hidden technical risks become expensive blockers",
        copy: "We surface integration challenges, scalability concerns, and technical constraints before they derail your development timeline and budget.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg"
      }
    ],
    useCases: [
      { title: "Pre-MVP fundraising success", copy: "Present interactive demos that reduce investor risk and accelerate funding decisions." },
      { title: "Board and stakeholder alignment", copy: "Get everyone aligned on feature priorities and success metrics with crystal-clear acceptance criteria." },
      { title: "Development vendor selection", copy: "Provide detailed specifications for accurate, comparable quotes from development teams." }
    ],
    process: [
      { step: 1, title: "Discovery & goal alignment", items: ["Define success metrics and KPIs", "Identify constraints and risks", "Map key stakeholders and decision makers"] },
      { step: 2, title: "User journey mapping", items: ["Create detailed user stories", "Design core user journeys", "Account for edge cases and error states"] },
      { step: 3, title: "Interactive prototype creation", items: ["Build clickable wireframes", "Design all user states and error handling", "Iterate based on stakeholder feedback"] },
      { step: 4, title: "MVP scope definition", items: ["Break features into vertical slices", "Write testable acceptance criteria", "Plan analytics and measurement strategy"] },
      { step: 5, title: "Technical architecture planning", items: ["Draft initial data model", "Plan third-party integrations", "Set technical guardrails and constraints"] },
      { step: 6, title: "Development roadmap creation", items: ["Resource planning and team structure", "Realistic timeline with milestones", "Budget range with contingencies"] },
      { step: 7, title: "Stakeholder presentation", items: ["Present findings and trade-offs", "Outline recommended next steps", "Q&A and final adjustments"] },
      { step: 8, title: "Investor package preparation", items: ["Shareable prototype link", "Executive summary one-pager", "Detailed technical specification PDF"] }
    ],
    deliverablesGroups: [
      {
        title: "User Experience Design",
        items: [
          "Complete user flow diagrams with prioritized stories",
          "Interactive clickable prototype built in Figma",
          "Comprehensive empty states, error handling, and loading states"
        ]
      },
      {
        title: "User Interface Design",
        items: [
          "Key application screens and reusable components",
          "Design system tokens (typography, colors, spacing)",
          "WCAG AA accessibility compliance documentation"
        ]
      },
      {
        title: "Development Handoff Package",
        wide: true,
        items: [
          "Detailed MVP scope with testable acceptance criteria",
          "Technical architecture recommendations and constraints",
          "Fixed-price development estimate with timeline"
        ]
      }
    ],
    timelineNote: "Complete end-to-end process from kickoff meeting to final presentation delivered in 7 business days.",
    benefits: [
      { title: "Accelerate fundraising success", copy: "Investors can experience your vision through interactive demos, not just static presentations." },
      { title: "Bulletproof project scope", copy: "Get detailed, testable acceptance criteria that prevent scope creep and budget overruns." },
      { title: "Eliminate costly surprises", copy: "All technical risks, constraints, and integration challenges documented upfront." }
    ],
    faqs: [
      { q: "Do I need to have branding and visual design completed first?", a: "Not at all. We use neutral design systems during prototyping. Visual fidelity increases as product certainty grows through the process." },
      { q: "Can your team also build the MVP after the blueprint phase?", a: "Absolutely. The Launch Blueprint seamlessly transitions into our MVP Sprint service with the same team, ensuring no knowledge transfer delays." }
    ],
    approach: [
      { title: "Think with clarity", desc: "We document everything, simplify complex ideas, and establish clear priorities for maximum impact.", delay: "0.05" },
      { title: "Prototype for truth", desc: "Interactive prototypes reveal user experience gaps faster than any presentation or document.", delay: "0.1" },
      { title: "Own the outcomes", desc: "Every feature and decision must tie to measurable business metrics, or we question its priority.", delay: "0.3" }
    ]
  },

  {
    slug: "mvp-sprint",
    title: "MVP Sprint - Complete Product Development",
    headline: "From validated concept to paying customers in 8-12 weeks",
    heroImage: "/assets/img_placeholder/th-1/mvp-sprint-hero.jpg",
    heroAlt: "Development team presenting weekly MVP demo to startup founders",
    deliverablesImage: "/assets/img_placeholder/th-1/mvp-sprint-main.jpg",
    deliverablesAlt: "Clickable prototype, MVP scope, and risk register deliverables.",
    summary:
      "Skip the technical hiring headaches and months of uncertainty. Our MVP Sprint combines design and development expertise to build production-ready software with built-in analytics, security, and quality assurance—delivered with weekly demos so you're never in the dark.",
    facts: [
      { k: "Development Time", v: "8–12 weeks typical" },
      { k: "Demo Schedule", v: "Every Friday without fail" },
      { k: "Technology Stack", v: "Modern web & cloud infrastructure" },
      { k: "Best suited for", v: "Seed to Series A companies" }
    ],
    chips: ["Full-Stack Development", "UI/UX Design", "Quality Assurance", "Analytics Integration"],
    badges: ["Design + Development", "Weekly Demos"],
    footerBadge: "Production Ready",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "CI/CD Pipelines", "Playwright Testing"],
    challenges: [
      { title: "Scope creep destroys budgets and timelines", copy: "We build in focused vertical slices tied directly to user outcomes, preventing feature bloat that kills startups.", icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg" },
      { title: "Technical debt slows future development", copy: "Quality guardrails, automated testing, and code reviews maintain development velocity as your product grows.", icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg" },
      { title: "Black box development creates anxiety", copy: "Weekly Friday demos ensure constant alignment and eliminate the fear of not knowing what's being built.", icon: "/assets/img_placeholder/th-1/service-icon-black-4.svg" }
    ],
    useCases: [
      { title: "Acquire first paying customers", copy: "Ship the most focused, valuable slice of your product that customers will actually pay for." },
      { title: "Close enterprise pilot programs", copy: "Give design partners working software they can test, provide feedback on, and eventually purchase." },
      { title: "Hit investor milestone targets", copy: "Deliver measurable progress that boards can track and investors can validate with real user data." }
    ],
    process: [
      { step: 1, title: "Technical foundation setup", items: ["Code repository with version control", "CI/CD pipeline configuration", "Analytics and error tracking integration"] },
      { step: 2, title: "Design system creation", items: ["Component library and design tokens", "Accessible interface patterns", "Responsive layout frameworks"] },
      { step: 3, title: "Feature development in slices", items: ["User story-driven development approach", "Acceptance criteria-backed automated tests", "Weekly demo-ready increments"] },
      { step: 4, title: "Third-party integrations", items: ["User authentication and authorization", "Payment processing and billing systems", "Essential API connections"] },
      { step: 5, title: "Quality assurance and hardening", items: ["End-to-end automated test coverage", "Performance optimization and error budgets", "Security review and vulnerability scanning"] },
      { step: 6, title: "Production deployment", items: ["Staged rollout with monitoring", "Rollback procedures and safety nets", "User onboarding and support documentation"] },
      { step: 7, title: "Launch readiness review", items: ["Key performance indicator baseline establishment", "Post-launch optimization roadmap", "Team handoff and knowledge transfer"] }
    ],
    deliverablesGroups: [
      {
        title: "User Experience",
        items: ["Complete MVP user interface with all states", "Scalable design token system", "Component specifications and usage guidelines"]
      },
      {
        title: "User Interface",
        items: ["Fully responsive layouts for all devices", "WCAG AA accessibility compliance", "Dark and light theme support"]
      },
      {
        title: "Technical Handoff",
        wide: true,
        items: [
          "Deployed MVP application with comprehensive documentation",
          "Analytics dashboards and performance monitoring",
          "Complete test suite with continuous integration"
        ]
      }
    ],
    timelineNote: "Most MVPs launch within 8-12 weeks depending on feature complexity and integration requirements.",
    benefits: [
      { title: "Predictable, transparent delivery", copy: "See progress every Friday with working software demos. No surprises, no black box development." },
      { title: "Enterprise-quality from day one", copy: "Built-in analytics, automated testing, and error monitoring prevent technical debt as you scale." },
      { title: "Faster learning and iteration", copy: "Ship to real users quickly, measure what matters, and iterate based on actual usage data." }
    ],
    faqs: [
      { q: "Can you integrate with our existing design team and systems?", a: "Yes, we seamlessly work with your designers and adapt to your existing design systems and brand guidelines." },
      { q: "Who owns the intellectual property and source code?", a: "You own everything. All code and design assets live in your organization's repositories from day one of development." }
    ],
    approach: [
      { title: "Architecture for tomorrow", desc: "Every technical decision considers future scaling needs, not just current requirements.", delay: "0.05" },
      { title: "Security from the start", desc: "Security isn't bolted on later—it's designed into every component and API from the beginning.", delay: "0.1" },
      { title: "Monitor everything", desc: "Comprehensive observability helps you understand user behavior and system performance in production.", delay: "0.3" }
    ]
  },

  {
    slug: "activation-lift",
    title: "Activation Lift - User Onboarding Optimization",
    headline: "Convert more signups into active, paying customers",
    heroImage: "/assets/img_placeholder/th-1/activation-lift-hero.jpg",
    heroAlt: "Analytics dashboard showing improved user activation metrics",
    deliverablesImage: "/assets/img_placeholder/th-1/activation-lift-main.jpg",
    deliverablesAlt: "User journey maps, A/B test results, and onboarding flow diagrams.",
    summary:
      "Your signup numbers look good, but activation rates are disappointing. We identify and fix the leaks in your user onboarding and core product experience using data-driven experiments that measurably improve activation and long-term retention.",
    facts: [
      { k: "Project Duration", v: "4–8 weeks typical" },
      { k: "Primary Focus", v: "Activation & retention optimization" },
      { k: "Experiment Frequency", v: "New tests launched weekly" },
      { k: "Ideal for", v: "Post-MVP SaaS products" }
    ],
    chips: ["User Onboarding", "Pricing Optimization", "A/B Testing", "Retention Loops"],
    badges: ["Data-Driven Experiments", "Analytics Setup"],
    footerBadge: "Measurable Results",
    technologies: ["Google Analytics 4", "Segment", "Amplitude", "A/B Testing Tools"],
    challenges: [
      { title: "Low activation rates waste marketing spend", copy: "We clarify the path to first value and remove friction that prevents users from experiencing your product's core benefit.", icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg" },
      { title: "Pricing confusion kills conversions", copy: "Test plan names, paywall placement, and upgrade timing to find the sweet spot that maximizes revenue per user.", icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg" },
      { title: "Users sign up but don't stick around", copy: "Build habit-forming product loops and retention mechanisms that keep users engaged beyond the first session.", icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg" }
    ],
    useCases: [
      { title: "Redesign user onboarding experience", copy: "Guide new users to their first 'aha moment' faster with progressive disclosure and contextual guidance." },
      { title: "Optimize pricing and paywall strategy", copy: "Test different pricing presentations, paywall timing, and upgrade prompts to maximize revenue conversion." },
      { title: "Increase feature adoption rates", copy: "Use smart nudges, progress indicators, and empty state design to encourage exploration of key features." }
    ],
    process: [
      { step: 1, title: "Baseline measurement setup", items: ["Current metrics and user cohort analysis", "North star metrics and guardrail definitions", "Analytics implementation and data validation"] },
      { step: 2, title: "Friction point identification", items: ["Conversion funnel analysis with drop-off points", "Qualitative and quantitative user research", "Competitive analysis and best practices review"] },
      { step: 3, title: "Experiment hypothesis development", items: ["Prioritized test backlog creation", "Design mockups for promising concepts", "Success criteria and measurement plan"] },
      { step: 4, title: "A/B test implementation", items: ["Experiment setup and quality assurance", "Staged rollout with careful monitoring", "Statistical analysis and results interpretation"] },
      { step: 5, title: "Winning variant rollouts", items: ["Graduate successful tests to 100% traffic", "Plan follow-up experiments and iterations", "Document learnings for future optimization"] },
      { step: 6, title: "Impact assessment and roadmap", items: ["Measure impact against baseline metrics", "Recommend next optimization opportunities", "Create ongoing experimentation playbook"] }
    ],
    deliverablesGroups: [
      { title: "User Experience Improvements", items: ["Redesigned onboarding flow with progressive disclosure", "Interactive checklists and achievement systems", "Optimized empty states and error handling"] },
      { title: "Interface Optimizations", items: ["Refined user flows with reduced friction", "Mobile-responsive design improvements", "Enhanced error states and recovery options"] },
      { title: "Experiment Documentation", wide: true, items: ["Complete experiment documentation and results", "Impact analysis presentation with recommendations", "Implementation guides and code changes"] }
    ],
    timelineNote: "First measurable improvements typically seen within 2-3 weeks; complete optimization program runs 4-8 weeks.",
    benefits: [
      { title: "Measurably lift activation rates", copy: "Clearer path to value and reduced friction directly increases the percentage of signups who become active users." },
      { title: "Reduce customer support burden", copy: "Better user experience design significantly decreases confusion-driven support tickets and user frustration." },
      { title: "Increase customer lifetime value", copy: "Better activation leads to improved retention, which compounds into significantly higher customer lifetime value." }
    ],
    faqs: [
      { q: "Do we need existing analytics setup before starting?", a: "We can implement Google Analytics 4 or Amplitude and set up proper event tracking as part of the project if needed." },
      { q: "How many experiments will you run during the engagement?", a: "Typically 4-8 experiments, depending on your traffic volume and minimum detectable effect requirements." }
    ],
    approach: [
      { title: "Data-driven decisions", desc: "Every change is tested and measured against baseline metrics, not just aesthetic preferences.", delay: "0.05" },
      { title: "User-centered optimization", desc: "We focus on user outcomes and business metrics, not vanity metrics or personal opinions.", delay: "0.1" },
      { title: "Continuous improvement", desc: "Build experimentation capabilities that enable ongoing optimization beyond our engagement.", delay: "0.3" }
    ]
  },

  {
    slug: "practical-ai",
    title: "Practical AI Implementation - RAG & Automation",
    headline: "Deploy AI that drives real business metrics, not just hype",
    heroImage: "/assets/img_placeholder/th-1/practical-ai-hero.jpg",
    heroAlt: "AI-powered search interface showing accurate results with citations",
    deliverablesImage: "/assets/img_placeholder/th-1/practical-ai-main.jpg",
    deliverablesAlt: "RAG search system architecture, copilot integration plan, and automation workflow diagram.",
    summary:
      "Cut through AI hype with targeted implementations that solve real problems. We build RAG search systems, support copilots, and workflow automation with proper safeguards, citations, and measurable impact on your key business metrics.",
    facts: [
      { k: "Implementation Time", v: "6–10 weeks typical" },
      { k: "Specialization Areas", v: "RAG search, copilots, automation" },
      { k: "Safety Standards", v: "PII protection & abuse prevention" },
      { k: "Best for", v: "Companies with existing data and workflows" }
    ],
    chips: ["RAG Systems", "LLM Integration", "Safety Guardrails", "Performance Evaluation"],
    badges: ["Source Citations", "Human Oversight"],
    footerBadge: "Enterprise Safe",
    technologies: ["Retrieval Augmented Generation", "Vector Databases", "LLMs", "Evaluation Frameworks", "Monitoring"],
    challenges: [
      { title: "AI hallucinations undermine trust", copy: "Source citations and evaluation frameworks ensure responses are grounded in your actual data, not AI imagination.", icon: "/assets/img_placeholder/th-1/service-icon-black-4.svg" },
      { title: "No clear connection to business value", copy: "We focus on measurable outcomes: customer deflection, time savings, or user activation rather than cool AI demos.", icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg" },
      { title: "Privacy and safety concerns block adoption", copy: "Built-in PII redaction, abuse filters, and human oversight make AI safe for production environments.", icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg" }
    ],
    useCases: [
      { title: "Intelligent document search with citations", copy: "Help users find accurate information in your knowledge base with source citations and confidence scores." },
      { title: "Customer support response drafting", copy: "Generate contextual support responses with human review workflows and escalation paths for complex issues." },
      { title: "Personalized user onboarding guidance", copy: "Provide tailored setup assistance and feature recommendations based on user goals and usage patterns." }
    ],
    process: [
      { step: 1, title: "Success metrics and use case definition", items: ["Identify measurable business impact target", "Map existing data sources and quality", "Define success criteria and failure modes"] },
      { step: 2, title: "Rapid prototype development", items: ["Build small-scale evaluation dataset", "Set latency and cost budgets", "Create initial user experience proof-of-concept"] },
      { step: 3, title: "Safety and compliance implementation", items: ["PII detection and redaction systems", "Abuse prevention and rate limiting", "Human review and escalation workflows"] },
      { step: 4, title: "Production system development", items: ["Data processing and retrieval pipelines", "Response generation and quality scoring", "User interface design and integration"] },
      { step: 5, title: "Evaluation and quality assurance", items: ["Offline evaluation suite development", "Human feedback collection systems", "Continuous quality monitoring setup"] },
      { step: 6, title: "Controlled production launch", items: ["Limited user group rollout strategy", "Real-time performance monitoring", "Feedback collection and iteration planning"] },
      { step: 7, title: "Impact measurement and optimization", items: ["Baseline comparison and impact analysis", "Scaling strategy and resource planning", "Ongoing optimization recommendations"] }
    ],
    deliverablesGroups: [
      { title: "User Experience", items: ["Task-focused interface design", "Clear failure state handling", "User feedback and rating systems"] },
      { title: "User Interface", items: ["Explainable AI response presentation", "Source citation and confidence display", "Human escalation and override options"] },
      { title: "Technical Handoff", wide: true, items: ["Comprehensive evaluation and testing suite", "Safety guardrails documentation and monitoring", "Performance dashboards and alerting systems"] }
    ],
    timelineNote: "Most AI pilots launch within 6-10 weeks; early proof-of-concept typically ready in 2-3 weeks.",
    benefits: [
      { title: "Measurable business impact", copy: "Every AI implementation ties directly to user satisfaction, cost reduction, or revenue metrics you can track." },
      { title: "Production-safe by design", copy: "Built-in safeguards, evaluation systems, and human oversight reduce AI risks in business-critical applications." },
      { title: "Maintainable and scalable", copy: "Clear data pipelines, monitoring systems, and evaluation frameworks make ongoing AI operations manageable." }
    ],
    faqs: [
      { q: "Which AI model and provider do you recommend?", a: "We select models based on your specific use case requirements, balancing cost, latency, and quality trade-offs for optimal results." },
      { q: "Can you deploy AI on-premises or in private cloud?", a: "Yes, we support both cloud and on-premises deployments with strict data handling protocols for sensitive information." }
    ],
    approach: [
      { title: "Business-first AI", desc: "Every AI implementation must solve a real business problem with measurable impact, not just demonstrate cool technology.", delay: "0.05" },
      { title: "Safety by design", desc: "Privacy protection, abuse prevention, and human oversight are built into every AI system from the beginning.", delay: "0.1" },
      { title: "Transparent performance", desc: "Clear evaluation metrics and monitoring help you understand when AI is working well and when it needs improvement.", delay: "0.3" }
    ]
  },

  // Additional specialized services
  {
    slug: "product-discovery",
    title: "Product Discovery Workshop - Feature Planning & Risk Assessment",
    headline: "Align your team on features, user flows, and technical constraints",
    heroImage: "/assets/img_placeholder/th-1/product-discovery-hero.jpg",
    heroAlt: "Product team collaborating on user journey mapping workshop",
    deliverablesImage: "/assets/img_placeholder/th-1/product-discovery-main.jpg",
    deliverablesAlt: "User journey maps, A/B test results, and onboarding flow diagrams.",
    summary:
      "Before writing code, get crystal clear on what you're building and why. Our structured discovery process aligns stakeholders on must-have features, maps detailed user journeys, and identifies technical risks that could derail your development timeline.",
    facts: [
      { k: "Workshop Duration", v: "2–3 intensive weeks" },
      { k: "Primary Focus", v: "Feature prioritization & risk mitigation" },
      { k: "Stakeholder Alignment", v: "Cross-functional team workshops" },
      { k: "Best for", v: "Pre-development planning phase" }
    ],
    chips: ["Product Discovery", "User Story Mapping", "Risk Assessment", "Stakeholder Alignment"],
    badges: ["Workshop Format", "Risk Mitigation"],
    footerBadge: "Clarity First",
    technologies: ["Figma", "Miro", "User Journey Mapping", "Workshop Facilitation"],
    challenges: [
      {
        title: "Unclear requirements lead to scope creep and budget overruns",
        copy: "Structured discovery workshops create detailed acceptance criteria and prevent costly misunderstandings during development.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg"
      },
      {
        title: "Stakeholders have different visions for the product",
        copy: "Facilitated workshops align everyone on priorities, success metrics, and trade-offs before development begins.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg"
      },
      {
        title: "Hidden technical risks surface late in development",
        copy: "Early technical architecture review identifies integration challenges and scalability concerns upfront.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg"
      }
    ],
    useCases: [
      { title: "Pre-development planning for complex products", copy: "Map out feature requirements, user flows, and technical constraints before development begins." },
      { title: "Stakeholder alignment for funded startups", copy: "Get board members, founders, and team leads aligned on product direction and success metrics." },
      { title: "Legacy product planning and modernization", copy: "Assess current state and plan systematic improvements without disrupting existing users." }
    ],
    process: [
      { step: 1, title: "Goal alignment", items: ["Key performance indicators and success metrics", "Jobs-to-be-done framework analysis", "Stakeholder interview and constraint identification"] },
      { step: 2, title: "User flow mapping", items: ["Detailed user story creation", "Information architecture planning", "Edge case and error state identification"] },
      { step: 3, title: "Interactive prototype", items: ["Clickable demonstration of core flows", "User testing and feedback incorporation", "Stakeholder validation and iteration"] },
      { step: 4, title: "Scope definition", items: ["Feature slicing and acceptance criteria", "Technical architecture recommendations", "Development timeline and resource estimation"] }
    ],
    deliverablesGroups: [
      {
        title: "User Experience",
        items: [
          "Complete user flows and story maps",
          "Interactive clickable prototype",
          "User research insights and personas"
        ]
      },
      {
        title: "Project Planning",
        wide: true,
        items: [
          "Detailed project scope and development plan",
          "Risk assessment with mitigation strategies",
          "Technical architecture recommendations"
        ]
      }
    ],
    timelineNote: "Complete discovery process typically takes 2-3 weeks with stakeholder workshops and prototype iteration.",
    benefits: [
      { title: "Prevent costly development mistakes", copy: "Clear requirements and technical planning prevent scope creep and late-stage architectural changes." },
      { title: "Accelerate development velocity", copy: "Detailed acceptance criteria and user flows enable faster, more confident development execution." },
      { title: "Improve stakeholder confidence", copy: "Interactive prototypes and clear documentation increase stakeholder buy-in and reduce project anxiety." }
    ],
    faqs: [
      { q: "What format do you deliver the final recommendations?", a: "Interactive prototype plus comprehensive PDF scope document with recommended development roadmap and risk assessment." },
      { q: "Can remote stakeholders participate in the discovery workshops?", a: "Yes, we facilitate hybrid workshops that accommodate remote participants with collaborative online tools and structured agendas." }
    ],
    approach: [
      { title: "Workshop-driven alignment", desc: "Collaborative workshops ensure all voices are heard and decisions are made collectively with full context.", delay: "0.05" },
      { title: "Prototype for clarity", desc: "Interactive prototypes eliminate ambiguity and help stakeholders experience the proposed solution firsthand.", delay: "0.1" },
      { title: "Risk-aware planning", desc: "Every recommendation considers technical constraints, business risks, and implementation challenges upfront.", delay: "0.3" }
    ]
  },

  {
    slug: "technical-workshop",
    title: "Technical Architecture Workshop - Stack Validation & Scalability",
    headline: "Validate your technical approach and identify scalability bottlenecks",
    heroImage: "/assets/img_placeholder/th-1/technical-workshop-hero.jpg",
    heroAlt: "Senior engineers reviewing technical architecture diagrams",
    deliverablesImage: "/assets/img_placeholder/th-1/technical-workshop-main.jpg",
    deliverablesAlt: "Technical architecture diagrams, integration plans, and scalability assessments.",
    summary:
      "Get senior engineering expertise to pressure-test your technical decisions before they become expensive mistakes. We review your technology stack, integration strategy, and data architecture to ensure your foundation can scale with your business.",
    facts: [
      { k: "Workshop Duration", v: "3–5 intensive days" },
      { k: "Focus Areas", v: "Architecture, security, scalability" },
      { k: "Expert Level", v: "Senior engineering review" },
      { k: "Best for", v: "Pre-build technical validation" }
    ],
    chips: ["Architecture Review", "Security Assessment", "Operations Planning", "Scalability Analysis"],
    badges: ["Senior Engineering", "Technical Deep Dive"],
    footerBadge: "Expert Review",
    technologies: ["Node.js", "PostgreSQL", "Cloud Infrastructure", "Security Frameworks"],
    challenges: [
      {
        title: "Poor technology choices become expensive to change later",
        copy: "Senior engineering review identifies technology mismatches and architectural problems before they become costly to fix.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg"
      },
      {
        title: "Scalability bottlenecks surprise teams during growth",
        copy: "Architecture analysis identifies performance limits and scaling challenges before they impact user experience.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg"
      },
      {
        title: "Security vulnerabilities create business risk",
        copy: "Comprehensive security review identifies data protection gaps and compliance issues before they become incidents.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg"
      }
    ],
    useCases: [
      { title: "Pre-development architecture validation", copy: "Validate technology stack decisions and architectural patterns before development begins." },
      { title: "Legacy system modernization planning", copy: "Assess current technical debt and plan systematic modernization without disrupting operations." },
      { title: "Security and compliance readiness", copy: "Ensure technical foundation meets enterprise security requirements and compliance standards." }
    ],
    process: [
      { step: 1, title: "Context gathering", items: ["Use case analysis", "Technical constraint identification", "Current system assessment and documentation review"] },
      { step: 2, title: "Architecture review", items: ["Technology stack evaluation", "Data flow analysis", "Integration strategy assessment"] },
      { step: 3, title: "Risk identification", items: ["Scalability bottlenecks", "Security vulnerabilities", "Operational complexity assessment"] },
      { step: 4, title: "Recommendations", items: ["Prioritized action plan", "Alternative technology options", "Implementation timeline and resource requirements"] }
    ],
    deliverablesGroups: [
      {
        title: "Technical Assessment",
        items: [
          "Comprehensive findings presentation",
          "Prioritized improvement action items",
          "Technology stack recommendations"
        ]
      },
      {
        title: "Implementation Guide",
        wide: true,
        items: [
          "Detailed architecture documentation",
          "Security and scalability recommendations",
          "Migration strategy and timeline"
        ]
      }
    ],
    timelineNote: "Complete technical review typically delivered within 3-5 intensive workshop days.",
    benefits: [
      { title: "Avoid expensive architectural mistakes", copy: "Early technical validation prevents costly technology changes and architectural rewrites later." },
      { title: "Accelerate development confidence", copy: "Clear technical direction enables faster development decisions and reduces analysis paralysis." },
      { title: "Enterprise readiness from start", copy: "Security and scalability planning ensures your foundation supports business growth and compliance needs." }
    ],
    faqs: [
      { q: "Can your team continue with implementation after the workshop?", a: "Absolutely—the technical workshop often leads directly into our MVP Sprint or development services with seamless knowledge transfer." },
      { q: "Do you review existing codebases or just new architecture?", a: "We can review existing systems, legacy codebases, and proposed new architectures to provide comprehensive recommendations." }
    ],
    approach: [
      { title: "Senior engineering perspective", desc: "Every recommendation comes from engineers who have built and scaled production systems at high-growth companies.", delay: "0.05" },
      { title: "Business context first", desc: "Technical decisions are evaluated against your business goals, growth plans, and operational constraints.", delay: "0.1" },
      { title: "Practical implementation focus", desc: "All recommendations include concrete next steps, timelines, and resource requirements for immediate action.", delay: "0.3" }
    ]
  },

  {
    slug: "custom-mvp-development",
    title: "Custom MVP Development - Production-Ready Applications",
    headline: "Transform prototypes into scalable, production-ready software",
    heroImage: "/assets/img_placeholder/th-1/content-image-4.jpg",
    heroAlt: "Developer reviewing code quality metrics and automated test results",
    summary:
      "Move beyond prototypes to software your customers can actually use and pay for. We build durable applications with automated testing, continuous integration, performance monitoring, and all the operational excellence needed for real business use.",
    facts: [
      { k: "Development Timeline", v: "8–14 weeks depending on complexity" },
      { k: "Quality Standards", v: "Production-grade with automated testing" },
      { k: "Delivery Model", v: "Weekly demos with stakeholder feedback" },
      { k: "Best for", v: "Post-validation product development" }
    ],
    chips: ["Full-Stack Development", "Quality Assurance", "Production Deployment", "Automated Testing"],
    badges: ["Enterprise Quality", "Production Ready"],
    footerBadge: "Launch Ready",
    technologies: ["Next.js", "Node.js", "PostgreSQL", "TypeScript", "CI/CD"],
    challenges: [
      {
        title: "MVP prototypes aren't ready for real users",
        copy: "We build production-grade applications with proper error handling, security, and performance optimization from day one.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg"
      },
      {
        title: "Technical debt accumulates during rapid development",
        copy: "Quality guardrails, automated testing, and code review processes maintain clean architecture as features grow.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg"
      },
      {
        title: "Poor deployment practices create downtime risk",
        copy: "Professional deployment strategies with staging environments and rollback procedures ensure reliable releases.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg"
      }
    ],
    useCases: [
      { title: "Launch customer-ready MVP applications", copy: "Transform validated prototypes into applications that customers can use, pay for, and depend on daily." },
      { title: "Build internal business tools", copy: "Create custom software that automates business processes and improves team productivity." },
      { title: "Develop pilot programs for enterprise customers", copy: "Build proof-of-concept applications that enterprise customers can evaluate and provide feedback on." }
    ],
    process: [
      { step: 1, title: "Development setup", items: ["Repository setup, CI/CD, environment configuration", "Quality standards and code review process establishment", "Analytics and monitoring system integration"] },
      { step: 2, title: "Feature development", items: ["Acceptance criteria-driven development approach", "Weekly stakeholder demos with feedback incorporation", "Continuous integration with automated quality checks"] },
      { step: 3, title: "Quality hardening", items: ["End-to-end testing, performance optimization", "Security review and vulnerability assessment", "User acceptance testing and bug fixing"] },
      { step: 4, title: "Production launch", items: ["Staged deployment, pilot user testing", "Production monitoring and alerting setup", "User documentation and support material creation"] }
    ],
    deliverablesGroups: [
      {
        title: "User Interface",
        items: [
          "Responsive user interface with all device support",
          "WCAG AA accessibility compliance",
          "Complete user journey with error states"
        ]
      },
      {
        title: "Technical Handoff",
        wide: true,
        items: [
          "Complete documentation and API references",
          "Monitoring dashboards and alerting systems",
          "Automated test suite with high coverage"
        ]
      }
    ],
    timelineNote: "Most custom MVPs launch within 8-14 weeks depending on feature complexity and integration requirements.",
    benefits: [
      { title: "Customer-ready from day one", copy: "Applications built with enterprise-grade quality standards that customers can immediately use and depend on." },
      { title: "Scalable foundation for growth", copy: "Clean architecture and automated testing enable fast feature development as your product evolves." },
      { title: "Operational excellence built-in", copy: "Monitoring, error tracking, and deployment automation reduce operational overhead and downtime risk." }
    ],
    faqs: [
      { q: "Do we retain full intellectual property ownership?", a: "Yes, 100% of code and design assets are owned by your organization from day one of development." },
      { q: "Can you work with our existing development team?", a: "Absolutely. We can work alongside your developers or train them to maintain the application after launch." }
    ],
    approach: [
      { title: "Quality from the start", desc: "Every line of code is written with production use in mind, not just rapid prototyping or proof-of-concept.", delay: "0.05" },
      { title: "Transparent progress", desc: "Weekly demos ensure you always know exactly what's being built and can course-correct immediately.", delay: "0.1" },
      { title: "Handoff planning", desc: "Every technical decision considers long-term maintenance and knowledge transfer to your internal team.", delay: "0.3" }
    ]
  },

  {
    slug: "dedicated-team",
    title: "Dedicated Development Team - Embedded Engineering Squad",
    headline: "Get a senior product team embedded with your organization",
    heroImage: "/assets/img_placeholder/th-1/team-extension-hero.jpg",
    heroAlt: "Dedicated development team in daily standup meeting",
    deliverablesImage: "/assets/img_placeholder/th-1/team-extension-main.jpg",
    deliverablesAlt: "Extended team members contributing code, design assets, and documentation directly within client's systems.",
    summary:
      "Skip the hiring headaches and onboarding delays. Our dedicated teams integrate directly with your processes, tools, and goals—providing strategy, design, and engineering expertise under one roof with predictable quarterly outcomes.",
    facts: [
      { k: "Engagement Model", v: "Quarterly commitments with weekly milestones" },
      { k: "Team Composition", v: "Product, design, and engineering expertise" },
      { k: "Integration Level", v: "Full access to your tools and processes" },
      { k: "Best for", v: "Growing companies needing consistent velocity" }
    ],
    chips: ["Product Strategy", "Development Velocity", "Growth Experiments", "Team Integration"],
    badges: ["Full Integration", "Quarterly Planning"],
    footerBadge: "Your Team Extension",
    technologies: ["Your existing technology stack", "Agile methodologies", "Project management tools"],
    challenges: [
      {
        title: "Hiring senior talent takes months and often fails",
        copy: "Get immediate access to senior product, design, and engineering talent without recruitment delays or hiring risk.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg"
      },
      {
        title: "Inconsistent development velocity hurts business momentum",
        copy: "Dedicated teams provide predictable output and eliminate the feast-or-famine cycle of contractor availability.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg"
      },
      {
        title: "Knowledge silos slow down cross-functional work",
        copy: "Integrated teams work seamlessly across product strategy, design, and engineering without handoff delays.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg"
      }
    ],
    useCases: [
      { title: "Scale development capacity rapidly", copy: "Add senior development capacity without 3-6 month hiring timelines or onboarding overhead." },
      { title: "Execute quarterly product roadmaps", copy: "Consistent team velocity helps you hit quarterly milestones and investor commitments reliably." },
      { title: "Bridge internal team capability gaps", copy: "Fill specific skill gaps in design, frontend, backend, or product strategy without permanent hiring." }
    ],
    process: [
      { step: 1, title: "Quarterly planning", items: ["Set measurable quarterly goals and success metrics", "Resource allocation and team composition planning", "Integration with existing team processes and tools"] },
      { step: 2, title: "Sprint execution", items: ["Regular sprint cadence with weekly demos", "Daily standups and continuous stakeholder communication", "Feature development with quality assurance built-in"] },
      { step: 3, title: "Performance measurement", items: ["Track KPI improvements and user impact", "Development velocity and quality metrics monitoring", "Stakeholder satisfaction and team integration assessment"] },
      { step: 4, title: "Strategy adjustment", items: ["Adapt approach based on results and new opportunities", "Quarterly retrospectives and process improvement", "Scale team composition up or down based on needs"] }
    ],
    deliverablesGroups: [
      {
        title: "Strategic Output",
        items: [
          "Quarterly product roadmap execution",
          "Development velocity and quality reports",
          "User engagement and business metric improvements"
        ]
      },
      {
        title: "Operational Excellence",
        wide: true,
        items: [
          "Team integration and knowledge transfer",
          "Process documentation and improvement recommendations",
          "Long-term product strategy and technical roadmap"
        ]
      }
    ],
    timelineNote: "Quarterly engagements with weekly milestone tracking and monthly strategy reviews.",
    benefits: [
      { title: "Immediate senior talent access", copy: "Start working with experienced product, design, and engineering professionals within days, not months." },
      { title: "Predictable quarterly outcomes", copy: "Clear quarterly goals and weekly milestone tracking ensure consistent progress toward business objectives." },
      { title: "Reduced management overhead", copy: "Self-managing teams integrate with your processes while requiring minimal oversight and coordination." }
    ],
    faqs: [
      { q: "How do dedicated teams integrate with our existing development processes?", a: "We adapt to your existing tools, workflows, and communication patterns while bringing best practices from other high-growth companies." },
      { q: "Can we scale the team size up or down during the engagement?", a: "Yes, team composition can be adjusted quarterly based on your evolving needs and business priorities." }
    ],
    approach: [
      { title: "Full integration", desc: "We become part of your team, using your tools and processes while bringing external expertise and perspective.", delay: "0.05" },
      { title: "Outcome focused", desc: "Every quarter has clear, measurable goals tied to your business metrics, not just development output.", delay: "0.1" },
      { title: "Knowledge transfer", desc: "All work includes documentation and training to ensure your internal team can maintain and extend what we build.", delay: "0.3" }
    ]
  },

  {
    slug: "team-extension",
    title: "Team Extension - Senior Developers & Designers on Demand",
    headline: "Add senior talent to your team without hiring overhead",
    heroImage: "/assets/img_placeholder/th-1/team-extension-hero.jpg",
    heroAlt: "Extended team members collaborating in client's development environment",
    deliverablesImage: "/assets/img_placeholder/th-1/team-extension-main.jpg",
    deliverablesAlt: "Extended team members contributing code, design assets, and documentation directly within client's systems.",
    summary:
      "Scale your development capacity instantly with senior designers and engineers who integrate seamlessly with your existing team, tools, and processes—no black box development, just experienced hands working alongside your team.",
    facts: [
      { k: "Engagement Flexibility", v: "Month-to-month scaling as needed" },
      { k: "Integration Model", v: "Direct team integration" },
      { k: "Skill Areas", v: "Design, frontend, backend, DevOps" },
      { k: "Best for", v: "Teams needing specific skill augmentation" }
    ],
    chips: ["Development Velocity", "Quality Assurance", "Seamless Integration", "Flexible Scaling"],
    badges: ["Team Integration", "Skill Augmentation"],
    footerBadge: "Your Team Plus",
    technologies: ["Your existing technology stack and tools", "Agile development practices"],
    challenges: [
      {
        title: "Hiring senior developers takes too long",
        copy: "Get immediate access to senior talent without 3-6 month hiring processes or onboarding delays.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg"
      },
      {
        title: "Project deadlines at risk due to capacity constraints",
        copy: "Scale your team capacity up immediately to meet critical deadlines without compromising quality.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg"
      },
      {
        title: "Knowledge gaps slow development velocity",
        copy: "Senior specialists bring deep expertise in specific areas while working directly within your existing processes.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg"
      }
    ],
    useCases: [
      { title: "Scale development capacity for critical deadlines", copy: "Add experienced developers to help your team meet important launch dates or investor milestones." },
      { title: "Fill specific skill gaps", copy: "Bring in specialists for areas like React Native, DevOps, or design systems without permanent hiring." },
      { title: "Maintain velocity during team transitions", copy: "Keep development momentum during hiring, onboarding, or when team members are unavailable." }
    ],
    process: [
      { step: 1, title: "Team integration", items: ["Access to repositories, tools, and development processes", "Introduction to team members and communication channels", "Review of coding standards and quality expectations"] },
      { step: 2, title: "Sprint delivery", items: ["Contribute to feature development with regular demos", "Participate in team ceremonies and planning sessions", "Code review and quality assurance collaboration"] },
      { step: 3, title: "Quality measurement", items: ["Track throughput, code quality, and team satisfaction", "Monitor integration success and communication effectiveness", "Assess impact on overall team velocity and morale"] },
      { step: 4, title: "Capacity adjustment", items: ["Scale team size up or down based on needs", "Transition knowledge to internal team members", "Plan long-term capacity and skill development"] }
    ],
    deliverablesGroups: [
      {
        title: "Development Output",
        items: [
          "Pull requests, design specifications, automated tests",
          "Code reviews and quality improvement suggestions",
          "Documentation and knowledge transfer materials"
        ]
      },
      {
        title: "Team Enhancement",
        wide: true,
        items: [
          "Improved development velocity and code quality",
          "Skill transfer and mentoring for internal team",
          "Process improvements and best practice adoption"
        ]
      }
    ],
    timelineNote: "Team members can be onboarded and contributing within 1-2 weeks; engagement length scales with your needs.",
    benefits: [
      { title: "Immediate capacity scaling", copy: "Add senior development capacity within weeks instead of months required for traditional hiring." },
      { title: "No hiring risk or overhead", copy: "Avoid recruitment costs, onboarding delays, and the risk of bad hires that set projects back months." },
      { title: "Knowledge transfer and skill development", copy: "Your internal team learns from experienced professionals while maintaining full project ownership." }
    ],
    faqs: [
      { q: "How quickly can team extension members start contributing?", a: "Team members can be onboarded and contributing meaningfully within 1-2 weeks, depending on codebase complexity." },
      { q: "Do extended team members work in our timezone and attend our meetings?", a: "Yes, we match timezone requirements and participate in your existing team ceremonies and communication channels." }
    ],
    approach: [
      { title: "Seamless integration", desc: "Extended team members work within your existing processes, tools, and communication patterns.", delay: "0.05" },
      { title: "Senior expertise", desc: "All team extension members have 5+ years of experience and can contribute immediately without extensive mentoring.", delay: "0.1" },
      { title: "Knowledge transfer", desc: "Extended team members document their work and share knowledge to strengthen your internal team capabilities.", delay: "0.3" }
    ]
  },

  {
    slug: "ux-audit",
    title: "UX Audit - Conversion Rate & Usability Analysis",
    headline: "Identify friction points that hurt user conversion and satisfaction",
    heroImage: "/assets/img_placeholder/th-1/ux-audit-hero.jpg",
    heroAlt: "UX analyst reviewing user behavior heatmaps and conversion funnels",
    deliverablesImage: "/assets/img_placeholder/th-1/ux-audit-main.jpg",
    deliverablesAlt: "UX audit deliverables including heatmaps, user flows, and actionable insights.",
    summary:
      "Discover why users aren't converting or engaging as expected. Our comprehensive UX audit combines heuristic evaluation, conversion funnel analysis, and user behavior data to create a prioritized list of improvements that measurably lift user satisfaction and business metrics.",
    facts: [
      { k: "Analysis Timeline", v: "1–2 weeks for complete audit" },
      { k: "Analysis Method", v: "Heuristic evaluation + data analysis" },
      { k: "Deliverable Format", v: "Prioritized improvement backlog" },
      { k: "Best for", v: "Products with existing user traffic" }
    ],
    chips: ["Heuristic Evaluation", "Conversion Funnel Analysis", "Quick Win Identification", "Data-Driven Insights"],
    badges: ["Fast Results", "Action-Oriented"],
    footerBadge: "Immediate Impact",
    technologies: ["Amplitude", "Google Analytics 4", "User Behavior Analysis", "Usability Frameworks"],
    challenges: [
      {
        title: "Low conversion rates waste marketing investment",
        copy: "Identify specific friction points in user flows that prevent visitors from becoming customers or active users.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg"
      },
      {
        title: "Users struggle to complete key tasks",
        copy: "Usability analysis reveals interface problems and workflow issues that frustrate users and hurt satisfaction.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg"
      },
      {
        title: "No clear priorities for interface improvements",
        copy: "Impact-effort analysis helps you focus on changes that will drive the biggest improvements with available resources.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg"
      }
    ],
    useCases: [
      { title: "Diagnose low conversion rates", copy: "Identify specific reasons why visitors aren't converting and prioritize fixes based on potential impact." },
      { title: "Improve user satisfaction scores", copy: "Find and fix usability problems that hurt user experience and increase support burden." },
      { title: "Plan interface improvement roadmap", copy: "Get a prioritized list of UX improvements ranked by business impact and implementation effort." }
    ],
    process: [
      { step: 1, title: "Baseline establishment", items: ["Current conversion funnels and user cohort analysis", "Key metric identification and historical performance review", "User behavior data collection and analysis"] },
      { step: 2, title: "Usability review", items: ["Heuristic evaluation and interface state analysis", "User journey mapping with friction point identification", "Accessibility compliance assessment"] },
      { step: 3, title: "Improvement prioritization", items: ["Impact-effort matrix and prioritized improvement backlog", "Quick win identification for immediate implementation", "Long-term improvement roadmap planning"] },
      { step: 4, title: "Results presentation", items: ["Findings presentation with expected impact estimates", "Implementation recommendations and resource requirements", "Success measurement and tracking plan"] }
    ],
    deliverablesGroups: [
      {
        title: "Audit Results",
        items: [
          "Comprehensive findings presentation with screenshots",
          "Prioritized improvement backlog with impact estimates",
          "Quick wins list for immediate implementation"
        ]
      },
      {
        title: "Implementation Guide",
        wide: true,
        items: [
          "Detailed improvement specifications with mockups",
          "Success metrics and measurement framework",
          "Resource requirements and timeline estimates"
        ]
      }
    ],
    timelineNote: "Complete audit delivered within 1-2 weeks; implementation recommendations can be acted on immediately.",
    benefits: [
      { title: "Fast identification of improvement opportunities", copy: "Get a clear picture of what's hurting your user experience within 1-2 weeks, not months of investigation." },
      { title: "Prioritized action plan", copy: "Focus your limited resources on changes that will drive the biggest improvement in user satisfaction and business metrics." },
      { title: "Measurable impact tracking", copy: "Clear success metrics help you measure the business impact of UX improvements over time." }
    ],
    faqs: [
      { q: "Do you need access to our analytics data for the audit?", a: "Analytics access helps but isn't required. We can conduct comprehensive usability analysis using heuristic evaluation methods." },
      { q: "Can you implement the recommended improvements after the audit?", a: "Yes, UX audits often transition into design or development engagements to implement the highest-impact recommendations." }
    ],
    approach: [
      { title: "Evidence-based analysis", desc: "Every finding is backed by usability principles, user behavior data, or conversion funnel analysis.", delay: "0.05" },
      { title: "Business impact focus", desc: "All recommendations tie directly to business metrics like conversion rates, user satisfaction, or support burden reduction.", delay: "0.1" },
      { title: "Actionable recommendations", desc: "Every improvement suggestion includes specific implementation guidance and expected impact estimates.", delay: "0.3" }
    ]
  },

  {
    slug: "website-design",
    title: "Website Design Services - High-Converting Marketing Sites",
    headline: "Create marketing websites that explain value clearly and convert visitors",
    heroImage: "/assets/img_placeholder/th-1/web-development-hero.jpg",
    heroAlt: "Modern website design showcasing clear value proposition and call-to-action",
    deliverablesImage: "/assets/img_placeholder/th-1/web-development-main.jpg",
    deliverablesAlt: "Website design deliverables including wireframes, visual designs, and SEO strategy documents.",
    summary:
      "Your website is often the first impression potential customers have of your business. We design and build marketing sites that communicate your value proposition clearly, load fast, rank well in search results, and convert visitors into customers.",
    facts: [
      { k: "Design & Development", v: "2–6 weeks depending on complexity" },
      { k: "Performance Standards", v: "90+ PageSpeed scores" },
      { k: "SEO Optimization", v: "Technical and content SEO built-in" },
      { k: "Best for", v: "B2B SaaS and service businesses" }
    ],
    chips: ["SEO Optimization", "Fast Loading", "Accessibility Compliant", "Conversion Focused"],
    badges: ["Performance Optimized", "Search Ready"],
    footerBadge: "Convert Visitors",
    technologies: ["Next.js", "Tailwind CSS", "MDX", "Content Management", "Vercel"],
    challenges: [
      {
        title: "Websites don't clearly communicate value proposition",
        copy: "Strategic messaging development ensures visitors immediately understand what you do and why it matters to them.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg"
      },
      {
        title: "Poor search rankings limit organic traffic growth",
        copy: "Technical SEO optimization and content strategy improve search visibility and attract qualified organic traffic.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg"
      },
      {
        title: "Slow loading speeds hurt conversion rates",
        copy: "Performance optimization ensures fast loading times that keep visitors engaged and improve search rankings.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg"
      }
    ],
    useCases: [
      { title: "Launch new company or product websites", copy: "Create professional marketing presence that builds credibility and drives qualified leads." },
      { title: "Redesign outdated websites", copy: "Modernize existing sites with better messaging, performance, and conversion optimization." },
      { title: "Build landing pages for marketing campaigns", copy: "Create focused landing pages that align with specific campaigns and maximize conversion rates." }
    ],
    process: [
      { step: 1, title: "Message development", items: ["Ideal customer profile and value proposition clarity", "Competitive analysis and positioning strategy", "Content strategy and SEO keyword research"] },
      { step: 2, title: "Wireframe planning", items: ["Page sections, content hierarchy, and call-to-action placement", "User journey mapping and conversion funnel design", "Mobile-first responsive layout planning"] },
      { step: 3, title: "Visual design", items: ["Component-based design system implementation", "Brand application and visual hierarchy", "Accessibility compliance and usability testing"] },
      { step: 4, title: "Development & launch", items: ["Performance optimization and SEO implementation", "Content management system integration", "Analytics setup and conversion tracking"] }
    ],
    deliverablesGroups: [
      {
        title: "User Experience",
        items: [
          "Site architecture and wireframes",
          "Content strategy and messaging framework",
          "User journey optimization for conversion"
        ]
      },
      {
        title: "User Interface",
        items: [
          "Visual component library and design system",
          "Responsive page designs optimized for conversion",
          "Performance-optimized images and assets"
        ]
      },
      {
        title: "Launch Package",
        wide: true,
        items: [
          "Deployed website with content management system",
          "SEO optimization and search console setup",
          "Analytics implementation and conversion tracking"
        ]
      }
    ],
    timelineNote: "Most marketing websites launch within 2-6 weeks depending on content volume and custom functionality requirements.",
    benefits: [
      { title: "Improved lead generation", copy: "Clear value proposition and optimized conversion paths increase the number of qualified leads from website traffic." },
      { title: "Better search visibility", copy: "Technical SEO optimization and content strategy improve organic search rankings and traffic growth." },
      { title: "Professional credibility", copy: "Modern, fast-loading website design builds trust with potential customers and partners." }
    ],
    faqs: [
      { q: "Do you write all the website content or do we need to provide it?", a: "We can write conversion-optimized content based on your input, or work with content you provide to optimize it for clarity and SEO." },
      { q: "Can you integrate with our existing CRM and marketing tools?", a: "Yes, we integrate with popular tools like HubSpot, Salesforce, Mailchimp, and others to ensure leads flow into your existing processes." }
    ],
    approach: [
      { title: "Conversion-first design", desc: "Every design decision prioritizes helping visitors understand your value and take the next step toward becoming customers.", delay: "0.05" },
      { title: "Performance optimization", desc: "Fast loading speeds and technical excellence improve both user experience and search engine rankings.", delay: "0.1" },
      { title: "SEO foundation", desc: "Technical and content SEO best practices are built into every page to support long-term organic growth.", delay: "0.3" }
    ]
  },

  {
    slug: "web-app-design",
    title: "Web Application Design - Complex Workflow Simplification",
    headline: "Transform complex business workflows into intuitive web experiences",
    heroImage: "/assets/img_placeholder/th-1/content-image-4.jpg",
    heroAlt: "Clean dashboard interface showing complex data in an organized, accessible way",
    summary:
      "Business applications don't have to be complicated and frustrating. We specialize in designing web applications that make complex workflows feel simple—from admin dashboards to data analysis tools to multi-step business processes.",
    facts: [
      { k: "Design Timeline", v: "3–8 weeks based on complexity" },
      { k: "Specialization", v: "Complex workflow simplification" },
      { k: "Design Standards", v: "Accessibility and usability focused" },
      { k: "Best for", v: "B2B applications and internal tools" }
    ],
    chips: ["Design Tokens", "State Management", "Accessibility Compliant", "Workflow Optimization"],
    badges: ["Complex Made Simple", "Business Focused"],
    footerBadge: "Workflow Expert",
    technologies: ["Figma", "Component Systems", "Responsive Design", "Accessibility Tools"],
    challenges: [
      {
        title: "Complex business processes overwhelm users",
        copy: "Progressive disclosure and guided workflows break complex tasks into manageable steps that users can complete successfully.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg"
      },
      {
        title: "Data-heavy interfaces are difficult to navigate",
        copy: "Information hierarchy and smart filtering help users find relevant data quickly without cognitive overload.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg"
      },
      {
        title: "Inconsistent interface patterns slow user adoption",
        copy: "Component-based design systems ensure consistent interactions across all application areas and reduce learning curve.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg"
      }
    ],
    useCases: [
      { title: "Admin dashboard design for business operations", copy: "Create intuitive interfaces that help teams manage customers, data, and processes efficiently." },
      { title: "Data analysis tool interfaces", copy: "Design interfaces that make complex data exploration accessible to non-technical business users." },
      { title: "Multi-step workflow applications", copy: "Simplify complex business processes into guided, step-by-step user experiences." }
    ],
    process: [
      { step: 1, title: "Workflow analysis", items: ["Jobs-to-be-done analysis and user goal mapping", "Current process documentation and pain point identification", "Stakeholder interviews and requirements gathering"] },
      { step: 2, title: "Component system", items: ["Reusable component library and interaction states", "Design token system for consistency and scalability", "Accessibility patterns and keyboard navigation design"] },
      { step: 3, title: "Screen design", items: ["Primary user journey interfaces and edge cases", "Data visualization and information hierarchy design", "Error states, loading states, and empty state design"] },
      { step: 4, title: "Developer handoff", items: ["Component specifications and implementation guidelines", "Responsive behavior and interaction documentation", "Accessibility requirements and testing procedures"] }
    ],
    deliverablesGroups: [
      {
        title: "Design System",
        items: [
          "Component library with interaction specifications",
          "Complete screen designs with developer handoff documentation",
          "Design tokens and responsive behavior guidelines"
        ]
      },
      {
        title: "Implementation Guide",
        wide: true,
        items: [
          "User flow documentation and acceptance criteria",
          "Accessibility compliance checklist and testing procedures",
          "Performance considerations and optimization recommendations"
        ]
      }
    ],
    timelineNote: "Complex application design typically takes 3-8 weeks depending on workflow complexity and number of user types.",
    benefits: [
      { title: "Improved user productivity", copy: "Simplified workflows and intuitive interfaces help users complete tasks faster and with fewer errors." },
      { title: "Reduced training and support costs", copy: "Self-explanatory interfaces reduce onboarding time and support ticket volume significantly." },
      { title: "Higher user satisfaction and adoption", copy: "Well-designed business applications increase user satisfaction and reduce resistance to new tools." }
    ],
    faqs: [
      { q: "Can you design for existing technical constraints and legacy systems?", a: "Yes, we work within technical limitations while finding creative solutions to improve user experience." },
      { q: "Do you conduct user research as part of the design process?", a: "We can include user interviews and usability testing, or work with insights from your existing user research." }
    ],
    approach: [
      { title: "Workflow-first design", desc: "Every interface decision starts with understanding the business workflow and user goals, not aesthetic preferences.", delay: "0.05" },
      { title: "Progressive complexity", desc: "Complex features are introduced gradually with smart defaults and progressive disclosure to prevent overwhelm.", delay: "0.1" },
      { title: "Accessibility integration", desc: "Accessibility features are designed into every component from the start, not added as an afterthought.", delay: "0.3" }
    ]
  },

  {
    slug: "mobile-app-development",
    title: "Mobile App Development - End-to-End iOS & Android Development",
    headline: "Build and launch mobile apps from concept to App Store success",
    heroImage: "/assets/img_placeholder/th-1/mobile-app-development-hero.jpg",
    heroAlt: "Mobile app running on both iOS and Android devices",
    deliverablesImage: "/assets/img_placeholder/th-1/mobile-app-development-main.jpg",
    deliverablesAlt: "Mobile app development deliverables including wireframes, user flows, and high-fidelity prototypes.",
    summary:
      "Take your mobile app idea from design to deployed reality. We handle the entire development process including App Store optimization, beta testing, user analytics integration, and post-launch support to ensure your app succeeds in competitive mobile markets.",
    facts: [
      { k: "Development Timeline", v: "8–14 weeks from start to App Store launch" },
      { k: "Platform Support", v: "iOS, Android, or cross-platform" },
      { k: "Quality Standards", v: "App Store compliance and performance optimization" },
      { k: "Best for", v: "Consumer and B2B mobile applications" }
    ],
    chips: ["iOS Native", "Android Native", "Cross-Platform Options", "App Store Optimization"],
    badges: ["Store Ready", "Performance Optimized"],
    footerBadge: "Launch Success",
    technologies: ["React Native", "Native iOS/Android", "App Store Optimization", "Analytics Integration"],
    challenges: [
      {
        title: "App Store rejection delays launch and wastes development time",
        copy: "Platform-compliant development and pre-submission review ensure smooth App Store approval on first submission.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg"
      },
      {
        title: "Poor app performance hurts user retention",
        copy: "Performance optimization and memory management ensure smooth operation across device types and OS versions.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg"
      },
      {
        title: "No user analytics means flying blind after launch",
        copy: "Built-in analytics and crash reporting provide immediate insights into user behavior and app stability.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg"
      }
    ],
    useCases: [
      { title: "Launch consumer mobile applications", copy: "Build engaging mobile experiences that attract users, drive downloads, and generate positive App Store reviews." },
      { title: "Create B2B mobile tools", copy: "Develop productivity apps for field workers, sales teams, or customers who need mobile access to business systems." },
      { title: "Extend web platforms to mobile", copy: "Build companion mobile apps that provide optimized access to existing web application features." }
    ],
    process: [
      { step: 1, title: "Development setup", items: ["Project configuration and development environment setup", "App Store developer account setup and configuration", "Analytics and crash reporting integration planning"] },
      { step: 2, title: "Feature implementation", items: ["User interface development and functionality integration", "Platform-specific feature development and optimization", "Third-party service integration and API development"] },
      { step: 3, title: "Quality assurance", items: ["Device testing and end-to-end quality assurance", "Performance optimization and memory usage analysis", "App Store submission preparation and review"] },
      { step: 4, title: "App Store launch", items: ["Store submission, analytics integration, and launch support", "Beta testing coordination and feedback incorporation", "Post-launch monitoring and optimization support"] }
    ],
    deliverablesGroups: [
      {
        title: "Mobile Application",
        items: [
          "Production-ready mobile application for iOS and Android",
          "App Store compliance and optimization",
          "Performance monitoring and crash reporting integration"
        ]
      },
      {
        title: "Launch Package",
        items: [
          "App Store marketing assets and descriptions",
          "User analytics and crash reporting integration",
          "Beta testing coordination and user feedback collection"
        ]
      },
      {
        title: "Support Documentation",
        wide: true,
        items: [
          "User onboarding and help documentation",
          "App maintenance and update procedures",
          "Performance monitoring and optimization guidelines"
        ]
      }
    ],
    timelineNote: "Most mobile apps launch within 8-14 weeks including App Store submission and approval process.",
    benefits: [
      { title: "Fast App Store approval", copy: "Platform-compliant development practices ensure smooth approval process without costly delays or rejections." },
      { title: "Optimized user experience", copy: "Native platform patterns and performance optimization create engaging experiences that drive positive reviews." },
      { title: "Launch-ready from day one", copy: "Analytics, crash reporting, and monitoring systems provide immediate insights into app performance and user behavior." }
    ],
    faqs: [
      { q: "Do you develop native iOS/Android apps or use cross-platform frameworks?", a: "We recommend the best approach based on your specific needs—native for performance-critical apps, cross-platform for faster development and maintenance." },
      { q: "Can you help with ongoing App Store optimization after launch?", a: "Yes, we provide post-launch support including analytics review, user feedback analysis, and App Store listing optimization." }
    ],
    approach: [
      { title: "Platform excellence", desc: "Every app is optimized for the specific platform guidelines and user expectations of iOS and Android users.", delay: "0.05" },
      { title: "Launch preparation", desc: "App Store optimization, beta testing, and analytics integration ensure successful launch and post-launch insights.", delay: "0.1" },
      { title: "Performance first", desc: "Memory management, battery optimization, and smooth animations create experiences that users love and recommend.", delay: "0.3" }
    ]
  },

  {
    slug: "no-code-development",
    title: "No-Code Development - Rapid Prototyping & Internal Tools",
    headline: "Build functional applications quickly using no-code and low-code platforms",
    heroImage: "/assets/img_placeholder/th-1/app-development-hero.jpg",
    heroAlt: "No-code application builder interface showing drag-and-drop functionality",
    deliverablesImage: "/assets/img_placeholder/th-1/app-development-main.jpg",
    deliverablesAlt: "No-code development deliverables including workflow diagrams, platform configurations, and user guides.",
    summary:
      "Sometimes you need to move fast and validate ideas before investing in custom development. We build functional applications, internal tools, and process automation using modern no-code platforms—perfect for rapid prototyping and business process optimization.",
    facts: [
      { k: "Development Speed", v: "1–4 weeks for most no-code projects" },
      { k: "Platform Focus", v: "Business process automation" },
      { k: "Integration Capability", v: "Connect existing business systems" },
      { k: "Best for", v: "Internal tools and rapid validation" }
    ],
    chips: ["Rapid Prototyping", "Process Automation", "Internal Tools", "Business Integration"],
    badges: ["Fast Delivery", "Business Process"],
    footerBadge: "Rapid Results",
    technologies: ["Notion", "Airtable", "Bubble", "Make/Zapier", "Webflow"],
    challenges: [
      {
        title: "Manual business processes waste time and create errors",
        copy: "Automation workflows eliminate repetitive tasks and ensure consistent, accurate process execution.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-1.svg"
      },
      {
        title: "Custom development takes too long for urgent business needs",
        copy: "No-code solutions deliver functional applications in weeks instead of months, perfect for immediate business needs.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-2.svg"
      },
      {
        title: "Disconnected tools create data silos and inefficiency",
        copy: "Integration automation connects your existing business systems and eliminates manual data transfer between platforms.",
        icon: "/assets/img_placeholder/th-1/service-icon-black-3.svg"
      }
    ],
    useCases: [
      { title: "Internal business process automation", copy: "Automate repetitive workflows like lead qualification, customer onboarding, or data synchronization between systems." },
      { title: "Rapid prototype development for validation", copy: "Build functional prototypes quickly to test ideas with users before investing in custom development." },
      { title: "Customer portal and self-service tools", copy: "Create customer-facing tools for account management, support, or resource access using no-code platforms." }
    ],
    process: [
      { step: 1, title: "Requirements analysis", items: ["User jobs-to-be-done and workflow mapping", "Existing system integration requirements assessment", "Success criteria and measurement planning"] },
      { step: 2, title: "Platform development", items: ["Data structure setup and automation configuration", "User interface design within platform constraints", "Integration setup with existing business systems"] },
      { step: 3, title: "User experience polish", items: ["Permission setup and user experience testing", "Workflow optimization and error handling", "User training material creation"] },
      { step: 4, title: "Launch and handoff", items: ["Documentation creation and team training", "Monitoring setup and maintenance procedures", "Scaling recommendations and future development planning"] }
    ],
    deliverablesGroups: [
      {
        title: "No-Code Solution",
        items: [
          "Functional application with user interface",
          "Automation workflows and business integrations",
          "User permission setup and access management"
        ]
      },
      {
        title: "Documentation Package",
        wide: true,
        items: [
          "Platform configuration documentation",
          "User training materials and how-to guides",
          "Maintenance procedures and troubleshooting guides"
        ]
      }
    ],
    timelineNote: "Most no-code projects deliver functional results within 1-4 weeks depending on complexity and integration requirements.",
    benefits: [
      { title: "Immediate business value", copy: "Start seeing productivity improvements and process automation benefits within weeks, not months." },
      { title: "Lower risk and investment", copy: "Validate ideas and workflows with minimal upfront investment before committing to custom development." },
      { title: "Easy maintenance and updates", copy: "No-code platforms enable your team to make updates and improvements without technical expertise." }
    ],
    faqs: [
      { q: "When should I choose no-code over custom development?", a: "No-code is perfect for rapid prototyping, internal tools, and validating ideas before investing in custom development. For customer-facing products at scale, custom development usually provides better user experience and performance." },
      { q: "Can no-code solutions integrate with our existing business systems?", a: "Yes, modern no-code platforms have extensive integration capabilities with CRMs, databases, payment systems, and business applications." }
    ],
    approach: [
      { title: "Business process first", desc: "Every no-code solution starts with understanding your business workflow and optimization opportunities.", delay: "0.05" },
      { title: "Integration focused", desc: "Connect no-code solutions with your existing business systems to eliminate data silos and manual work.", delay: "0.1" },
      { title: "Evolution planning", desc: "Design no-code solutions that can evolve into custom development as your needs grow and scale.", delay: "0.3" }
    ]
  }
];

/** Quick lookup map for O(1) access */
const SERVICE_MAP = Object.fromEntries(ALL_SERVICES.map((s) => [s.slug, s]));

/** Return a service object by slug (undefined if not found) */
export function getService(slug) {
  if (!slug) return undefined;
  return SERVICE_MAP[String(slug)];
}

/** Convenience: list all services (already ordered for your site nav) */
export function listServices() {
  return ALL_SERVICES;
}