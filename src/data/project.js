import project from "../assets/projects/project.svg";

const projects = [
  {
    name: "issue2pr – Autonomous Coding Agent",
    img: project,
    description:
      "Python, Claude tool use, Docker, GitHub Actions — An AI agent that reads a GitHub issue, explores the codebase, writes a fix and a regression test, iterates until the test suite passes, reviews its own diff, and opens a draft pull request. Commands run in an allow-listed sandbox (Docker with no network for untrusted repos). Resolved 8/8 tasks on a custom benchmark graded by hidden tests, at a median of 7 tool calls and ~14k tokens per task.",
    link: "https://github.com/akashkorada25/issue2pr",
  },
  {
    name: "EvalForge – LLM Evaluation & Regression Testing",
    img: project,
    description:
      "Python, SQLite, GitHub Actions, CI/CD — An open-source framework that tests prompts across LLM providers in parallel using 9 scorers, including LLM-as-judge. Integrated SQLite run tracking, an HTML dashboard, and a GitHub Actions CI gate that fails builds on quality regressions; structured prompts lifted pass rates from 0% to 83%.",
    link: "https://github.com/akashkorada25/evalforge",
  },
  {
    name: "pydocs-rag – RAG Assistant for Python Docs",
    img: project,
    description:
      "Python, Embeddings, scikit-learn, REST API — Benchmarked 5 information retrieval methods (BM25, TF-IDF, embeddings, hybrid, re-ranking); embeddings hit 90.6% recall@5. Achieved 91% correctness, 100% grounded answers, and 100% out-of-scope refusal at $0.0003 per query; tested with pytest.",
    link: "https://github.com/akashkorada25/pydocs-rag",
  },
  {
    name: "Fine-Tuned Model vs. Prompted LLM",
    img: project,
    description:
      "Python, PyTorch, Hugging Face Transformers — Designed a benchmark comparing a fine-tuned 33M-parameter MiniLM transformer with a TF-IDF baseline and few-shot Claude on Banking77 NLP intent classification, measuring accuracy, macro-F1, latency, and cost.",
    link: "https://github.com/akashkorada25/finetune-vs-prompt",
  },
];

export { projects };
