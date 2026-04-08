import { docs, sections } from "../data/docs";

export default function HomePage({ navigate }) {
  return (
    <div style={{ maxWidth: "860px", margin: "0 auto", padding: "64px 40px 80px" }}>
      {/* Hero */}
      <div style={{ marginBottom: "64px" }}>
        <div style={{
          display: "inline-flex", alignItems: "center", gap: "6px",
          background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: "20px",
          padding: "4px 12px", marginBottom: "20px",
        }}>
          <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#22c55e", display: "inline-block" }} />
          <span style={{ fontSize: "12px", color: "#16a34a", fontWeight: "500" }}>v2.4.1 — Now with Timeline view</span>
        </div>

        <h1 style={{
          fontSize: "40px", fontWeight: "700", color: "#0f172a",
          letterSpacing: "-0.8px", lineHeight: "1.15", marginBottom: "16px",
        }}>
          Flowdesk Documentation
        </h1>
        <p style={{ fontSize: "18px", color: "#64748b", lineHeight: "1.7", maxWidth: "520px", marginBottom: "28px" }}>
          Everything you need to use, integrate, and build on top of Flowdesk.
        </p>

        {/* Search bar */}
        <div style={{ position: "relative", maxWidth: "440px" }}>
          <span style={{ position: "absolute", left: "14px", top: "50%", transform: "translateY(-50%)", color: "#aaa", fontSize: "16px" }}>⌕</span>
          <input
            type="text"
            placeholder="Search documentation..."
            style={{
              width: "100%", padding: "12px 16px 12px 40px",
              fontSize: "15px", border: "1px solid #e5e5e5", borderRadius: "8px",
              background: "#fafafa", outline: "none", boxSizing: "border-box",
              fontFamily: "system-ui", color: "#1a1a1a",
            }}
            onFocus={e => e.target.style.border = "1px solid #0f172a"}
            onBlur={e => e.target.style.border = "1px solid #e5e5e5"}
          />
          <span style={{ position: "absolute", right: "14px", top: "50%", transform: "translateY(-50%)", fontSize: "11px", color: "#ccc", background: "#f0f0f0", padding: "2px 6px", borderRadius: "4px" }}>⌘K</span>
        </div>
      </div>

      {/* Quick links */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "16px", marginBottom: "56px" }}>
        {[
          { icon: "🚀", title: "Quick Start", desc: "Up and running in 5 minutes", slug: "quick-start" },
          { icon: "⚙️", title: "Installation", desc: "CLI, desktop app, VS Code", slug: "installation" },
          { icon: "🔌", title: "API Reference", desc: "REST API endpoints", slug: "api-reference" },
        ].map(item => (
          <button
            key={item.slug}
            onClick={() => navigate(item.slug)}
            style={{
              padding: "20px", background: "#fff", border: "1px solid #e5e5e5",
              borderRadius: "10px", cursor: "pointer", textAlign: "left",
              fontFamily: "system-ui", transition: "all 0.15s",
            }}
            onMouseEnter={e => { e.currentTarget.style.border = "1px solid #0f172a"; e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.06)"; }}
            onMouseLeave={e => { e.currentTarget.style.border = "1px solid #e5e5e5"; e.currentTarget.style.boxShadow = "none"; }}
          >
            <div style={{ fontSize: "22px", marginBottom: "10px" }}>{item.icon}</div>
            <p style={{ fontSize: "15px", fontWeight: "600", color: "#0f172a", margin: "0 0 4px" }}>{item.title}</p>
            <p style={{ fontSize: "13px", color: "#94a3b8", margin: 0 }}>{item.desc}</p>
          </button>
        ))}
      </div>

      {/* All docs by section */}
      {sections.map(section => (
        <div key={section} style={{ marginBottom: "40px" }}>
          <h2 style={{
            fontSize: "13px", fontWeight: "600", color: "#94a3b8",
            letterSpacing: "0.08em", textTransform: "uppercase",
            marginBottom: "16px", paddingBottom: "10px", borderBottom: "1px solid #f0f0f0",
          }}>
            {section}
          </h2>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
            {docs.filter(d => d.section === section).map(doc => (
              <button
                key={doc.slug}
                onClick={() => navigate(doc.slug)}
                style={{
                  padding: "14px 16px", background: "#fafafa", border: "1px solid #f0f0f0",
                  borderRadius: "8px", cursor: "pointer", textAlign: "left",
                  fontFamily: "system-ui", transition: "all 0.15s",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = "#f0f0f0"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "#fafafa"; }}
              >
                <p style={{ fontSize: "14px", fontWeight: "500", color: "#0f172a", margin: "0 0 2px" }}>{doc.title}</p>
                <p style={{ fontSize: "13px", color: "#94a3b8", margin: 0 }}>{doc.description}</p>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
