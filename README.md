# stub-y49uil4r

Generic stub page for services under development in the **y49uil4r** ecosystem.

**Live:** [https://stub.y49uil4r.com](https://stub.y49uil4r.com)

---

## What is this?

A single-page stub that serves as a **placeholder** for any service in the y49uil4r ecosystem that is not yet available.

It detects the current subdomain and displays the service name and domain dynamically, so the same HTML serves all subdomains.

## Features

- **Generic** — one page for all services under development
- **Dynamic** — detects the subdomain and shows the service name
- **Minimalist** — no images, no slideshow, no columns
- **Coherent** — same design as the hub (Inter + JetBrains Mono, slate + blue)
- **Optimized** — Tailwind v4 build time, external JS
- **Prevents broken links** — no more 404s on unfinished services

## Ecosystem

| Service | Domain |
| :--- | :--- |
| About me | `me.y49uil4r.com` |
| Portfolio | `port.y49uil4r.dev` |
| My Books | `books.y49uil4r.dev` |
| Experiments | `lab.y49uil4r.dev` |
| System Health | `status.y49uil4r.dev` |

## How to change a service status

Each service in the ecosystem has a **status** that determines how it is displayed on the stub page.

### Available statuses

| Status | Color | Icon | When to use |
| :--- | :--- | :--- | :--- |
| `planning` | Slate | `drafting-compass` | The service is planning but work hasn't started |
| `in-progress` | Amber | `hammer` | The service is being actively built |
| `in-review` | Blue | `eye` | The service is built and being validated |
| `live` | Emerald | `check-circle` | The service is publicly available |
| `deprecated` | Rose | `archive` | The service has been retired |

### Where to change it

Open `src/app.js` and find the `ecosystem` array:

```javascript
const ecosystem = [
    { domain: 'me.y49uil4r.com', name: 'About me', icon: 'user' },
    { domain: 'port.y49uil4r.dev', name: 'Portfolio', icon: 'briefcase' },
    { domain: 'books.y49uil4r.dev', name: 'My Books', icon: 'book-open' },
    { domain: 'lab.y49uil4r.dev', name: 'Experiments', icon: 'flask-conical' },
    { domain: 'status.y49uil4r.dev', name: 'System Health', icon: 'activity' }
];
```

Change the `status` value for the service you want to update:

```javascript
// Before
{ domain: 'me.y49uil4r.com', name: 'Personal Website', status: 'planning' }

// After
{ domain: 'me.y49uil4r.com', name: 'Personal Website', status: 'in-progress' }
```

### Apply the change

```bash
npm run build
```

Then commit and push:

```bash
git add .
git commit -m "chore: update Personal Website status to in-progress"
git push origin main
```

Cloudflare Pages will rebuild and deploy automatically.

### What changes visually

Each status configures:

- **Badge** — background, text color, and dot color
- **Icon** — Lucide icon and its color
- **Title** — heading text
- **Description** — paragraph text
- **CTA** — button text, color, and link
- **Links** — hover color for "Report an issue" and license links

### Adding a new status

If you need a new status (e.g., `beta`, `maintenance`, `archived`):

1. Add it to `statusConfig` in `src/app.js`:

```javascript
'beta': {
    label: 'Beta',
    icon: 'flask-conical',
    badgeBg: 'bg-violet-50',
    badgeText: 'text-violet-700',
    dot: 'bg-violet-500',
    dotPing: 'bg-violet-400',
    iconBg: 'bg-violet-50',
    iconColor: 'text-violet-600',
    title: 'Service in beta',
    description: 'This service is available in beta. Use it with caution.',
    cta: 'Open beta',
    ctaLink: null,
    ctaBg: 'bg-violet-600 hover:bg-violet-700',
    ctaShadow: 'shadow-violet-500/20',
    linkColor: 'text-slate-400 hover:text-violet-600',
    licenseColor: 'text-slate-400 hover:text-violet-600'
}
```

2. Use it in the `ecosystem` array:

```javascript
{ domain: 'me.y49uil4r.com', name: 'Personal Website', status: 'beta' }
```

3. Rebuild:

```bash
npm run build
```

## Stack

- **Framework:** Vanilla HTML, CSS, JavaScript
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (build time)
- **Fonts:** [Inter](https://fonts.google.com/specimen/Inter), [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- **Hosting:** [Cloudflare Pages](https://pages.cloudflare.com/)

## Structure
```text
stub-y49uil4r/
├── index.html                    # The stub page
├── src/
│   ├── input.css                 # Tailwind directives
│   └── app.js                    # JavaScript
├── dist/                         # Generated (gitignored)
├── package.json
├── .gitignore
├── LICENSE                       # MIT (code)
├── LICENSE-CONTENT               # All Rights Reserved (content)
└── README.md
```

## License

### Code
All source code is licensed under the **MIT License**. See [LICENSE](LICENSE).

### Content
All personal and professional content is **All Rights Reserved**. See [LICENSE-CONTENT](LICENSE-CONTENT).

## Contact

- **Email:** hello@y49uil4r.com
- **GitHub:** [@y49uil4r](https://github.com/y49uil4r)
- **Website:** [https://y49uil4r.com](https://y49uil4r.com)

---

**Fast & Secure by Design.**
**Teaching is also securing.**