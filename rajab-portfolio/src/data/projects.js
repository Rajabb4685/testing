// ── YOUR PROJECTS ──────────────────────────────────────────
// Edit this file to add, remove, or update your projects.
// Each project shows as a card on the Projects page.
// ────────────────────────────────────────────────────────────

const projects = [
  {
    id: 'garden-tracker',
    emoji: '🌿',
    number: '01',
    name: 'Garden Tracker',
    shortDesc:
      'A web app to track your plants, watering schedules, and growth over time. Built with React and local storage.',
    tags: ['React', 'CSS', 'JavaScript'],
    fullDesc: [
      'Garden Tracker is a passion project born from forgetting to water plants one too many times. It's a clean, simple web app that lets you log all your plants, set watering reminders, and track growth milestones over time.',
      'The app uses React for the UI and localStorage to persist your data between sessions — no account needed, no data leaving your device. The interface was designed with care: soft greens, readable typography, and a calm layout that doesn't overwhelm.',
      'Building this taught me a lot about state management in React, component design, and how to think about UX from a user-first perspective.',
    ],
    github: 'https://github.com/YOUR_USERNAME/garden-tracker',
    live: '#',
  },
  {
    id: 'note-nest',
    emoji: '📝',
    number: '02',
    name: 'Note Nest',
    shortDesc:
      'A minimal, beautiful note-taking app with markdown support and offline functionality. Clean UI, zero clutter.',
    tags: ['JavaScript', 'HTML', 'CSS'],
    fullDesc: [
      'Note Nest is a minimal note-taking app that prioritizes focus. No accounts, no distractions — just you and your thoughts. Notes are stored locally and support basic markdown formatting.',
      'The biggest challenge was building a smooth markdown preview without relying on heavy libraries. I ended up writing a lightweight parser that handles the essentials: bold, italic, headers, and lists.',
      'The design was inspired by the idea of a notebook — warm paper tones, clean type, and generous breathing room. Sometimes the best interface is the one that stays out of your way.',
    ],
    github: 'https://github.com/YOUR_USERNAME/note-nest',
    live: '#',
  },
  {
    id: 'weather-now',
    emoji: '☁️',
    number: '03',
    name: 'Weather Now',
    shortDesc:
      'A clean weather dashboard that fetches real-time data from an API and displays it beautifully. Responsive on all devices.',
    tags: ['React', 'API', 'Python'],
    fullDesc: [
      'Weather Now is a real-time weather dashboard that pulls data from the OpenWeatherMap API and displays it in a clean, visual way. Search for any city in the world to get current conditions and a 5-day forecast.',
      'On the backend, a small Python script handles API key management and caching — so repeated searches are fast and don't eat through rate limits. The frontend is React, styled with pure CSS.',
      'This was my first real project working with external APIs end-to-end, and it was incredibly rewarding to see live data flowing into a UI I built from scratch.',
    ],
    github: 'https://github.com/YOUR_USERNAME/weather-now',
    live: '#',
  },
];

export default projects;
