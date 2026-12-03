import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';

const workshops = [
  {
    title: 'Copilot Customization',
    description:
      'A comprehensive workshop covering instructions, prompts, agents, skills, orchestration, integrations, and agentic workflows.',
    modules: 8,
    duration: 'Full day',
    level: 'Beginner → Advanced',
    link: '/workshops/copilot-customization',
  },
  {
    title: 'Immersive Experience',
    description:
      'A scenario-based workshop using the GitHub Copilot app, IDE, CLI, custom agents, security tools, and automations.',
    modules: 14,
    duration: 'Full day',
    level: 'Beginner → Advanced',
    link: '/workshops/immersive-experience',
  },
];

const labs = [
  {
    title: 'Copilot CLI: Zero to Hero',
    description: 'Master the GitHub Copilot CLI from the ground up.',
    duration: '~1 hour',
    level: 'Beginner',
    link: '/labs/copilot-cli-zero-to-hero',
  },
  {
    title: 'Getting Work Done with GitHub Copilot App',
    description: 'Coordinate a product launch with sessions, canvases, and automations. No coding required.',
    duration: '~75–90 min',
    level: 'Beginner',
    link: '/labs/getting-work-done-with-copilot-app',
  },
  {
    title: 'Copilot SDK',
    description: 'Learn how to use the Copilot SDK to integrate Copilot in your app.',
    duration: '~1 hour',
    level: 'Beginner',
    link: '/labs/copilot-sdk',
  },
  {
    title: 'MCP - Atlassian Jira & Confluence',
    description: 'Use MCP to integrate with Jira and Confluence, creating an agent that can interact with both tools.',
    duration: '~30 min',
    level: 'Intermediate',
    link: '/labs/mcp-atlassian',
  },
  {
    title: 'Agentic Workflows Repo Analyzer',
    description: 'Create a GitHub Agentic Workflow for automated weekly repository health reports.',
    duration: '~45 min',
    level: 'Intermediate',
    link: '/labs/agentic-workflows-repo-analyzer',
  },
  {
    title: 'Customization in 90 Minutes',
    description: 'Build an SDLC multi-agent framework with skills, agents, orchestration, and model optimization.',
    duration: '~90 min',
    level: 'Intermediate',
    link: '/labs/customization-in-90-minutes',
  },
  {
    title: 'Context Engineering — Every Token Counts',
    description: 'Measure, optimize, and engineer AI context windows — cutting token waste and reducing costs.',
    duration: '~2 hours',
    level: 'Intermediate',
    link: '/labs/context-engineering-lab',
  },
  {
    title: 'APM in 60 Minutes',
    description: 'Package, publish, and consume AI agent primitives with APM — build a plugin repo and a marketplace repo.',
    duration: '~60 min',
    level: 'Intermediate',
    link: '/labs/apm-in-60-minutes',
  },
  {
    title: 'Increasing velocity with Copilot — Memory, Automations, and Cloud Sandboxes',
    description: 'Keep knowledge with Copilot Memory, keep work running with automations, and run sessions in cloud sandboxes.',
    duration: '~30 min',
    level: 'Intermediate',
    link: '/labs/Increasing-velocity-with-copilot',
  },
  {
    title: 'Build Your MCP Server',
    description: 'Create your first MCP server and learn how to integrate it with various tools and agents.',
    duration: '~1 hour',
    level: 'Advanced',
    link: '/labs/build-your-mcp-server',
  },
];

function HeroBanner() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className="hero-banner">
      <div className="container">
        <h1 className="hero-banner__title">{siteConfig.title}</h1>
        <p className="hero-banner__subtitle">{siteConfig.tagline}</p>
        <div className="hero-banner__actions">
          <Link className="button button--primary button--lg" to="/onboarding">
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}

function WorkshopCard({title, description, modules, duration, level, link}) {
  return (
    <div className="col col--6">
      <Link to={link} className="card-link">
        <div className="card">
          <div className="card__header">
            <div className="card__icon">📘</div>
            <h3>{title}</h3>
          </div>
          <div className="card__body">
            <p>{description}</p>
          </div>
          <div className="card__footer">
            <span className="badge badge--primary">{modules} modules</span>
            <span className="badge badge--secondary">{duration}</span>
            <span className="badge badge--info">{level}</span>
          </div>
        </div>
      </Link>
    </div>
  );
}

function LabCard({title, description, duration, level, link}) {
  return (
    <div className="col col--4">
      <Link to={link} className="card-link">
        <div className="card card--lab">
          <div className="card__header">
            <div className="card__icon">🧪</div>
            <h3>{title}</h3>
          </div>
          <div className="card__body">
            <p>{description}</p>
          </div>
          <div className="card__footer">
            <span className="badge badge--secondary">{duration}</span>
            <span className="badge badge--info">{level}</span>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title="Home" description={siteConfig.tagline}>
      <HeroBanner />
      <main className="landing-main">
        <section id="workshops" className="landing-section">
          <div className="container">
            <h2 className="landing-section__title">Workshops</h2>
            <p className="landing-section__subtitle">
              Structured, multi-module learning paths that guide you from fundamentals to advanced topics.
            </p>
            <div className="row">
              {workshops.map((props, idx) => (
                <WorkshopCard key={idx} {...props} />
              ))}
            </div>
          </div>
        </section>
        <section id="labs" className="landing-section landing-section--alt">
          <div className="container">
            <h2 className="landing-section__title">Hands-on Labs</h2>
            <p className="landing-section__subtitle">
              Self-contained learning experiences ranging from quick exercises to in-depth labs.
            </p>
            <div className="row">
              {labs.map((props, idx) => (
                <LabCard key={idx} {...props} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
