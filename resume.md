---
title: Resume
date: 2026-11-14
exclude: true
layout: page
resume: true
pageClass: resume-page
sidebar: false
aside: false
---

<!-- #region work -->
## Work experience

### Skip - Senior Product Engineer (Jan 2026 - Current)

> A fintech lender. I work on its AI-assisted credit decisioning platform. [skiploans.com.au](https://skiploans.com.au)

<!-- stack: typescript effect react amazonwebservices -->

<!-- pdf Sydney, Australia
- Lead engineer on an AI-assisted credit decisioning platform, taking it from first build to business buy-in over eight months; authored the PRDs and am now onboarding two engineers. ~960 commits across two codebases in 2026.
- Took 80+ automated decision rules from spec to production through shadow mode, per-rule feedback and stakeholder sign-off, with zero tolerance for false positives.
- Designed a rules engine where AI can't silently decide: deterministic checks may pass on their own, anything an LLM reasoned about routes to human review, and every decision is persisted with its rule and calculator versions so it can be replayed exactly.
- Built a multi-provider document extraction pipeline (Claude, Gemini, specialised OCR vendors) across 15+ document types, with ensemble consensus and schema-validated output on a durable workflow engine.
- Built an LLM evaluation framework wired into CI and a backtesting CLI that engineers and coding agents use to measure every rule change against historical decisions.
- Started and led the next-generation operator workspace (~130 commits): information requests, conditional approvals, escalation through authority levels, a multi-pane document viewer and a contract-first typed API.
- Established the team's Effect standards in the production monolith, with a domain-driven layout and lint-enforced boundaries; open-sourced effect-workflow-lambda, developed with the Effect core team.
- Replaced a coarse eligibility model with a finer geographic classification and integrated third-party identity verification into partner onboarding, both rolled out behind flags.
- Automated production releases from labelled PRs, sped up CI with a Rust-based type checker, and removed long-lived cloud credentials with OIDC.
- Built SAO, an internal platform for running many AI coding agents in parallel across repos, with session lifecycle, agent state detection, ticket sync and cost tracking.
-->

- **Drove an AI-assisted credit decisioning platform from first build to business buy-in** over eight months, authoring the PRDs and now onboarding two engineers to scale delivery.
- **Took 80+ automated decision rules from spec to production** through shadow mode, per-rule feedback and stakeholder sign-off, with zero tolerance for false positives.
- **Delivered ~960 commits across two codebases in a year**, spanning the decision engine, document AI, a new internal operations product, and a platform migration.
- **One of the company's main external engineering voices**, through the engineering blog and conference talks.

#### **Trustworthy AI decision systems**

- **Designed a rules engine where AI can't silently decide**: deterministic checks may pass on their own; anything an LLM reasoned about routes to human review.
- **Made every decision replayable and auditable**: inputs, rule versions and calculator versions are persisted, so any past outcome can be re-run exactly and every override is traceable.
- **Made failures loud instead of silent**: each rule declares its data dependencies and fails explicitly when one is missing, rather than passing on incomplete data.
- **Built a backtesting CLI used by engineers and coding agents alike**, so every rule change is measured against historical decisions before it ships.
- **Ran a closed-loop calibration process with domain experts**: shadow mode, agree/disagree feedback per rule, QA sampling in production, and automatic demotion of any rule that produced a false positive.

#### **Document AI & LLM evaluation**

- **Built a multi-provider document extraction pipeline** (Claude, Gemini, specialised OCR vendors) covering 15+ document types with schema-validated output.
- **Raised extraction trust with ensemble consensus**: multiple models vote, a value only counts as verified when independent approaches agree, and disagreement goes to a human.
- **Built an LLM evaluation framework wired into CI**, with per-document datasets, scoring, and guards that stop errors being reported as results.
- **Hardened the pipeline for messy real-world input**: provider schema drift, very large or corrupt files, idempotent retries, and dead-letter recovery on a durable workflow engine.

#### **Internal product: operator workspace**

- **Started and led the next-generation workspace that operators use to review cases** (~130 commits), replacing the previous tool.
- **Modelled the full review workflow**: information requests and follow-ups, conditional approvals, escalation through authority levels, and final decisions.
- **Built a multi-pane document viewer** with draggable tabs, pop-out windows and in-place filing, designed with the product designer from Figma.
- **Designed a contract-first API** (a published, typed HTTP contract shared by backend and frontend) and permission-based access control.
- **Covered the workflows with ~18 end-to-end scenarios**, several driven by coding agents through WebMCP.

#### **Platform & architecture**

- **Established the team's Effect standards**: introduced Effect into the production monolith incrementally (through the 4.0 GA release), with shared patterns, lint rules and team upskilling.
- **Defined a domain-driven code layout with lint-enforced boundaries**, so architectural rules are checked in CI rather than in code review.
- **Built data provenance tracking** recording whether every value was declared, extracted or verified.
- **Built and open-sourced a durable workflow runtime for AWS Lambda** ([`effect-workflow-lambda`](https://github.com/sucasa-finance/effect-workflow-lambda)), developed with the Effect core team and running the production document pipeline.
- **Removed a class of production database deadlocks** by restructuring transactional writes.

#### **Product delivery & rollouts**

- **Replaced a coarse eligibility model with a finer geographic classification end to end** (data, APIs, versioned decision records, dashboards), rolled out behind allowlisted flags and then retired the legacy path.
- **Integrated third-party identity verification into partner onboarding**, making verification a pre-submit requirement and removing redundant manual requests.
- **Built a finance reporting service** with daily automated reports and accounting/warehouse syncs on event-driven infrastructure.

#### **Engineering effectiveness & DevOps**

- **Automated production releases**: labelled PRs deploy themselves once staging is green.
- **Sped up CI substantially**: a Rust-based type checker, larger runners, tuned test pools, and slow LLM tests moved to nightly.
- **Removed long-lived cloud credentials** with OIDC and blocked new secrets at PR time.
- **Improved observability and local development**: tracing, dashboards and SLA alerts in production; local telemetry and shared seed data for development.

#### **AI-native engineering & leadership**

- **Built SAO, an internal platform for running many AI coding agents in parallel** across repos: session lifecycle, agent state detection, ticket sync, PR review routing, and cost and rate-limit tracking.
- **Designed systems for agents as first-class users**: structured-output CLIs, `AGENTS.md`, repo skills, and agent-driven end-to-end testing.
- **Wrote the product requirement docs** for the decision platform; writing them surfaced wrong assumptions in the code, which I then fixed.
- **Presented the platform to company leadership** and shaped team practice: standups, PR and review standards, and architecture direction.

### Sauce - Senior Software Engineer (Aug 2024 - Dec 2025)

> An AI product-feedback analytics platform. I worked across product, AI and infrastructure. [LinkedIn](https://www.linkedin.com/company/80217607/)

<!-- stack: typescript react python clickhouse amazonwebservices -->

<!-- pdf Sydney, Australia
- Led AWS infrastructure for production AI and analytics services with CDK, ECS, RDS, CloudFront, SQS, PrivateLink and Grafana, with environment-specific GitHub Actions pipelines.
- Introduced ClickHouse as the analytics engine over PrivateLink, using materialized views to take analytical queries from minutes to seconds and off the primary Postgres database.
- Removed a Kubernetes cluster and a vector database and replaced GPU-hosted models with hosted embedding APIs, cutting operational load and cost.
- Reduced critical Postgres queries from over 60 seconds to under 5 through EXPLAIN-driven query, index and schema work, and added Redis caching and decoupled SQS ingestion.
- Designed and built a multi-step research agent across backend, GraphQL API, Python ML services and frontend, with persistent AI-generated reports.
- Upgraded the main app to React 19, shipped a personalised feed and bulk-action table views, and moved the browser extension to Manifest V3.
-->

- **Made analytics queries fast at scale** by introducing ClickHouse as the analytics engine end to end, taking heavy queries off the primary database.
- **Removed two production systems** (a Kubernetes cluster and a vector database) by replacing them with simpler managed alternatives, cutting operational load and cost.
- **Replaced GPU-hosted ML models with hosted embedding APIs**, right-sizing infrastructure and removing a heavy dependency chain.

#### **Product & AI**

- **Designed and built a multi-step research agent** across backend, API and frontend, with a post-processing step that made AI-generated reports consistent.
- **Re-architected the Python ML service** from flat scripts into a modular, typed API consumed by the TypeScript backend through a generated client.
- **Built a tuned keyphrase extractor** that held up under production load.

#### **Infrastructure & delivery**

- **Provisioned a new isolated service end to end with infrastructure-as-code** (network, database, containers, load balancer, CDN) and multi-environment CI/CD.
- **Connected services to the analytics database over private networking** and routed critical alarms to Slack.
- **Introduced a semver release process** with automated release notes, and **AI code review in CI**.
- **Hardened multi-tenancy** with indexed tenant scoping across all relational tables and safe batched backfills.

#### **Frontend**

- **Upgraded the main app to React 19** and adopted a composable component library.
- **Shipped a personalised feed** and a table view with sorting, filtering and bulk actions.
- **Upgraded the browser extension to Manifest V3.**

### Mirvac - Senior Front-end Engineer (Jan 2022 - Aug 2024)

> A major Australian property group. I built its customer-facing web and mobile apps. [mirvac.com](https://www.mirvac.com)

<!-- stack: react expo typescript vite -->

<!-- pdf Sydney, Australia
- Delivered customer-facing web and mobile apps for a major Australian property group, including digital building access and a marketing site that generated $500K in converted leads.
- Received Employee of the Quarter for shipping the mobile access features residents use to enter their building.
- Cut React CI builds by 80% (about five minutes to one) by moving from Create React App to Vite and adopting Bun in GitHub Actions.
- Reduced React Native upgrades from hours of manual diffing to a 10-second command by moving to Expo prebuilds.
- Mentored engineers through their first PRs, wrote technical documentation, automated internal processes and started a company-wide hackathon.
-->

- Achieved "Employee of the Quarter" for delivering mobile of allowing users digital access through the app.
- Led and implemented marketing website for a new building roll out, generating $500K in converted leads.
- Improved upgrade efforts of mobile app by moving to Expo prebuilds, reducing upgrade migrations from hours of manual diff checking to an automated 10 seconds CLI command.
- Improved React/code base by refactoring home-made solutions to industry libraries (react-query, react-table, and shadcn/ui).
- Improved React build time by 80% by switching from CRA to Vite and using Bun for Github Actions, reducing an average of 5 mins down to 1 in our CI/CD.
- Mentored new engineers through to their first PRs and provided detailed comments on best practices.
- Managed internal engineer scaling issues by automating several manual processes and providing documentation.
- Built a live retro feedback tool for other teams and initiated a company-wide hackathon.

### Atelier - Full-stack Developer (Aug 2021 - Jan 2022)

> An early-stage Sydney startup. I built its real-time collaboration features across the stack. [atelier.co](https://atelier.co/)

<!-- stack: react graphql prisma postgresql amazonwebservices -->

<!-- pdf Sydney, Australia
- Built backend services with Postgres, Prisma, Nexus, Apollo Server and GraphQL, with end-to-end tests in Cypress and CircleCI.
- Designed real-time messaging with GraphQL subscriptions and Postgres pub/sub, and led the production Postgres migration to AWS.
-->

- Enhanced the front-end by developing reusable components using SASS and Apollo Client, resulting in improved code maintainability and enhanced user experience.
- Implemented a robust backend infrastructure using Prisma, Nexus, and Apollo Server, ensuring seamless CRUD operations and optimal performance.
- Established a comprehensive end-to-end testing framework using Cypress and integrated it with Circle CI, enabling automated testing on every branch push and enhancing code quality.
- Designed and developed a sophisticated messaging system with GraphQL subscriptions and a Postgres pub/sub system, delivering real-time communication capabilities similar to Slack.
- Led the migration of the existing Postgres database to AWS, leveraging the cloud platform's capabilities to enhance control, scalability, and uptime, ensuring a more robust and reliable database infrastructure.

### Appian - Solution Engineer (Jan 2020 - Jul 2021)

> An enterprise low-code platform. I supported customer deployments across the stack. [appian.com](https://appian.com)

<!-- stack: amazonwebservices mysql apachekafka elasticsearch -->

<!-- pdf Sydney, Australia
- Diagnosed production issues for enterprise deployments across application and web servers, databases, Kafka, Elasticsearch, Linux, AWS and VPN networking.
-->

- Demonstrated expertise in supporting various components of the Appian stack, including application servers (Tomcat, JBoss), web servers (IIS, Apache), RDBMS (MySQL/Mariadb), Apache Kafka, Elasticsearch, and integrations with Appian.
- Proficiently handled additional technologies such as AWS Cloud architecture, networking/VPN (IPsec), Linux (SSH/busybox tools), accessibility compliance (WCAG), and resource contention management (CPU/Memory/Threads).

## Contract work

### Patch - Senior Software Engineer (Contract) (Aug 2026 - Current)

> A Sydney town-planning firm. I'm building its geospatial platform for NSW property data. [patchplanning.com.au](https://patchplanning.com.au/)

<!-- stack: effect postgresql react mapbox bun -->

<!-- pdf-line geospatial platform for 3.3M+ NSW land parcels (Effect, PostGIS) -->

- **Building a full-stack geospatial platform serving NSW cadastre (property parcel) data** — lot lookup API, Mapbox Vector Tile streaming, and an ArcGIS REST compatibility layer.
- **Designed a zero-downtime snapshot sync flow** that imports ESRI FileGeoDatabase exports via GDAL into PostGIS staging tables, validates the snapshot, and atomically promotes it while existing API routes continue serving the previous data.
- **Implemented geospatial delivery integrations** for Mapbox Vector Tiles, PMTiles served from Cloudflare R2, and a constrained ArcGIS REST-compatible query endpoint.
- **Stack**: Bun, Effect v4 `HttpApi` with schema-derived OpenAPI docs, Drizzle, PostgreSQL 16 + PostGIS (GiST spatial indexing), React 19/Mapbox GL dashboard, and Railway infrastructure-as-code.

### Fullsuite - Senior Software Engineer (Contract) (Sep 2023 - Nov 2024)

> A product agency building for early-stage startups. [fullsuite.agency](https://fullsuite.agency/)

<!-- stack: expo react hono turso -->

<!-- pdf-line mobile, web and backend for a startup (Expo, Hono, Turso) -->

- Implemented POC with encryption using libsodium CHACHA20-POLY1305 and exposed through Expo Modules.
- Building Auth, Mobile (Expo), Web app (react), back-end (HonoJS, Turso) for a new startup.

### Pitbull BSC - Front-end Developer (Contract) (Mar 2021 - Jan 2022)

> A DeFi token project. [bscpitbull.com](https://bscpitbull.com/)

<!-- stack: nextdotjs nodedotjs amazonwebservices graphql -->

<!-- pdf-line serverless Telegram price bot, financial charts and Web3 apps -->

- Implemented a Telegram price bot using Node.js, AWS Gateway, AWS Lambda, and Serverless (SLS).
- Developed PitStop, a Next.js application utilizing ethers.js and web3modal for future application efforts.
- Built PitChart, a GraphQL-powered data visualization tool displaying OLHC data over time using react-financial-chart.

<!-- #endregion work -->

## Speaking & Writing

- **AI Engineer Sydney (Dec 2026):** ["How we introduced LLMs into credit decisioning (safely)"](https://webdirections.org/ai-engineer/speakers/kevin-nguyen/), a 25-minute talk on replayable decisions, human review and shadow-mode rollout.
- **Codex for Founders Sydney (Jun 2026):** Agentic coding workflows and designing codebases for AI agents.
- **AWS Startup Dev Day Sydney (Sep 2025):** Co-presented "Real-time analytics with Sauce AI and ClickHouse" with ClickHouse.
- **Skip engineering blog (Mar 2026):** ["You should build your own agentic harness"](https://blog.skiploans.com.au/you-should-build-your-own-agentic-harness-db19fa16272b), practical principles for agent-friendly codebases.

## Toolbox

- **Frontend** React 19, TypeScript, Next.js, Vite, TanStack Router, Tailwind CSS, shadcn/ui, Expo
- **Backend** Node.js, Bun, Python, Effect, Drizzle, Prisma, GraphQL, Hono, tRPC, BullMQ
- **Data** Postgres, PostGIS, MySQL, ClickHouse, DuckDB, Redis, SQS, EventBridge
- **Cloud** AWS (Lambda, ECS, RDS, SQS, S3, CloudFront, WAF, PrivateLink), CDK, Pulumi, Cloudflare, Railway, Vercel
- **AI & data** Claude, Gemini, OpenAI, Bedrock, LLM evals, RAG, embeddings
- **Operations** OpenTelemetry, Better Stack, Sentry, Grafana, CloudWatch, GitHub Actions (OIDC), LocalStack

## Projects & Open Source

- **[Weft](https://weft.kndwin.dev):** A themeable, shadcn-style design system for `@effect/ui-kit`, with styles written as typed TypeScript and compiled to static CSS at build time by a custom Effect CSS engine.
- **[Cave](https://getcave.ai) (Founder):** Local-first collaborative messaging with AI agents across web, desktop and mobile, built on Electric, client-side SQLite, Effect and Postgres.
- **[effect-workflow-lambda](https://github.com/sucasa-finance/effect-workflow-lambda):** Author of an open-source durable workflow runtime for Effect on AWS Lambda with MySQL, Postgres and Redis persistence, developed with the Effect core team.
- **Contributions:** Fixes and documentation for [Hono](https://github.com/honojs/website/pull/203), [Nango](https://github.com/NangoHQ/nango/pull/2622), [Outstatic](https://github.com/avitorio/outstatic/pull/169) and [cmdk-base](https://github.com/borabaloglu/cmdk-base/pull/3).

## Education & Certification

- **University of New South Wales:** Bachelor of Engineering (Honours) / Bachelor of Commerce, 2014–2020. Majors in Mechatronics and Information Systems; honours thesis awarded a Distinction.
- **AWS Certified Developer – Associate:** Score 905/1000.

<footer class="hero">
  <div class="links">
    <a href="https://github.com/kndwin">GitHub</a>
    <a href="https://linkedin.com/in/kndwin">LinkedIn</a>
    <a href="mailto:me@kndwin.dev">me@kndwin.dev</a>
    <a href="/kevin-nguyen-resume.pdf" download>Download PDF</a>
  </div>
</footer>
