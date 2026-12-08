export const services = [
  {
    id: 'takeover',
    title: 'Takeover',
    summary:
      'Inheriting a CI/CD or Kubernetes platform nobody fully understands? I take it over, stabilise it, and keep your teams shipping while I fix what is underneath.',
    context: [
      "A health insurer's development platform lost its only engineer. About 50 developers depended on the CI/CD system, and the Kubernetes environment had reached a version that could no longer be upgraded.",
    ],
    work: [
      'I took over the platform while keeping delivery running. First I moved the CI/CD tools to an interim setup, without stopping development.',
      'Then I designed a new Kubernetes environment managed with GitOps, and moved the development workload across completely, followed by part of staging and production.',
    ],
    results: [
      'Developers kept shipping throughout. The platform can now be upgraded and is managed as code.',
      'Build, test, and security scanning run in the pipeline, and quality checks can block a release before it reaches production.',
    ],
  },
  {
    id: 'design',
    title: 'Design',
    summary:
      'Moving to modern clusters without stopping delivery. I plan the move in stages, manage the environment as code, and keep rollback options open until each stage is proven.',
  },
  {
    id: 'security',
    title: 'Security',
    summary:
      'Security checks that developers do not have to fight. Scanning, quality gates, and policy are built into the pipeline, so risky changes are caught before they reach production.',
  },
  {
    id: 'speed-up',
    title: 'Speed-up',
    summary:
      'If developers spend their day waiting on builds and deployments, I rebuild the pipeline so it stops being the bottleneck, using reusable components, caching, and parallel execution.',
    context: [
      "A telecom operator's delivery pipeline had grown from about 70 repositories to more than 150. It was built on Jenkins and Groovy, and developers spent a large part of their day waiting on builds and deployments.",
      'I was the only DevOps engineer, supporting more than 40 developers.',
    ],
    work: [
      'I rebuilt the delivery system as reusable GitLab CI/CD components, written in Bash and Python, so every team gets the same pipeline without copying it.',
      'I added caching and parallel execution.',
    ],
    results: [
      'The full rebuild and deployment time dropped from most of a morning to under an hour.',
      'The speedup came from the pipeline design, not from more hardware resources.',
    ],
  },
  {
    id: 'ai',
    title: 'AI',
    summary:
      'AI tooling inside the pipeline generates and updates documentation from the code, so docs follow the code instead of falling behind it.',
  },
];
