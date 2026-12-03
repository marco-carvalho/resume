import type { AcademicExperienceProps } from "./AcademicExperience";
import type { WorkExperienceProps } from "./WorkExperience";

const yearMonth = (year: number, month: number): Temporal.PlainYearMonth =>
  Temporal.PlainYearMonth.from({ year, month });

type CV = {
  name: string;
  mail: string;
  github: string;
  linkedin: string;
  location: string;
  experiences: WorkExperienceProps[];
  educations: AcademicExperienceProps[];
  languages: {
    name: string;
    level: string;
  }[];
}

export default {
  name: "Marco Lúcio de Carvalho Júnior",
  mail: "marcolucio27@gmail.com",
  github: "marco-carvalho",
  linkedin: "marco-carvalho",
  location: "Rio de Janeiro, Brazil",
  experiences: [
    {
      company: "Housecall Pro",
      position: "Senior Software Engineer",
      from: yearMonth(2026, 12),
      to: null,
      stack: [],
      bullets: [
        "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua, ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate.",
        "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat, duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa.",
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur, excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum sed ut perspiciatis unde omnis iste natus error sit voluptatem.",
      ],
    },
    {
      company: "Nubank",
      position: "Software Engineer",
      from: yearMonth(2025, 1),
      to: yearMonth(2026, 12),
      stack: [
        "Clojure",
        "Datomic",
        "DynamoDB",
        "Redis",
        "Kafka",
        { name: "Python", substacks: ["FastAPI"] },
        "TypeScript",
        "React",
        "Flutter",
        "Databricks",
        "Docker",
        "Kubernetes",
        "AWS",
        "Tekton",
        "Grafana",
        "Prometheus",
        "SonarQube",
        "Honeycomb",
      ],
      bullets: [
        "Charging Assistant, Nu Empresas' payment-management platform where businesses create and track charges via boleto, Pix, NuPay, and payment links, automate reminders, configure fines and interest templates, issue invoices, and manage accounts receivable for their companies across web and mobile.",
        "Own the platform end to end, from product discovery and solution design through implementation, testing, and observability, investigating production issues and using the resulting operational data to find reliability and performance opportunities as usage and product complexity grow.",
        "Shipped core customer journeys across web and mobile clients; designed an event-driven read model serving each customer's latest charges from a pre-computed summary; rolled out Apdex instrumentation, dashboards, and architecture and testing linters across services and shared templates.",
      ],
    },
    {
      company: "Turim MFO",
      position: "Lead Software Engineer",
      from: yearMonth(2019, 7),
      to: yearMonth(2024, 12),
      stack: [
        "C#",
        "TypeScript",
        "React",
        "React Native",
        { name: "Node.js", substacks: ["Express"] },
        { name: "Python", substacks: ["Flask"] },
        "SQL Server",
        "PostgreSQL",
        "Redis",
        "Docker",
        "Terraform",
        "AWS",
        "Azure",
        "RabbitMQ",
        "GitHub Actions",
        "TeamCity",
        "Zabbix",
        "CloudWatch",
        "X-Ray",
        "SonarQube",
      ],
      bullets: [
        "A multi-family office whose engineering team owned business-critical financial products end to end: the internal platform used to generate the monthly and semiannual investment reports presented in meetings with client families, the mobile app those families used, and the supporting cloud infrastructure and CI/CD pipelines.",
        "Promoted from Software Engineer (2019) to Senior (2021) to Lead (2023), setting the team's technical direction and working with business stakeholders to turn their priorities and risks into technical plans the team could execute and own with confidence.",
        "Guided architecture across frontend, backend, mobile, and infrastructure; led the mobile app's development; designed infrastructure as code and CI/CD pipelines; mentored engineers, supported hiring, and stayed hands-on with the hardest technical problems.",
      ],
    },
    {
      company: "BTG Pactual",
      position: "Junior Software Engineer",
      from: yearMonth(2019, 1),
      to: yearMonth(2019, 6),
      stack: [
        "C#",
        { name: "Node.js", substacks: ["Express"] },
        "Vue.js",
        "Pug",
        "Bootstrap",
        "SQL Server",
        "PostgreSQL",
        "Docker",
        "Rancher",
      ],
      bullets: [
        "Systems for the administration and daily operations of investment funds, including the platform external clients used to submit operations that fed the bank's internal workflows.",
        "Built features and integrations with internal systems, investigated production issues, and improved usability and stability, mindful of downstream financial processes and controls.",
      ],
    },
    {
      company: "Stone Pagamentos",
      position: "Junior Software Engineer",
      from: yearMonth(2018, 7),
      to: yearMonth(2018, 12),
      stack: [
        "C#",
        "Python",
        "JavaScript",
        "SQL Server",
        "Splunk",
        "GoCD",
      ],
      bullets: [
        "Internal systems used by the Risk, Monitoring, Prevention, and Anti-Fraud teams to investigate merchants whose transactional behavior signaled fraud or chargeback risk for the acquirer.",
        "Developed and maintained the interfaces and services those teams relied on, presenting risk signals clearly enough that analysts could reach fast, consistent decisions during investigations.",
      ],
    },
    {
      company: "Banco Modal",
      position: "Software Engineering Intern",
      from: yearMonth(2017, 7),
      to: yearMonth(2018, 6),
      stack: [
        "C#",
        "React",
        "Bootstrap",
        "SQL Server",
      ],
      bullets: [
        "Services for the Digital Bank initiative as the bank expanded into digital retail banking.",
        "Implemented and improved backend services; proposed and started the migration of the bank's institutional websites to a JAMstack architecture, improving performance and deployment.",
      ],
    },
    {
      company: "UFCIRJ",
      position: "Undergraduate Researcher",
      from: yearMonth(2017, 1),
      to: yearMonth(2017, 6),
      stack: ["R", "Machine Learning"],
      bullets: [
        "Research on Diffusion Maps, a nonlinear dimensionality-reduction method that represents high-dimensional data while preserving structural relationships.",
        "Implemented the method, validated it on benchmarks, then applied it to astronomical star data.",
      ],
    },
    {
      company: "Itaú Unibanco",
      position: "Software Engineering Intern",
      from: yearMonth(2015, 1),
      to: yearMonth(2016, 12),
      stack: [
        "C#",
        { name: "JavaScript", substacks: ["jQuery", "Knockout"] },
        "SQL Server",
      ],
      bullets: [
        "Participant-facing web portals for organizations managing closed pension funds.",
        "Implemented features, corrected defects, and improved performance and usability in codebases shared across clients, balancing reuse with the plans and business rules specific to each entity.",
      ],
    },
  ],
  educations: [
    {
      university:
        "UFCIRJ - Universidade Federal de Ciência e Inovação do Rio de Janeiro",
      degree: "Bachelor's Degree",
      course: "Computer Science",
      from: yearMonth(2012, 7),
      to: yearMonth(2018, 12),
    },
  ],
  languages: [
    { name: "Portuguese", level: "native" },
    { name: "English", level: "advanced" },
    { name: "Spanish", level: "basic" },
  ],
} as CV;
