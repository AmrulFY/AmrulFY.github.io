// Site copy. Rules and sources: design/COPY.md. All visible text is English.
export const site = {
  name: 'Amrul Fadhil Yofan',
  title: 'Amrul Fadhil Yofan, AI and ML engineer',
  description:
    'Data Scientist (AI/ML Engineer) in Indonesia. I build LLM agents, text-to-SQL and NLU routing, and I report how each one was measured.',
  role: 'Data Scientist (AI/ML Engineer)',
  email: 'amrul.yofan@gmail.com',
  cv: '/cv.pdf',
  links: {
    github: 'https://github.com/AmrulFY',
    linkedin: 'https://www.linkedin.com/in/amrul-fadhil-yofan-971048227',
  },
  nav: [
    { href: '/#work', label: 'Work' },
    { href: '/#index', label: 'Index' },
    { href: '/#background', label: 'Background' },
    { href: '/#contact', label: 'Contact' },
  ],
  background: {
    timeline: [
      {
        when: '2025 to now',
        what: 'Data Scientist (AI/ML Engineer), client work for a telecom operator in Indonesia',
      },
      {
        when: '2020 to 2024',
        what: 'B.Sc. Mathematics, Universitas Gadjah Mada, GPA 3.72',
      },
      {
        when: '2022 to 2024',
        what: 'Teaching assistant: multivariable calculus, intro to cryptography, linear programming, numerical analysis',
      },
    ],
    talks: [
      'Automating payroll invoicing with n8n',
      'PandasAI and LangGraph, for a non-technical audience',
      'Prompt engineering',
    ],
    tools: [
      'LangGraph, LangChain, Google ADK, MCP, Pydantic, RAG',
      'Python, SQL, FastAPI, PostgreSQL, DuckDB, Parquet, Airflow, Docker',
      'scikit-learn, Prophet, Hugging Face, LoRA and QLoRA',
    ],
  },
};
