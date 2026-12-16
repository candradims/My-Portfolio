export const CAPABILITIES = [
  {
    id: 'frontend-development',
    title: 'Frontend Development',
    summary:
      'Responsive web and cross-platform mobile interfaces built with modern component architectures and strict type safety.',
    stack: ['Vue.js', 'React.js', 'React Native', 'Flutter', 'TypeScript', 'Tailwind CSS'],
    icon: 'frontend',
    tone: 'accent',
  },
  {
    id: 'backend-development',
    title: 'Backend Development',
    summary:
      'Structured REST APIs, server-side logic, and relational or document database management for production workloads.',
    stack: ['Express.js', 'Laravel', 'FastAPI', 'Node.js', 'PostgreSQL', 'MySQL', 'MongoDB'],
    icon: 'backend',
    tone: 'surface',
  },
  {
    id: 'quality-assurance',
    title: 'Quality Assurance',
    summary:
      'Systematic verification across manual flows, structured test artifacts, API endpoints, and issue lifecycle tracking.',
    stack: ['Manual Testing', 'Test Cases', 'Test Scenarios', 'REST API Testing', 'Bug Tracking'],
    icon: 'qa',
    tone: 'contrast',
  },
  {
    id: 'devops',
    title: 'DevOps',
    summary:
      'Containerized environments, automated CI/CD workflows, Linux server administration, and VPS deployment.',
    stack: [
      'Docker',
      'CI/CD Pipelines (GitHub Actions / Gitea Actions)',
      'Linux (Ubuntu)',
      'Basic Cloud Deployment (VPS)',
    ],
    icon: 'devops',
    tone: 'tinted',
  },
];

export const TOOLS = [
  { id: 'vscode', name: 'VS Code', iconKey: 'vscode' },
  { id: 'docker', name: 'Docker', iconKey: 'docker' },
  { id: 'git', name: 'Git', iconKey: 'git' },
  { id: 'postman', name: 'Postman', iconKey: 'postman' },
  { id: 'office', name: 'Microsoft Office', iconKey: 'office' },
  { id: 'google-workspace', name: 'Google Workspace', iconKey: 'google' },
  { id: 'jira', name: 'Jira', iconKey: 'jira' },
  { id: 'mongodb', name: 'MongoDB Compass', iconKey: 'mongodb' },
  { id: 'dbeaver', name: 'DBeaver', iconKey: 'dbeaver' },
];
