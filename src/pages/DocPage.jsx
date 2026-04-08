import MarkdownRenderer from "../components/MarkdownRenderer";
import { docs } from "../data/docs";

export default function DocPage({ doc, navigate, docs: allDocs }) {
  const currentIndex = allDocs.findIndex(d => d.slug === doc.slug);
  const prev = allDocs[currentIndex - 1] || null;
  const next = allDocs[currentIndex + 1] || null;

  // Build table of contents from ## headings
  const headings = doc.content
    .split("\n")
    .filter(line => line.startsWith("## "))
    .map(line => line.slice(3));

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "0 24px" }}>
      <div style={{ maxWidth: "720px", width: "100%", padding: "48px 0 80px" }}>

        {/* Breadcrumb */}
        <p style={{ fontSize: "13px", color: "#999", marginBottom: "12px", fontFamily: "system-ui" }}>
          {doc.section} / {doc.title}
        </p>

        {/* Content */}
        <MarkdownRenderer content={doc.content} />

        {/* Divider */}
        <div style={{ borderTop: "1px solid #e5e5e5", margin: "48px 0 32px" }} />

        {/* Prev / Next */}
        <div style={{ display: "flex", justifyContent: "space-between", gap: "16px" }}>
          {prev ? (
            <button
              onClick={() => navigate(prev.slug)}
              style={{
                flex: 1, padding: "16px 20px", background: "#fafafa",
                border: "1px solid #e5e5e5", borderRadius: "8px", cursor: "pointer",
                textAlign: "left", fontFamily: "system-ui",
              }}
            >
              <p style={{ fontSize: "12px", color: "#999", margin: "0 0 4px", letterSpacing: "0.05em", textTransform: "uppercase" }}>← Previous</p>
              <p style={{ fontSize: "14px", fontWeight: "500", color: "#0f172a", margin: 0 }}>{prev.title}</p>
            </button>
          ) : <div style={{ flex: 1 }} />}

          {next ? (
            <button
              onClick={() => navigate(next.slug)}
              style={{
                flex: 1, padding: "16px 20px", background: "#fafafa",
                border: "1px solid #e5e5e5", borderRadius: "8px", cursor: "pointer",
                textAlign: "right", fontFamily: "system-ui",
              }}
            >
              <p style={{ fontSize: "12px", color: "#999", margin: "0 0 4px", letterSpacing: "0.05em", textTransform: "uppercase" }}>Next →</p>
              <p style={{ fontSize: "14px", fontWeight: "500", color: "#0f172a", margin: 0 }}>{next.title}</p>
            </button>
          ) : <div style={{ flex: 1 }} />}
        </div>
      </div>

      {/* Table of contents */}
      {headings.length > 0 && (
        <div style={{
          position: "sticky", top: "40px", alignSelf: "flex-start",
          width: "200px", flexShrink: 0, marginLeft: "48px", marginTop: "48px",
          display: "block",
        }}>
          <p style={{ fontSize: "11px", color: "#999", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: "600", marginBottom: "12px" }}>
            On this page
          </p>
          {headings.map((h, i) => (
            <p key={i} style={{ fontSize: "13px", color: "#666", marginBottom: "8px", lineHeight: "1.4", cursor: "default" }}>
              {h}
            </p>
          ))}
        </div>
      )}
    </div>
  );
}
