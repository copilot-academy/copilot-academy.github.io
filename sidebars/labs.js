/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  labsSidebar: [
    {
      type: 'doc',
      id: 'index',
      label: 'All Labs',
    },
    {
      type: 'category',
      label: 'Getting Started',
      items: [
        'copilot-cli-zero-to-hero',
        'getting-work-done-with-copilot-app',
        'copilot-sdk',
      ],
    },
    {
      type: 'category',
      label: 'Intermediate',
      items: [
        'building-badge-apps-with-copilot-app',
        'mcp-atlassian',
        'agentic-workflows-repo-analyzer',
        'customization-in-90-minutes',
        'context-engineering-lab',
        'apm-in-60-minutes',
        'Increasing-velocity-with-copilot',
      ],
    },
    {
      type: 'category',
      label: 'Advanced',
      items: [
        'build-your-mcp-server',
      ], 
    },
  ],
};

export default sidebars;
