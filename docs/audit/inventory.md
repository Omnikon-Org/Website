# Omnikon 2.0 — Page, Link & Content Inventory

Total HTML pages in build: **19** (`pages/*.html` and `pages/blog/*.html`).

---

## 1. Page & Link Inventory

### Core & Company-Adjacent Pages
| Page | Current Role | Internal Links | Dead / `#` / `javascript:` Links | External URLs |
| --- | --- | --- | --- | --- |
| `pages/index.html` | Homepage (community-focused) | `index.html`, `achievements.html`, `projects.html`, `blogs.html`, `docs.html`, `about.html`, `contact.html` | `#` (footer LinkedIn, "Explore Events"); `javascript:void(0)` (`openHackathonWindow()` in stats bar) | `https://github.com/Omnikon-Org`, `https://github.com/orgs/Omnikon-Org/repositories`, `https://discord.gg/yWtjK2Tb8T`, `https://unstop.com/hackathons/omnikon-national-hackathon-2026-omnikon-1715716`, `https://hackathon-website-sooty-delta.vercel.app/`, `https://github.com/Omnikon-Org/Astrodex`, `https://github.com/Omnikon-Org/CNTRL`, `https://github.com/Omnikon-Org/IssuesSwipe`, `https://issues-swipe-eta.vercel.app/` |
| `pages/about.html` | About (community-focused) | `index.html`, `achievements.html`, `projects.html`, `blogs.html`, `contact.html`, `docs.html`, `about.html` | `#` (footer LinkedIn) | `https://github.com/Omnikon-Org`, `https://discord.gg/yWtjK2Tb8T` |
| `pages/contact.html` | Contact (community subjects only) | `index.html`, `achievements.html`, `projects.html`, `blogs.html`, `docs.html`, `about.html`, `contact.html` | `#` (footer LinkedIn) | `https://github.com/Omnikon-Org`, `https://discord.gg/yWtjK2Tb8T` |
| `pages/projects.html` | Projects Explorer (client-fetched) | `index.html`, `achievements.html`, `projects.html`, `blogs.html`, `docs.html`, `about.html`, `contact.html` | `#` (footer LinkedIn) | `https://github.com/Omnikon-Org`, `https://github.com/orgs/Omnikon-Org/projects?query=is%3Aopen`, `https://discord.gg/yWtjK2Tb8T` |
| `pages/blogs.html` | Blog Index + public Admin UI | `index.html`, `achievements.html`, `projects.html`, `blogs.html`, `blog/getting-started-open-source.html`, `blog/hackathon-guide-2026.html`, `blog/building-scalable-web-apps.html`, `docs.html`, `about.html`, `contact.html` | `#` (footer LinkedIn) | `https://github.com/Omnikon-Org`, `https://discord.gg/yWtjK2Tb8T` |

### Blog Articles (`pages/blog/`)
| Page | Notes | Internal Links | Dead / `javascript:` Links | External URLs |
| --- | --- | --- | --- | --- |
| `pages/blog/building-scalable-web-apps.html` | Drifted nav (`About`, `Blog`, `Projects`); dated Aug 24, 2026 | `../index.html`, `../about.html`, `../blogs.html`, `../projects.html`, `../privacy.html`, `../terms.html`, `../contact.html` | None | `https://github.com/Omnikon-Org` |
| `pages/blog/getting-started-open-source.html` | Drifted nav; dated Aug 24, 2026 | `../index.html`, `../about.html`, `../blogs.html`, `../projects.html`, `../privacy.html`, `../terms.html`, `../contact.html` | None | `https://github.com/Omnikon-Org` |
| `pages/blog/hackathon-guide-2026.html` | Drifted nav; dated Aug 24, 2026 | `../index.html`, `../about.html`, `../blogs.html`, `../projects.html`, `../privacy.html`, `../terms.html`, `../contact.html` | `javascript:void(0)` (`openHackathonWindow()`) | `https://github.com/Omnikon-Org` |

### Community, Docs & Legal Pages
| Page | Notes | Internal Links | Dead / `#` Links | External URLs |
| --- | --- | --- | --- | --- |
| `pages/achievements.html` | Showcases Hackathon, QuizArena, IssueSwipe, fake Recent Activity | `index.html`, `achievements.html`, `projects.html`, `blogs.html`, `docs.html`, `about.html`, `contact.html` | `#` (footer LinkedIn) | `https://github.com/Omnikon-Org`, `.../Astrodex`, `.../CNTRL`, `.../IssuesSwipe`, `https://issues-swipe-eta.vercel.app/`, `https://discord.gg/yWtjK2Tb8T` |
| `pages/ambassadors.html` | Ambassador landing page (links to leaderboard) | `index.html`, `achievements.html`, `projects.html`, `blogs.html`, `/pages/leaderboard.html` | None | `https://github.com/Omnikon-Org` |
| `pages/leaderboard.html` | Firestore ambassador leaderboard | `index.html`, `achievements.html`, `projects.html`, `blogs.html` | None | `https://github.com/Omnikon-Org` |
| `pages/docs.html` | Contributor documentation | `index.html`, `achievements.html`, `projects.html`, `blogs.html`, `docs.html`, `about.html`, `contact.html` | `#` (footer LinkedIn) | `https://github.com/Omnikon-Org`, `https://discord.gg/yWtjK2Tb8T` |
| `pages/faqs.html` | Community FAQs (drifted nav using `./pages/...` paths!) | `./pages/index.html`, `./pages/faqs.html`, `./pages/guidelines.html`, `./pages/codeOfConduct.html`, `./pages/blogs.html`, `./pages/licence.html`, `index.html`, `projects.html`, `blogs.html`, `achievements.html`, `docs.html`, `about.html`, `contact.html` | `#` (footer LinkedIn) | `https://github.com/Omnikon-Org`, `https://discord.gg/yWtjK2Tb8T` |
| `pages/guidelines.html` | Community Guidelines (drifted nav using `./pages/...` paths!) | Same broken `./pages/...` nav pattern + footer links | `#` (footer LinkedIn) | `https://github.com/Omnikon-Org`, `https://discord.gg/yWtjK2Tb8T` |
| `pages/codeOfConduct.html` | Code of Conduct (drifted nav using `./pages/...` paths!) | Same broken `./pages/...` nav pattern + footer links | `#` (footer LinkedIn) | `https://github.com/Omnikon-Org`, `https://discord.gg/yWtjK2Tb8T` |
| `pages/licence.html` | MIT License (drifted nav using `./pages/...` paths!) | Same broken `./pages/...` nav pattern + footer links | `#` (footer LinkedIn) | `https://github.com/Omnikon-Org`, `https://discord.gg/yWtjK2Tb8T` |
| `pages/privacy.html` | Privacy Policy (still links to `google.com/settings/ads`) | `index.html`, `projects.html`, `blogs.html`, `achievements.html`, `docs.html`, `about.html`, `contact.html` | `#` (footer LinkedIn) | `https://www.google.com/settings/ads`, `https://github.com/Omnikon-Org`, `https://discord.gg/yWtjK2Tb8T` |
| `pages/terms.html` | Terms of Service | `index.html`, `projects.html`, `blogs.html`, `achievements.html`, `docs.html`, `about.html`, `contact.html` | `#` (footer LinkedIn) | `https://github.com/Omnikon-Org`, `https://discord.gg/yWtjK2Tb8T` |
| `pages/r.html` | Referral redirect handler (`omnikon-ref-:id`) | `index.html` | None | `https://unstop.com/hackathons/omnikon-national-hackathon-2026-omnikon-1715716` (in `referral-redirect.js`) |
| `pages/404err.html` | 404 Error Page | `index.html`, `projects.html`, `blogs.html`, `achievements.html`, `docs.html`, `about.html`, `contact.html` | `#` (footer LinkedIn) | `https://github.com/Omnikon-Org`, `https://discord.gg/yWtjK2Tb8T` |

---

## 2. Hardcoded Stats & Fake/Misleading Dynamic Content

1. **Fake "Recent Activity" Feed (`pages/index.html:888`, `pages/achievements.html:257`)**:
   - Hardcoded fallback HTML inside `#recent-activity` before/if JS fails: `"Dev PR merged in demon-structureize 2m ago"`, `"New contributor joined: Aman 10m ago"`, etc. Uses legacy `DemonDie` naming.
2. **Homepage Stats Bar (`pages/index.html:210-290`)**:
   - `15` Active Projects, `400+` Students Engaged, `50+` Contributors, `7` Ambassadors, `19+` Repository Stars, `15+` Articles Published (contradicts the 3 articles on `blogs.html`), `1.6K+` Quiz Registrations, `1.4K+` Hackathon Registrations.
3. **Achievements Page (`pages/achievements.html`)**:
   - Count-up targets initialize at `0+ Registrations`, `0K Impressions`, `0 Reviews`, `0% Engineering` and rely on JS intersection/count-up firing.
4. **Duplicated Hackathon Stats (`pages/index.html:362, 458, 492`)**:
   - `₹10,000 Prize Pool` / `₹10K` / `₹10,000`, Unstop, and event duration appear multiple times across the hero pill, stats grid, and hackathon card.
   - Two different external hackathon URLs: `omnikonhackathon.vercel.app` (in `assets/hackathon-window.js`) and `hackathon-website-sooty-delta.vercel.app` (in JSON-LD on `index.html`).
5. **Public Admin UI in `pages/blogs.html`**:
   - Hidden `#add-blog-btn` and full `#add-blog-modal` ("ADD NEW ARTICLE", "ADMIN SECRET", "Scrape Metadata") shipped in the public HTML bundle, plus contradictory `"No Articles Listed"` empty-state markup.
6. **Hacker-Style Micro-Labels & Marquee**:
   - `Building Omnikon OS...` loading/terminal text, `SYS.BLOG.INIT`, `SYS.ABOUT.INIT`, `SYS.COMMUNICATION.INIT`, and 7× repeated `"Build. Learn. Innovate. Compete."` marquee.
