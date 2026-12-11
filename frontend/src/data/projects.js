// Add an object for each project. Leave description blank until you're ready.
// Images can live in public/projects/ and use a path like '/projects/my-app.png'.
// Example (replace with your own project, then uncomment):
// {
//   id: 'my-project',
//   title: 'My project',
//   description: 'What it does and the problem it solves.',
//   category: 'Web apps',
//   tags: ['React', 'CSS'],
//   image: '/projects/my-app.png',
//   liveUrl: 'https://your-project.com',
//   githubUrl: 'https://github.com/your-name/your-project',
//   details: 'Optional: what you built, learned, or would improve.',
// },
export const projects = [
  {
    id: 'viewpoint',
    title: 'Viewpoint',
    icon: 'mountain',
    description: '', // Add your description here later.
    category: 'Mobile apps',
    tags: ['React Native', 'Expo'],
    githubUrl: 'https://github.com/ayushj15234/Viewpoint',
  },
  {
    id: 'umd-simulator',
    title: 'UMD Simulator',
    icon: 'campus',
    category: 'Games',
    tags: ['React', 'Three.js', 'JavaScript', 'Cloudflare', 'SQLite'],
    description: "A 1:1 walkable 3D replica of UMD's campus, procedurally generated from OpenStreetMap buildings and real elevation data, with real-time multiplayer for up to 8 players per lobby. Won the App Development Club bootcamp hackathon.",
    details: "Co-developed with a team in Three.js, with a React UI for quests, vehicles, and an in-game time system. Multiplayer runs on a serverless Cloudflare backend: WebSocket-based Durable Objects, REST APIs, and a D1 SQLite database that stores global leaderboards behind Google OAuth sign-in.",
  },
]
