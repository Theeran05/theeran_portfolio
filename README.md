<div align="center">

<img src="public/image/Letter_T_Thunder_Logo-removebg-preview.png" alt="Theeran Portfolio logo" width="160" />

# ⚡ Theeran A

### ☕ Java Backend Developer · 🏦 Banking & Wealth Management · 🚀 API Performance

📍 Puducherry, India &nbsp;|&nbsp; 💼 2+ Years of Experience

[![Live Portfolio](https://img.shields.io/badge/🌐_Live_Portfolio-Visit-00CCFF?style=for-the-badge)](https://theeran-portfolio.web.app)
[![GitHub](https://img.shields.io/badge/GitHub-Follow-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Theeran05)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/theeran-a-dev)
[![Email](https://img.shields.io/badge/Email-Say_Hello-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:theeran274@gmail.com)

[🙋 About](#-about-me) •
[🏆 Highlights](#-highlights) •
[💻 Skills](#-technical-skills) •
[💼 Experience](#-experience) •
[🚀 Projects](#-personal-projects) •
[🌐 Website](#-about-this-website) •
[📫 Contact](#-contact)

</div>

---

## 🙋 About Me

I'm a **Java Backend Developer** with **2+ years of experience** building and maintaining enterprise applications using **Java, Spring Boot, Spring Data JPA, Hibernate, and Oracle Database**.

- 🔄 Migrating legacy APIs to RESTful services
- ⚙️ Optimizing SQL queries and implementing database indexes
- 📈 Improving backend performance
- 🏦 Working on banking and wealth management applications
- 🧪 API integration, testing, and production support

## 🏆 Highlights

<div align="center">

<table>
  <tr>
    <td align="center" width="25%"><h2>🔄 50+</h2><b>APIs Migrated</b><br/><sub>Legacy V2 Action classes to RESTful V3 services</sub></td>
    <td align="center" width="25%"><h2>⚡ 50–70%</h2><b>Faster APIs</b><br/><sub>Oracle query optimization and indexing on relevant APIs</sub></td>
    <td align="center" width="25%"><h2>👥 100+</h2><b>Concurrent Users</b><br/><sub>Performance testing support with JMeter</sub></td>
    <td align="center" width="25%"><h2>📅 2+</h2><b>Years</b><br/><sub>Building enterprise backend applications</sub></td>
  </tr>
</table>

</div>

## 💻 Technical Skills

### ☕ Backend

<p>
  <img src="https://skillicons.dev/icons?i=java,spring,hibernate" alt="Java, Spring, Hibernate" />
</p>

`Java` `Spring Boot` `Spring Data JPA` `Hibernate` `Spring MVC` `RESTful APIs` `Microservices` `API Migration`

### 🗄️ Database & Performance

<p>
  <img src="https://img.shields.io/badge/Oracle_Database-F80000?style=for-the-badge" alt="Oracle Database" />
  <img src="https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
</p>

`SQL Tuning` `Query Optimization` `Database Indexing` `Performance Tuning`

### 🎨 Frontend

<p>
  <img src="https://skillicons.dev/icons?i=react,html,css,bootstrap,jquery" alt="React, HTML5, CSS3, Bootstrap, jQuery" />
</p>

`React JS` `HTML5` `CSS3` `Bootstrap` `jQuery`

### 🧰 Tools & Platforms

<p>
  <img src="https://skillicons.dev/icons?i=git,maven,postman,eclipse" alt="Git, Maven, Postman, Eclipse" />
  <br/>
  <img src="https://img.shields.io/badge/Swagger-85EA2D?style=for-the-badge&logo=swagger&logoColor=black" alt="Swagger" />
  <img src="https://img.shields.io/badge/JMeter-D22128?style=for-the-badge&logo=apachejmeter&logoColor=white" alt="JMeter" />
</p>

## 💼 Experience

### 👨‍💻 Software Developer (Backend) · CloudLogic Technology

📅 *June 2024 – Present* &nbsp;·&nbsp; 📍 *Puducherry, India*

#### 🏦 Alliance Bank Wealth Management Application

**Role:** Java Backend Developer

`Java` `Spring Boot` `Oracle Database` `REST APIs` `Maven` `Swagger` `Postman`

- 🔄 Migrated **50+ legacy V2 Action classes** into **RESTful V3 services** for an enterprise banking and wealth management application using Java and Spring Boot.
- ⚡ Optimized Oracle queries and implemented targeted database indexes, improving relevant API performance by **50%–70%**.
- 🧩 Developed and maintained service-layer and repository-layer components using Spring Data JPA and Hibernate, improving maintainability and separation of concerns.
- 🔍 Performed SQL tuning for high-volume Oracle tables to improve query execution and data retrieval efficiency.
- 🧹 Refactored controller and service-layer code to improve readability, maintainability, and alignment with project coding standards.
- 🧪 Supported performance testing with **100+ concurrent users** using JMeter and analyzed API response times, failures, and database performance.

#### 🏘️ Skandha Real Estate Management (CRM)

📅 *Sep 2024 – Nov 2024*

`Java` `Spring Boot` `React JS` `MySQL` `Spring Data JPA`

- 🔌 Developed RESTful APIs for property listings, lead management, customer tracking, and sales automation workflows.
- 🗄️ Built the persistence layer with Spring Data JPA and MySQL, including entity relationships and database schema design.
- 🔗 Integrated Spring Boot APIs with a React frontend and contributed to end-to-end testing and deployment activities.

## 🚀 Personal Projects

### 🤖 HR Policy RAG AI Assistant &nbsp;⭐ Featured

<div align="center">
  <a href="https://rag-chatbot-psi-three.vercel.app/">
    <img src="public/image/HR_RAG_AI.png" alt="HR Policy RAG AI Assistant chat screen" width="90%" />
  </a>
</div>

An AI chatbot that answers employee questions about an HR policy PDF using **Retrieval-Augmented Generation (RAG)**.

- 📄 A FastAPI backend reads the PDF and splits it into overlapping 900-character chunks
- 🧠 Chunks are embedded and the vectors stored in Pinecone
- 🎯 An LLM (via OpenRouter) answers strictly from the retrieved context, and says so when the document has no answer
- 💬 The chat UI renders Markdown, shows the source chunks, lets you tune `top_k`, and shows live API health

```mermaid
flowchart LR
    A[📄 HR Policy PDF] --> B[✂️ Chunking]
    B --> C[🧠 Embeddings]
    C --> D[(🌲 Pinecone)]
    Q[❓ Question] --> E[🧠 Question Embedding]
    E --> D
    D --> F[🎯 Top Matching Chunks]
    F --> G[🤖 LLM via OpenRouter]
    G --> H[💬 Grounded Answer]
```

![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![Pinecone](https://img.shields.io/badge/Pinecone-000000?style=flat-square)
![OpenRouter](https://img.shields.io/badge/OpenRouter-6467F2?style=flat-square)
![PyPDF](https://img.shields.io/badge/PyPDF-555555?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)

🔗 [**Live Demo**](https://rag-chatbot-psi-three.vercel.app/) &nbsp;·&nbsp; 📂 [**Source Code**](https://github.com/Theeran05/RAG_chatbot)

### ✨ More Projects

<table>
  <tr>
    <td align="center" width="33%" valign="top">
      <a href="https://qrcraft-theeran.web.app/"><img src="public/image/qrproject.png" alt="QR Generator screen" /></a>
      <h4>🔳 QR Generator</h4>
      <p>A modern QR code generator for contacts, links, and WhatsApp alerts.</p>
      <p><sub>React · TypeScript · Tailwind CSS · Vite · Firebase</sub></p>
      <p><a href="https://qrcraft-theeran.web.app/">🔗 Demo</a> · <a href="https://github.com/Theeran05/qr-flash-craft">📂 Code</a></p>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="https://simple-kanban-task-manager.netlify.app/"><img src="public/image/kanbanboard.png" alt="Simple Kanban Task Manager board" /></a>
      <h4>📋 Kanban Task Manager</h4>
      <p>A lightweight Kanban-style task manager built for learning. Desktop only.</p>
      <p><sub>React · TypeScript · Tailwind CSS · dnd kit · Firebase</sub></p>
      <p><a href="https://simple-kanban-task-manager.netlify.app/">🔗 Demo</a> · <a href="https://github.com/Theeran05/Simple-Kanban-Task-Manager">📂 Code</a></p>
    </td>
    <td align="center" width="33%" valign="top">
      <a href="https://weather-app-afd81.web.app/"><img src="public/image/weatherproject.png" alt="Weather Dashboard screen" /></a>
      <h4>🌦️ Weather Dashboard</h4>
      <p>Location-based weather forecasts with interactive maps and data visualizations.</p>
      <p><sub>React · JavaScript · Weather API · Firebase</sub></p>
      <p><a href="https://weather-app-afd81.web.app/">🔗 Demo</a> · <a href="https://github.com/Theeran05/Weather-App">📂 Code</a></p>
    </td>
  </tr>
</table>

## 🎓 Education

**📘 Bachelor of Business Administration**<br/>
🏫 Rajiv Gandhi Arts and Science College, Puducherry &nbsp;·&nbsp; 📅 2021 – 2024

---

## 🌐 About This Website

A single-page portfolio with **Home, About, Projects, Skills, and Contact** sections.

<p>
  <img src="https://skillicons.dev/icons?i=react,ts,vite,tailwind,threejs,firebase" alt="React, TypeScript, Vite, Tailwind CSS, Three.js, Firebase" />
</p>

### ✨ Features

| | Feature |
| :---: | --- |
| 🔮 | 3D animated hero section |
| 🌌 | Interactive particle background |
| 🎬 | Scroll-triggered animations |
| 🌗 | Dark and light theme toggle |
| 📱 | Responsive layout with a mobile menu |
| 🗂️ | Project cards with source code and live demo links |
| 📨 | Contact form that sends email through EmailJS |
| 📥 | Resume download |
| 🔎 | Search and social metadata, `robots.txt`, and `sitemap.xml` |

### 🧱 Built With

| Purpose | Technology |
| --- | --- |
| ⚛️ Framework | React 18, TypeScript |
| ⚡ Build tool | Vite 5 |
| 🎨 Styling | Tailwind CSS, shadcn/ui (Radix UI) |
| 🎬 Animation | Framer Motion |
| 🔮 3D graphics | Three.js, React Three Fiber, Drei |
| 🌌 Particles | react-particles, tsParticles |
| 🧭 Routing | React Router |
| 📨 Contact form | EmailJS |
| 🏷️ Metadata | React Helmet |
| 🖼️ Icons | Lucide React |
| 🔥 Hosting | Firebase Hosting |

<details>
<summary><b>📁 Project Structure</b> (click to expand)</summary>

```text
├── public/
│   ├── image/              # Logo and project screenshots
│   ├── Resume_PDF/         # Downloadable resume
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── ui/             # shadcn/ui components
│   │   ├── Navigation.tsx
│   │   ├── Hero3D.tsx
│   │   ├── About.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   ├── Contact.tsx
│   │   └── ParticlesBackground.tsx
│   ├── hooks/
│   ├── lib/
│   ├── pages/              # Index and NotFound
│   ├── App.tsx             # Providers and routes
│   └── main.tsx            # Entry point
├── firebase.json
└── vite.config.ts
```

</details>

## 🏁 Getting Started

### 📋 Prerequisites

- 🟢 [Node.js](https://nodejs.org/) 20 or later
- 📦 npm

### 📥 Installation

```sh
git clone https://github.com/Theeran05/theeran_portfolio.git
cd theeran_portfolio
npm install
npm run dev
```

🖥️ The development server runs at [http://localhost:8080](http://localhost:8080).

### 📜 Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | ▶️ Start the development server |
| `npm run build` | 🏗️ Create a production build in `dist/` |
| `npm run build:dev` | 🔧 Build in development mode |
| `npm run preview` | 👀 Preview the production build locally |
| `npm run lint` | 🧹 Run ESLint |

## 🚢 Deployment

The site is hosted on **Firebase Hosting** (site `theeran-portfolio`). With the [Firebase CLI](https://firebase.google.com/docs/cli) installed and access to the Firebase project:

```sh
npm run build
firebase login
firebase deploy --only hosting
```

## 📫 Contact

<div align="center">

| | |
| :---: | --- |
| 📧 **Email** | [theeran274@gmail.com](mailto:theeran274@gmail.com) |
| 🐙 **GitHub** | [github.com/Theeran05](https://github.com/Theeran05) |
| 💼 **LinkedIn** | [linkedin.com/in/theeran-a-dev](https://www.linkedin.com/in/theeran-a-dev) |
| 🌐 **Portfolio** | [theeran-portfolio.web.app](https://theeran-portfolio.web.app) |
| 📍 **Location** | Puducherry, India |

<br/>

### 🤝 Let's connect and build something great!

⭐ **If you like this portfolio, give the repository a star!** ⭐

</div>
