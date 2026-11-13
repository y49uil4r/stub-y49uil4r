// src/404.js

// ============================================================
// Root hub domains (mismo mapa que en el stub)
// ============================================================
const hubDomains = {
    'y49uil4r.com': {
        hub:   '/', // Apunta a la raíz
        email: 'hello@y49uil4r.com'
    },
    'y49uil4r.dev': {
        hub:   '/', // Apunta a la raíz
        email: 'hello@y49uil4r.dev'
    }
};

const currentHost = window.location.hostname;

function getRootHub(host) {
    if (hubDomains[host]) return hubDomains[host];
    const match = Object.keys(hubDomains)
        .filter(root => host === root || host.endsWith('.' + root))
        .sort((a, b) => b.length - a.length)[0];
    return match ? hubDomains[match] : null;
}

const rootHub = getRootHub(currentHost) || {
    hub:   '/', // Fallback local
    email: 'hello@y49uil4r.com'
};


// Actualizar CTA y Enlaces principales
document.getElementById('cta-link').href = rootHub.hub;
document.getElementById('report-link').href = `mailto:${rootHub.email}`;


// Inicializar iconos
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});