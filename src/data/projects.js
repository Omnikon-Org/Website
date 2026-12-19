// Pre-built project catalog for /work and homepage Selected Work.
// Case-study outcomes marked [TO PROVIDE] are omitted from rendered UI until supplied.

export const FEATURED_CASE_STUDIES = [
  {
    slug: 'issueswipe',
    name: 'IssueSwipe',
    category: 'Open Source',
    tags: ['Open Source', 'Tool'],
    tagline: 'Swipe-based open-source issue discovery built for fast contributor onboarding.',
    logo: '/LogoIssueSwipeLight.png',
    stack: ['Next.js', 'TypeScript', 'Prisma', 'GitHub GraphQL API', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Omnikon-Org/IssuesSwipe',
    liveUrl: 'https://issues-swipe-eta.vercel.app/',
    problem: 'Developers new to open source spend hours sifting through stale or poorly tagged GitHub repositories to find actionable issues.',
    solution: 'Built a focused swipe-and-filter interface backed by the GitHub GraphQL API and Prisma to surface active, well-scoped issues.',
    role: 'Architecture, full-stack web development, GitHub API integration, and deployment.',
    outcome: '', // [TO PROVIDE: verified outcome / adoption metrics for IssueSwipe]
  },
  {
    slug: 'astrodex',
    name: 'Astrodex',
    category: 'Open Source',
    tags: ['Open Source', 'Client-ready product'],
    tagline: 'Interactive 3D space and orbital debris explorer with real-time telemetry visualization.',
    logo: '',
    stack: ['React', 'TypeScript', 'Three.js / WebGL', 'Tailwind CSS'],
    repoUrl: 'https://github.com/Omnikon-Org/Astrodex',
    liveUrl: '',
    problem: 'Orbital tracking and space telemetry datasets are typically locked behind dense, hard-to-navigate engineering tables.',
    solution: 'Designed an interactive 3D Earth and satellite visualization interface making orbital paths and asteroid tracking accessible in the browser.',
    role: '3D web engineering, UI/UX design, and open-source maintenance (selected for GSSoC 2026).',
    outcome: '', // [TO PROVIDE: verified outcome for Astrodex]
  },
  {
    slug: 'cntrl',
    name: 'CNTRL',
    category: 'Tool',
    tags: ['Open Source', 'Tool'],
    tagline: 'AI-powered desktop browser built with Tauri, Rust, and TypeScript featuring hybrid local/cloud AI routing.',
    logo: '',
    stack: ['Tauri', 'Rust', 'TypeScript', 'Local & Cloud AI'],
    repoUrl: 'https://github.com/Omnikon-Org/CNTRL',
    liveUrl: '',
    problem: 'Modern AI workflows force users to copy-paste context between browser tabs and external chat tools.',
    solution: 'Engineered a lightweight native desktop browser with smart navigation and hybrid local/cloud AI routing built directly into the webview.',
    role: 'Systems architecture, Rust/Tauri integration, and AI routing layer (selected for ECSoC 2026).',
    outcome: '', // [TO PROVIDE: verified outcome for CNTRL]
  },
];
