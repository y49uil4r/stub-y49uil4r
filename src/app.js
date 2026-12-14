// ============================================================
// Copyright (c) 2026 y49uil4r. All Rights Reserved.
// Code licensed under MIT.
// ============================================================

// ============================================================
// Centralized ecosystem configuration with status
// ============================================================
const ecosystem = [
    { domain: 'me.y49uil4r.com', name: 'About me', icon: 'user' },
    { domain: 'port.y49uil4r.dev', name: 'Portfolio', icon: 'briefcase' },
    { domain: 'books.y49uil4r.dev', name: 'My Books', icon: 'book-open' },
    { domain: 'notes.y49uil4r.com', name: 'Notes', icon: 'notebook-text' },
    { domain: 'github.com/orgs/y49-lab', name: 'Lab', icon: 'flask-conical' },
    { domain: 'github.com/orgs/y49-lab/discussions/', name: 'Discussions', icon: 'messages-square'},
    { domain: 'toolbox.y49uil4r.dev', name: 'Toolbox', icon: 'wrench'},
    { domain: 'status.y49uil4r.dev', name: 'System Health', icon: 'activity'}
];

// ============================================================
// Root hub domains (hub lives at the apex of each)
// ============================================================
const hubDomains = {
    'y49uil4r.com': {
        domain: 'y49uil4r.com',
        hub:   '/', 
        email: 'hello@y49uil4r.com',
        reportEmail: 'report@y49uil4r.com'
    },
    'y49uil4r.dev': {
        domain: 'y49uil4r.dev',
        hub:   '/', 
        email: 'hello@y49uil4r.dev',
        reportEmail: 'report@y49uil4r.dev'
    }
};

// ============================================================
// Status configuration
// ============================================================
const statusConfig = {
    'planning': {
        label: 'Planning',
        icon: 'drafting-compass',
        badgeBg: 'bg-slate-100',
        badgeText: 'text-slate-700',
        dot: 'bg-slate-500',
        dotPing: 'bg-slate-400',
        iconBg: 'bg-slate-200',
        iconColor: 'text-slate-400',
        title: 'Service not yet available',
        description: 'This service is currently in planning. It will be announced when it is ready.',
        cta: 'Explore the hub',
        ctaLink: null,
        ctaBg: 'bg-slate-700 hover:bg-slate-800',
        ctaShadow: 'shadow-slate-500/20',
        linkColor: 'text-slate-400 hover:text-slate-700',
        licenseColor: 'text-slate-400 hover:text-slate-700'
    },
    'in-progress': {
        label: 'In Progress',
        icon: 'hammer',
        badgeBg: 'bg-amber-50',
        badgeText: 'text-amber-700',
        dot: 'bg-amber-500',
        dotPing: 'bg-amber-400',
        iconBg: 'bg-amber-50',
        iconColor: 'text-amber-600',
        title: 'Service under construction',
        description: 'This service is being built. It will be available when it reaches production quality.',
        cta: 'Explore the hub',
        ctaLink: null,
        ctaBg: 'bg-amber-600 hover:bg-amber-700',
        ctaShadow: 'shadow-amber-500/20',
        linkColor: 'text-slate-400 hover:text-amber-600',
        licenseColor: 'text-slate-400 hover:text-amber-600'
    },
    'in-review': {
        label: 'In Review',
        icon: 'eye',
        badgeBg: 'bg-blue-50',
        badgeText: 'text-blue-700',
        dot: 'bg-blue-500',
        dotPing: 'bg-blue-400',
        iconBg: 'bg-blue-50',
        iconColor: 'text-blue-600',
        title: 'Service in final review',
        description: 'This service is built and being validated before public release.',
        cta: 'Explore the hub',
        ctaLink: null,
        ctaBg: 'bg-blue-600 hover:bg-blue-700',
        ctaShadow: 'shadow-blue-500/20',
        linkColor: 'text-slate-400 hover:text-blue-600',
        licenseColor: 'text-slate-400 hover:text-blue-600'
    },
    'maintenance': {
        label: 'Maintenance',
        icon: 'wrench',
        badgeBg: 'bg-indigo-50',
        badgeText: 'text-indigo-700',
        dot: 'bg-indigo-500',
        dotPing: 'bg-indigo-400',
        iconBg: 'bg-indigo-50',
        iconColor: 'text-indigo-600',
        title: 'Service under maintenance',
        description: 'This service is temporarily unavailable while we perform scheduled maintenance. We will be back shortly.',
        cta: 'Explore the hub',
        ctaLink: null,
        ctaBg: 'bg-indigo-600 hover:bg-indigo-700',
        ctaShadow: 'shadow-indigo-500/20',
        linkColor: 'text-slate-400 hover:text-indigo-600',
        licenseColor: 'text-slate-400 hover:text-indigo-600'
    },
    'coming-soon': {
        label: 'Coming Soon',
        icon: 'rocket',
        badgeBg: 'bg-sky-50',
        badgeText: 'text-sky-700',
        dot: 'bg-sky-500',
        dotPing: 'bg-sky-400',
        iconBg: 'bg-sky-50',
        iconColor: 'text-sky-600',
        title: 'Service launching soon',
        description: 'This service is almost ready. Stay tuned for the official launch.',
        cta: 'Explore the hub',
        ctaLink: null,
        ctaBg: 'bg-sky-600 hover:bg-sky-700',
        ctaShadow: 'shadow-sky-500/20',
        linkColor: 'text-slate-400 hover:text-sky-600',
        licenseColor: 'text-slate-400 hover:text-sky-600'
    },
    'deprecated': {
        label: 'Deprecated',
        icon: 'archive',
        badgeBg: 'bg-rose-50',
        badgeText: 'text-rose-700',
        dot: 'bg-rose-500',
        dotPing: 'bg-rose-400',
        iconBg: 'bg-rose-50',
        iconColor: 'text-rose-600',
        title: 'Service deprecated',
        description: 'This service has been retired. It is no longer maintained or available.',
        cta: 'Explore the hub',
        ctaLink: null,
        ctaBg: 'bg-rose-600 hover:bg-rose-700',
        ctaShadow: 'shadow-rose-500/20',
        linkColor: 'text-slate-400 hover:text-rose-600',
        licenseColor: 'text-slate-400 hover:text-rose-600'
    }
};

// ============================================================
// Detect current service
// ============================================================
const currentHost = window.location.hostname;

const currentService = ecosystem.find(s =>
    currentHost === s.domain || currentHost.endsWith('.' + s.domain)
) || {
    domain: currentHost,
    name: 'Service',
    status: 'planning'
};

// ============================================================
// Detect which root hub we're served under
// ============================================================
function getRootHub(host) {
    // exact match first (apex)
    if (hubDomains[host]) return hubDomains[host];

    // otherwise, find the longest matching suffix (subdomains)
    const match = Object.keys(hubDomains)
        .filter(root => host === root || host.endsWith('.' + root))
        .sort((a, b) => b.length - a.length)[0];

    return match ? hubDomains[match] : null;
}

const rootHub = getRootHub(currentHost) || {
    domain: 'y49uil4r.com', // Fallback por defecto
    hub:   '/',
    email: 'hello@y49uil4r.com',
    reportEmail: 'report@y49uil4r.com'
};

// ============================================================
// Apply status configuration
// ============================================================
const config = statusConfig[currentService.status] || statusConfig['planning'];

// Badge
const badge = document.getElementById('status-badge');
badge.className = `inline-flex items-center gap-2 px-2.5 py-1 mb-12 text-[10px] font-bold tracking-[0.2em] uppercase rounded-md ${config.badgeBg} ${config.badgeText}`;

// Dot
document.getElementById('status-dot-ping').className = `animate-ping absolute inline-flex h-full w-full rounded-full ${config.dotPing} opacity-75`;
document.getElementById('status-dot').className = `relative inline-flex rounded-full h-2 w-2 ${config.dot}`;

// Label
document.getElementById('status-label').innerText = config.label;

// Icon
document.getElementById('status-icon').className = `w-24 h-24 rounded-full flex items-center justify-center ${config.iconBg}`;
const iconElement = document.getElementById('status-icon-element');
iconElement.setAttribute('data-lucide', config.icon);
iconElement.className = `w-12 h-12 ${config.iconColor}`;

// Title
document.getElementById('service-title').innerText = config.title;

// Description
document.getElementById('service-description').innerText = config.description;

// CTA
const ctaLink = document.getElementById('cta-link');
ctaLink.className = `inline-flex items-center justify-center gap-2 text-white text-sm font-bold px-8 py-3 rounded-lg shadow-md transition-all mb-6 ${config.ctaBg} ${config.ctaShadow}`;
document.getElementById('cta-text').innerText = config.cta;

// For "live"/"beta" states open the service itself; otherwise point to the
// root hub of the domain we're being served under.
let ctaUrl = config.ctaLink;

if (!ctaUrl) {
    if (currentService.status === 'live' || currentService.status === 'beta') {
        ctaUrl = `https://${currentService.domain}`;
    } else {
        // Construimos la URL absoluta hacia el dominio raíz (apex)
        const protocol = window.location.protocol; // http o https
        ctaUrl = `${protocol}//${rootHub.domain}/`;
    }
}

ctaLink.href = ctaUrl;

// Report link — email depends on the root domain we're served under
const reportLink = document.getElementById('report-link');
reportLink.className = `inline-flex items-center gap-2 text-xs transition-colors ${config.linkColor}`;
reportLink.href = `mailto:${rootHub.reportEmail}`;

// Domain
document.getElementById('service-domain').innerText = currentHost;

// Page title
document.getElementById('page-title').innerText = `${currentService.name} [ ${config.label} ]`;

// ============================================================
// Footer Configuration (Dynamic TLD)
// ============================================================

// Configure the link to the ecosystem (uses the detected root domain)
const ecosystemLink = document.getElementById('footer-ecosystem-link');
if (ecosystemLink) {
    const protocol = window.location.protocol;
    ecosystemLink.href = `${protocol}//${rootHub.domain}/`;
    ecosystemLink.className = `transition-colors ${config.licenseColor}`;
}

// Configure the "About y49 Ecosystem" link
const aboutLink = document.getElementById('footer-about-link');
if (aboutLink) {
    aboutLink.className = `transition-colors ${config.licenseColor}`;
}

// Configure the contact link (uses the email from the detected root domain)
const contactLink = document.getElementById('footer-contact-link');
if (contactLink) {
    contactLink.href = `mailto:${rootHub.email}`;
    contactLink.className = `transition-colors ${config.licenseColor}`;
}

// Configure the security.txt link (uses the detected root domain)
const securityLink = document.getElementById('footer-security-link');
if (securityLink) {
    const protocol = window.location.protocol;
    securityLink.href = `${protocol}//${rootHub.domain}/.well-known/security.txt`;
    securityLink.className = `transition-colors ${config.licenseColor}`;
}

// ============================================================
// Initialize Lucide icons
// ============================================================
lucide.createIcons();
