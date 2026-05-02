export default function ProjectDiagram() {
  return (
    <pre className="font-mono text-[10px] sm:text-[11px] md:text-xs text-muted bg-bg/40 border border-border rounded-xl p-5 leading-snug w-full overflow-x-auto">
{`  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
  │  Streamlit  │ →  │   FastAPI   │ →  │   Qdrant    │
  └─────────────┘    └─────────────┘    └─────────────┘
                            │
                            ▼
                     ┌─────────────┐
                     │   Ollama    │
                     └─────────────┘
                            │
                            ▼
                  [ GCP Cloud Run · CI/CD ]`}
    </pre>
  );
}
