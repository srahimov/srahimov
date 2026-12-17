// Edit this file to update the site content.

export const profile = {
  name: 'S. Rahimov',
  role: 'AI Engineer · Agentic Systems',
  tagline:
    'I design and ship LLM-powered applications — from retrieval pipelines to multi-agent workflows — with the tooling to observe, evaluate and trust them in production.',
  github: 'https://github.com/srahimov',
  linkedin: 'https://www.linkedin.com/',
  email: '', // add a public contact email to show a mail button
}

export const certification = {
  name: 'LangChain Certified Agent Engineer',
  short: 'LCAE',
  issuer: 'LangChain',
  certificateImage: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/certificate/202921051',
  badgeImage: 'https://api.accredible.com/v1/frontend/credential_website_embed_image/badge/202921051',
  url: 'https://certs.langchain.com/fdf75836-ddce-4b20-94a3-2a779dbf8579',
}

// Second row on the home page: the agent lifecycle, from build to monitor.
export const stack = [
  {
    key: 'build',
    label: 'Build',
    items: ['LangChain', 'LangGraph', 'Deep Agents'],
    blurb:
      'Assemble agents from a model, tools and middleware with LangChain, orchestrate custom workflows with LangGraph, and reach for Deep Agents when the work is long-running.',
    points: [
      'Provider-agnostic models and middleware',
      'Stateful graphs with durable execution and human-in-the-loop',
      'Planning, subagents, virtual filesystem and memory',
    ],
    url: 'https://docs.langchain.com/oss/python/deepagents/overview',
  },
  {
    key: 'test',
    label: 'Test',
    items: ['LangSmith', 'Datasets', 'Experiments', 'Evaluators'],
    blurb:
      'Turn curated cases and real production traces into datasets, run every agent version as an experiment, and compare the scores side by side.',
    points: [
      'LLM-as-judge, code, human and pairwise evaluators',
      'Offline evals before release, online evals in production',
      'Regression testing and backtesting',
    ],
    url: 'https://docs.langchain.com/langsmith/evaluation',
  },
  {
    key: 'deploy',
    label: 'Deploy',
    items: ['LangSmith', 'Agent Server', 'Google ADK', 'Microsoft AutoGen', 'AWS Strands Agents'],
    blurb:
      'Ship agents as durable, streaming APIs on Agent Server — a framework-agnostic runtime that also hosts agents built with other SDKs.',
    points: [
      'Threads, runs, persistence and human-in-the-loop',
      'Cron jobs, webhooks, MCP and A2A endpoints',
      'Managed cloud, hybrid or self-hosted',
    ],
    url: 'https://docs.langchain.com/langsmith/agent-server',
  },
  {
    key: 'monitor',
    label: 'Monitor',
    items: ['LangSmith', 'Trace', 'Debug', 'Observe'],
    blurb:
      'Trace every step an agent takes in production, debug failures from runs and threads, and keep watch on quality as traffic grows.',
    points: [
      'Dashboards for latency, errors, tokens and cost',
      'Automation rules, webhooks and online evaluations',
      'Annotation queues for human feedback',
    ],
    url: 'https://docs.langchain.com/langsmith/observability',
  },
]

export const projects = [
  {
    title: 'Multimodal RAG',
    tech: ['LangChain', 'LangSmith'],
    description:
      'A LangChain-based retrieval system that answers questions over text, images and PDFs, grounding every response in retrieved sources.',
    highlights: ['Text + image + PDF retrieval', 'Grounded, cited answers', 'Live demo on this site'],
    link: '/multimodal-rag',
  },
  {
    title: 'Multimodal Subagent RAG',
    tech: ['LangChain', 'LangGraph'],
    description:
      'A supervisor agent delegates each question to specialist subagents for text, images and tables, then synthesizes one grounded answer.',
    highlights: ['Supervisor / subagent routing', 'Text, vision and table specialists', 'Live demo on this site'],
    link: '/multimodal-subagent-rag',
  },
  {
    title: 'Document Knowledge RAG Assistant',
    tech: ['LangChain', 'LangGraph'],
    description:
      'A Python agentic RAG assistant for Skyview Hotel that searches five current PDFs, cites source documents and supports follow-up questions with conversation memory.',
    highlights: ['Five-document knowledge base', 'Source-cited answers', 'Saved vector index + chat memory'],
    link: 'https://github.com/srahimov/document-knowledge-assistant',
  },
  {
    title: 'Multi-Agent Research Workflow',
    tech: ['LangGraph', 'LangChain'],
    description:
      'A supervisor agent that plans, delegates to researcher and writer agents, and loops until the report passes a quality check.',
    highlights: ['Supervisor / worker graph', 'Persistent memory', 'Human-in-the-loop approval'],
    link: 'https://github.com/srahimov',
  },
  {
    title: 'LLM Observability & Evals Pipeline',
    tech: ['LangSmith', 'LangGraph'],
    description:
      'End-to-end tracing and regression testing for agent runs: prompt versioning, LLM-as-judge scoring and cost / latency dashboards.',
    highlights: ['Trace every step', 'Regression test suites', 'Cost & latency monitoring'],
    link: 'https://github.com/srahimov',
  },
  {
    title: 'Tool-Calling Customer Support Agent',
    tech: ['LangChain', 'LangGraph', 'Supabase'],
    description:
      'Python support copilot for Fox Insurance Service with department routing, permission-checked tools and persistent human approval for ticket updates.',
    highlights: ['Typed tools & structured output', 'Approve, edit or reject updates', 'Postgres conversation memory'],
    link: 'https://github.com/srahimov/customer-support-pilot',
  },
]

// Work Experience graph: skills orbiting the center node.
export const skills = [
  'Agentic RAG',
  'Agentic AI',
  'Tool Calling',
  'Python',
  'Hallucination Detection',
  'Structured Output',
  'Prompt Engineering',
  'Salesforce',
  'Go HighLevel',
  'Canva',
  'Playwright',
  'GitHub',
  'Postgres',
  'Authentication',
  'Authorization',
  'Agentic Workflows',
]
