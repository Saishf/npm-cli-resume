#!/usr/bin/env node
const chalk = require("chalk");

console.log(`
${chalk.bold.blue("SAISH FATANGARE")}
${chalk.gray("Software Development Engineer | Backend & Distributed Systems")}

📍 Pune, India
📞 +91 9356894542
📧 fatangaresaish30@gmail.com
🔗 LinkedIn: https://linkedin.com/in/saishfatangare
🔗 GitHub: https://github.com/Saishf

${chalk.bold.green("EDUCATION")}
${chalk.bold("B.Tech – Electronics & Telecommunication Engineering")}
Vishwakarma Institute of Technology, Pune
CGPA: 8.41 (2021 – 2025)

${chalk.bold.green("EXPERIENCE")}
${chalk.bold("Software Development Engineer Intern – Porter")}
Jan 2025 – Oct 2025 | Bengaluru, India
• Built an end-to-end vehicle type prediction service by deploying ML models in Docker and orchestrating with Kubernetes.
  Exposed predictions via a Kotlin (Ktor) API with P99 latency of 56ms, reducing manual verification.
• Developed a real-time Driver Location API by consuming Kafka events and caching coordinates in Redis,
  serving 2.1M+ daily requests with p95 latency of 6.7ms.
• Built Snowflake → Redis jobs and real-time ML features using Chalk, enabling low-latency live predictions.
• Designed a scalable inference logging pipeline on Vertex AI using Pub/Sub, Parquet, and GCS,
  storing 1.5M+ records daily with strong observability.
• Improved test coverage from 9% to 93% using JUnit and MockK,
  and integrated SonarQube with GitHub Actions for CI/CD.
• Optimized Kafka consumer performance by tuning poll interval, batch size, and commit strategy,
  reducing offset lag while improving throughput and cost efficiency.

${chalk.bold.green("KEY PROJECTS")}
${chalk.bold("Automated ESG Scoring and Prediction")}
• Built an ESG scoring system using NLP, sentiment analysis, and Python on historical news data.
• Used Node2Vec, ML models, and Altair to forecast ESG impact and visualize influence graphs.

${chalk.bold("All-in-One Real Estate Marketplace")}
• Full-stack application using React, Tailwind, Node.js, and MongoDB.
• Implemented JWT and Google OAuth authentication with Redux Toolkit and Redux Persist.
• Designed REST APIs, image uploads, search, and responsive UI components.

${chalk.bold.green("SKILLS")}
• Programming & CS Fundamentals: Kotlin, Java, Python, SQL, DSA, OOPs, OS, OOD, DBMS
• Backend & Web: JavaScript, React, Microservices, REST APIs, FastAPI, Ktor
• Databases & Data: PostgreSQL, Snowflake, Redis
• Data Science / ML: NLP, Node2Vec, NumPy, Pandas, Scikit-learn, Matplotlib
• Cloud & DevOps: GCP, AWS, Kafka, Pub/Sub, Docker, Kubernetes, Argo CD
• Observability & Tools: Datadog, Grafana (Loki), GitHub, Postman, Jira, SonarQube

${chalk.bold.green("PUBLICATIONS")}
• ICT4SD 2025 – Automated ESG Scoring and Prediction
• ICCIS 2023 – Handwritten Text to Digital Text Conversion

${chalk.yellow("Run: npx @saishfatangare/resume")}
`);
