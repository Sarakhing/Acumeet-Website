/**
 * Central route map. Sections not built yet point at their future paths;
 * the router renders a "Coming soon" placeholder for them.
 */
export const ROUTES = {
  home: '/',
  solutions: {
    overview: '/solutions',
    protect: '/solutions/protect',
    control: '/solutions/control',
    secure: '/solutions/secure',
    govern: '/solutions/govern',
    understand: '/solutions/understand',
    connect: '/solutions/connect',
    emi: '/solutions/enterprise-meeting-intelligence',
  },
  products: '/products',
  /** 02 · Products pages (Figma section 46:30442). `products` above stays the overview path. */
  product: {
    overview: '/products',
    meetingCapture: '/products/meeting-capture',
    aiTranscription: '/products/ai-transcription',
    aiMeetingSummaries: '/products/ai-meeting-summaries',
    actionItemManagement: '/products/action-item-management',
    speakerRecognition: '/products/speaker-recognition',
    aiRedaction: '/products/ai-redaction',
    atlas: '/products/atlas',
    meetingIntelligence: '/products/meeting-intelligence',
    knowledgeRepository: '/products/knowledge-repository',
    analytics: '/products/analytics',
  },
  industries: '/industries',
  /** 04 · Industries pages (Figma section 48:287758). `industries` above stays the overview path. */
  industry: {
    overview: '/industries',
    financialServices: '/industries/financial-services',
    banking: '/industries/financial-services/banking',
    insurance: '/industries/financial-services/insurance',
    executiveMeetings: '/industries/financial-services/executive-meetings',
    creditCommittees: '/industries/financial-services/credit-committees',
    riskCommittees: '/industries/financial-services/risk-committees',
    complianceMeetings: '/industries/financial-services/compliance-meetings',
    fraudInvestigations: '/industries/financial-services/fraud-investigations',
    boardMeetings: '/industries/financial-services/board-meetings',
    auditMeetings: '/industries/financial-services/audit-meetings',
    amlReviews: '/industries/financial-services/aml-reviews',
    customerStrategy: '/industries/financial-services/customer-strategy',
    telecommunications: '/industries/telecommunications',
    publicSector: '/industries/public-sector',
    enterprise: '/industries/enterprise',
    otherRegulated: '/industries/other-regulated-industries',
  },
  useCases: '/use-cases',
  // Use Cases (Figma "05 · Use Cases"); slugs match the header mega menu.
  useCase: {
    overview: '/use-cases',
    executiveBoardMeetings: '/use-cases/executive-board-meetings',
    riskCompliance: '/use-cases/risk-compliance',
    creditInvestmentCommittees: '/use-cases/credit-investment-committees',
    audit: '/use-cases/audit',
    fraudAml: '/use-cases/fraud-aml',
    projectGovernance: '/use-cases/project-governance',
    customerStrategy: '/use-cases/customer-strategy',
    sales: '/use-cases/sales',
    customerSuccess: '/use-cases/customer-success',
    operations: '/use-cases/operations',
    productTeams: '/use-cases/product-teams',
    managementMeetings: '/use-cases/management-meetings',
    enterpriseKnowledgeManagement: '/use-cases/enterprise-knowledge-management',
  },
  security: '/security',
  // Security pages (Figma "06 · Security"); slugs match the header mega menu.
  securityPage: {
    overview: '/security',
    zeroTrust: '/security/zero-trust-architecture',
    identityAccess: '/security/identity-access',
    dataSecurity: '/security/data-security',
    aiSecurity: '/security/ai-security',
    auditMonitoring: '/security/audit-monitoring',
    dataLifecycle: '/security/data-lifecycle',
  },
  trustCenter: '/trust-center',
  // Trust Center pages (Figma "07 · Trust Center"); slugs match the header mega menu.
  trustPage: {
    overview: '/trust-center',
    privacy: '/trust-center/privacy',
    dataProcessing: '/trust-center/data-processing',
    dataResidency: '/trust-center/data-residency',
    subprocessors: '/trust-center/subprocessors',
    securityArchitecture: '/trust-center/security-architecture',
    policies: '/trust-center/policies',
    certifications: '/trust-center/certifications',
    securityDocumentation: '/trust-center/security-documentation',
    trustUpdates: '/trust-center/trust-updates',
  },
  compliance: '/compliance',
  // Compliance pages (Figma "08 · Compliance"); slugs match the header mega menu.
  compliancePage: {
    overview: '/compliance',
    ndpr: '/compliance/ndpr',
    iso27001: '/compliance/iso-27001',
    soc2: '/compliance/soc-2',
    gdpr: '/compliance/gdpr',
    cbn: '/compliance/cbn-requirements',
    financialServices: '/compliance/financial-services',
    dataGovernance: '/compliance/data-governance',
    auditReadiness: '/compliance/audit-readiness',
    regulatorySupport: '/compliance/regulatory-support',
    documentation: '/compliance/documentation',
  },
  integrations: '/integrations',
  // Integrations pages (Figma "09 · Integrations"); slugs match the header mega menu.
  integrationsPage: {
    overview: '/integrations',
    meetingPlatforms: '/integrations/meeting-platforms',
    productivity: '/integrations/productivity',
    identity: '/integrations/identity',
    storage: '/integrations/storage',
    security: '/integrations/security',
    analytics: '/integrations/analytics',
    crm: '/integrations/crm',
    projectManagement: '/integrations/project-management',
    developer: '/integrations/developer-integrations',
  },
  deployment: '/deployment',
  // Deployment pages (Figma "10 · Deployment"). 10.07 Data Residency reuses the Trust Center
  // page (07.06) and 10.11 Implementation the Enterprise page (11.08).
  deploymentPage: {
    overview: '/deployment',
    cloudHosted: '/deployment/cloud-hosted',
    enterpriseHosted: '/deployment/enterprise-hosted',
    customerAzureTenant: '/deployment/customer-azure-tenant',
    byos: '/deployment/byos',
    privateDeployment: '/deployment/private-deployment',
    dataResidency: '/trust-center/data-residency',
    azureArchitecture: '/deployment/azure-architecture',
    highAvailability: '/deployment/high-availability',
    disasterRecovery: '/deployment/disaster-recovery',
    implementation: '/enterprise/implementation',
  },
  enterprise: '/enterprise',
  // Enterprise pages (Figma "11 · Enterprise"). PoC pages nest under Proof of Concept.
  enterprisePage: {
    overview: '/enterprise',
    architecture: '/enterprise/architecture',
    administration: '/enterprise/administration',
    governance: '/enterprise/governance',
    security: '/enterprise/security',
    compliance: '/enterprise/compliance',
    deployment: '/enterprise/deployment',
    implementation: '/enterprise/implementation',
    onboarding: '/enterprise/user-onboarding',
    training: '/enterprise/training',
    changeManagement: '/enterprise/change-management',
    support: '/enterprise/support',
    serviceLevels: '/enterprise/service-levels',
    poc: '/enterprise/proof-of-concept',
    requestPoc: '/enterprise/proof-of-concept/request',
    pocProcess: '/enterprise/proof-of-concept/process',
    pocScope: '/enterprise/proof-of-concept/scope',
    pocSuccess: '/enterprise/proof-of-concept/success-criteria',
  },
  compare: '/compare',
  // Compare pages (Figma "12 · Compare"); slugs match the footer. 12.08 is the /compare overview.
  comparePage: {
    overview: '/compare',
    why: '/why-acumeet',
    aiAssistants: '/compare/ai-meeting-assistants',
    meetingNotes: '/compare/traditional-meeting-notes',
    enterprisePlatforms: '/compare/enterprise-platforms',
    fireflies: '/compare/fireflies',
    otter: '/compare/otter',
    teamsPremium: '/compare/microsoft-teams-premium',
  },
  resources: '/resources',
  // Resources pages (Figma "13 · Resources"); slugs match the header mega menu.
  resourcesPage: {
    overview: '/resources',
    blog: '/resources/blog',
    blogCategories: '/resources/blog/categories',
    blogPost: '/resources/blog/:slug',
    caseStudies: '/resources/case-studies',
    whitepapers: '/resources/whitepapers',
    guides: '/resources/guides',
    reports: '/resources/reports',
    webinars: '/resources/webinars',
    productUpdates: '/resources/product-updates',
    customerStories: '/resources/customer-stories',
    calculator: '/resources/meeting-productivity-calculator',
    documentation: '/resources/documentation',
  },
  developers: '/developers',
  // Developers pages (Figma "14 · Developers"); slugs match the header mega menu.
  developersPage: {
    overview: '/developers',
    api: '/developers/api',
    apiDocumentation: '/developers/api-documentation',
    authentication: '/developers/authentication',
    restApis: '/developers/rest-apis',
    webhooks: '/developers/webhooks',
    integrationGuides: '/developers/integration-guides',
    sdks: '/developers/sdks',
    apiReference: '/developers/api-reference',
    resources: '/developers/resources',
  },
  // Microsoft Bookings page visitors go to after submitting a booking form, to pick a time.
  bookings:
    'https://bookings.cloud.microsoft/book/AcumeetAI1@snapnetsolutions.com/?ismsaljsauthenabled',
  // Help Center (Figma "15 · Help Center"): stands alone, not under /support.
  helpCenter: '/help-center',
  support: '/support',
  // Support pages (Figma "15 · Support"); slugs match the header mega menu. 15.03 Documentation is
  // 13.12 and 15.06 Integration Guides is 14.07.
  supportPage: {
    overview: '/support',
    gettingStarted: '/support/getting-started',
    featureGuides: '/support/feature-guides',
    administration: '/support/administration',
    billing: '/support/billing',
    security: '/support/security',
    troubleshooting: '/support/troubleshooting',
    faqs: '/support/faqs',
    contact: '/support/contact',
    raiseTicket: '/support/raise-a-ticket',
    ticketStatus: '#ticket-status', // modal, not a page (SiteLayout · TicketStatusHost)
    supportPlans: '/pricing#support-plans', // section on the pricing page
  },
  pricing: '/pricing',
  // Pricing pages (Figma "16 · Pricing"). 16.02 Plans is the overview's plan cards and 16.07
  // Contact Sales is ROUTES.contactSales (18.06).
  pricingPage: {
    overview: '/pricing',
    featureComparison: '/pricing/feature-comparison',
    enterprise: '/pricing/enterprise',
    addOns: '/pricing/add-ons',
    faqs: '/pricing/faqs',
  },
  company: '/company',
  // Company pages (Figma "17 · Company").
  companyPage: {
    hub: '/company',
    about: '/company/about',
    snapnet: '/company/about-snapnet',
    technology: '/company/technology',
    securityPhilosophy: '/company/security-philosophy',
    partners: '/company/partners',
    careers: '/company/careers',
    contact: '/company/contact',
    news: '/company/news',
  },
  whyAcumeet: '/why-acumeet', // header mega menu (Solutions footer link)
  getStarted: '/get-started',
  // Get Started pages (Figma "18 · Get Started"). Sign Up is a standalone page (no site nav).
  getStartedPage: {
    overview: '/get-started',
    signUp: '/get-started/sign-up',
    bookDemo: '/get-started/book-a-demo',
    enterpriseDemo: '/get-started/enterprise-demo',
    poc: '/get-started/request-a-poc',
    contactSales: '/get-started/contact-sales',
    contactEnterprise: '/get-started/contact-enterprise-team',
  },
  bookDemo: '/get-started/book-a-demo',
  contactSales: '/get-started/contact-sales',
  signIn: '/sign-in',
  // Web app entry points (external). Nav CTAs link straight to the app.
  appLogin: 'https://app.acumeet.ai/signup-email',
  appGetStarted: 'https://app.acumeet.ai/',
  appSignUp: 'https://app.acumeet.ai/signup', // Google, Microsoft and Slack sign-up
  // Legal pages (Figma "19 · Legal").
  legal: {
    privacy: '/legal/privacy-policy',
    terms: '/legal/terms',
    cookies: '/legal/cookie-policy',
    dpa: '/legal/data-processing-agreement',
    acceptableUse: '/legal/acceptable-use-policy',
    security: '/legal/security-policy',
  },
};

/** Off-site destinations (opened in a new tab). */
export const EXTERNAL = {
  // Meeting Risk Assessment tool (home "Check my risk score").
  riskAssessment: 'https://tools.acumeet.ai/v2.0/',
};
