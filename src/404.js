// src/404.js

const currentHost = window.location.hostname;
// Detectar TLD (.dev o .com)
const currentTld = currentHost.endsWith('.dev') ? '.dev' : '.com';

// 1. Configurar Email de Reporte (CTA Secondary)
const reportEmail = `report@y49uil4r${currentTld}`;
const reportLink = document.getElementById('report-link');
if (reportLink) {
    reportLink.href = `mailto:${reportEmail}`;
}

// 2. Configurar Enlace de Contacto del Footer
const contactLink = document.getElementById('contact-link');
if (contactLink) {
    contactLink.href = `mailto:hello@y49uil4r${currentTld}`;
}

// 3. Configurar Enlace del Ecosistema del Footer
const ecosystemLink = document.getElementById('ecosystem-link');
if (ecosystemLink) {
    ecosystemLink.href = `https://y49uil4r${currentTld}/`;
}

// 4. Configurar Enlace de Seguridad (security.txt)
const securityLink = document.getElementById('security-link');
if (securityLink) {
    securityLink.href = `https://y49uil4r${currentTld}/.well-known/security.txt`;
}

// 5. El CTA principal siempre apunta a la raíz del dominio actual ("/")
const ctaLink = document.getElementById('cta-link');
if (ctaLink) {
    ctaLink.href = "/";
}

// 6. Inicializar iconos de Lucide
document.addEventListener('DOMContentLoaded', () => {
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});