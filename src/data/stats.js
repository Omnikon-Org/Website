// Single source of truth for Omnikon public metrics.
// Items marked VERIFY must be confirmed by the founder before final launch.

export const OMNIKON_STATS = {
  // VERIFY: confirm exact hackathon registration count
  hackathonRegistrations: {
    value: 1400,
    display: '1.4K+',
    label: 'Hackathon Registrations',
  },
  // VERIFY: confirm exact quiz registration count
  quizRegistrations: {
    value: 1600,
    display: '1.6K+',
    label: 'Quiz Registrations',
  },
  // VERIFY: confirm contributor count
  contributors: {
    value: 50,
    display: '50+',
    label: 'Contributors',
  },
  // VERIFY: confirm active open-source & product repositories count
  activeProjects: {
    value: 15,
    display: '15',
    label: 'Active Projects',
  },
  // Matches the real number of published articles on /blogs
  publishedArticles: {
    value: 3,
    display: '3',
    label: 'Articles Published',
  },
};
