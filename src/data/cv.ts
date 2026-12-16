export const person = {
  name: 'Pavels Sisojevs',
  title: 'Product engineering lead',
  headline: 'Hands-on engineering leader',
  location: 'Zurich, Switzerland',
  email: 'pavels.sisojevs@gmail.com',
  links: {
    github: 'https://github.com/the-pavels',
    linkedin: 'https://www.linkedin.com/in/pavels-sisojevs-10601534',
  },
};

export const profile =
  'I lead product teams without stepping away from the codebase. In 15+ years of engineering, I’ve built financial platforms, real-time systems serving millions of users, and AI tools that help protect users and make engineering teams more effective.';

// `key: true` marks what the TL;DR view keeps; everything else shows only in the full CV.
// A role's scope always shows; its tech list never does in TL;DR.
export type Bullet = { text: string; key?: boolean };

export type Role = {
  company: string;
  role: string;
  start: string;
  end: string;
  scope?: string;
  bullets: Bullet[];
  tech: string[];
};

export const experience: Role[] = [
  {
    company: 'Chatroulette',
    role: 'Product engineering lead',
    start: 'May 2020',
    end: 'Sep 2026',
    scope:
      'Led a team of about 15 across product and engineering for a video chat platform with millions of monthly users. Set the roadmap, hired and mentored engineers, and oversaw delivery across web, mobile and infrastructure.',
    bullets: [
      { text: 'Built the first paid features, internal currency and payment flows, then tested package pricing through conversion experiments.', key: true },
      { text: 'Designed the AI moderation pipeline, reporting flows and safety tools that helped secure approval on the App Store and Google Play.', key: true },
      { text: 'Moved core services from managed cloud infrastructure to a self-hosted Kubernetes cluster on Hetzner, cutting infrastructure costs by about 80%.', key: true },
      { text: 'Designed and ran the WebRTC infrastructure that matched thousands of concurrent video chat users at peak.', key: true },
      { text: 'Launched and maintained the React Native mobile apps for iOS and Android.' },
      { text: 'Owned architecture, deployment, observability, and reliability decisions across the platform.' },
      { text: 'Moved the team to AI-assisted development, bringing AI coding tools and LLM-powered workflows into every stage of the development lifecycle.' },
      { text: 'Ran and supported dozens of product experiments across activation, engagement, monetization, and safety.' },
    ],
    tech: ['Scala', 'TypeScript', 'React', 'React Native', 'WebRTC', 'WebSockets', 'Kubernetes', 'Postgres', 'Redis', 'GitOps', 'CI/CD'],
  },
  {
    company: 'Leonteq Securities AG',
    role: 'Lead Scala developer',
    start: 'Sep 2018',
    end: 'Apr 2020',
    scope:
      'Led development and maintenance of the financial platform used to manage a large pension fund, coordinating a distributed team of around 10 engineers.',
    bullets: [
      { text: 'Drove the backend migration from the legacy system to the new platform.', key: true },
      { text: 'Improved performance, processing time, and reliability of the backend services behind day-to-day fund operations.' },
      { text: 'Reduced manual operational work through backend automation and data-processing improvements.' },
    ],
    tech: ['Scala', 'Akka Streams', 'Akka HTTP', 'Cats', 'Cats Effect', 'ZIO', 'Postgres', 'Docker', 'Kubernetes', 'AWS S3', 'GCP', 'BigQuery'],
  },
  {
    company: 'Leonteq Securities AG',
    role: 'Scala developer',
    start: 'Nov 2017',
    end: 'Sep 2018',
    bullets: [
      { text: 'Implemented backend features and maintained a legacy financial platform in a regulated environment.' },
      { text: 'Helped reorganize a microservice-based environment and contributed to modernization of legacy services.' },
      { text: 'Improved code review practices and the reliability of business-critical systems.' },
    ],
    tech: ['Scala', 'Akka', 'Akka Streams', 'Akka HTTP', 'Akka Persistence', 'Play Framework', 'ScalaTest', 'SBT', 'JavaScript', 'AngularJS', 'Oracle DB', 'Docker'],
  },
  {
    company: 'Evolution Gaming',
    role: 'Scala developer',
    start: 'Jul 2013',
    end: 'Oct 2017',
    scope:
      'Joined during a high-growth period, as Evolution scaled its real-time live casino platform to thousands of concurrent players.',
    bullets: [
      { text: 'Built backend services and new features for four high-traffic live games.', key: true },
      { text: 'Participated in the server-side migration from Java to Scala, including a proof of concept, supporting test infrastructure, and architecture collaboration.', key: true },
      { text: 'Built a performance testing system simulating player and casino dealer behavior, helping detect performance issues before release.' },
      { text: 'Created an automated dealer system for QA, saving several hours of manual testing work.' },
      { text: 'Prototyped a new game using event sourcing.' },
      { text: 'Supervised and mentored junior engineers.' },
    ],
    tech: ['Scala', 'Akka', 'Akka HTTP', 'Akka Persistence', 'Play Framework', 'ScalaTest', 'SBT', 'JavaScript', 'CoffeeScript', 'AngularJS', 'MongoDB', 'MySQL'],
  },
  {
    company: 'Accenture Latvia',
    role: 'Scala and Java developer',
    start: 'Jun 2011',
    end: 'Jul 2013',
    bullets: [
      { text: 'Time Warner Cable (Scala): built backend services for a high-scale analytics pipeline processing client-platform events, including playback, volume changes, and other user interaction data.' },
      { text: 'European Commission Taxation and Customs Union (Java): implemented new features and maintained a regulated public-sector enterprise system.' },
    ],
    tech: ['Scala', 'Akka', 'Redis', 'Memcached', 'Kafka', 'Java', 'Maven', 'JDBC', 'Spring', 'Apache Wicket', 'Oracle DB'],
  },
];

export const skills: { area: string; items: string; key?: boolean }[] = [
  { area: 'Core strengths', items: 'Engineering leadership, product engineering, distributed and real-time systems, event-driven architecture, applied AI', key: true },
  { area: 'Backend', items: 'Scala, Rust, Java, Node.js, Akka, Cats, ZIO, Spring, WebSockets, WebRTC, microservices' },
  { area: 'Frontend & mobile', items: 'TypeScript, React, React Native' },
  { area: 'Infrastructure', items: 'Docker, Kubernetes, GitOps, CI/CD, ArgoCD, Ceph, Prometheus, Grafana' },
  { area: 'Data & messaging', items: 'Postgres, Redis, Kafka, Apache Pulsar, BigQuery, AWS S3, Google Cloud Storage' },
  { area: 'Product systems', items: 'Experimentation, moderation systems, payments integration, analytics' },
  { area: 'AI', items: 'Moderation pipelines, AI-assisted development, LLM integrations, agent prototypes, multi-agent simulations' },
];

export const education: { school: string; degree: string; years: string; key?: boolean }[] = [
  { school: 'Riga Technical University', degree: 'MSc in Computer Science', years: '2013 – 2015', key: true },
  { school: 'Riga Technical University', degree: 'BSc in Computer Science', years: '2009 – 2013' },
];

export const languages = [
  { name: 'English', level: 'Fluent' },
  { name: 'Latvian', level: 'Native' },
  { name: 'Russian', level: 'Native' },
  { name: 'German', level: 'B1, working towards B2' },
];
