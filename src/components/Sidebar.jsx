import { docs, sections } from "../data/docs";

export default function Sidebar({ currentSlug, navigate, search, setSearch, open, setOpen }) {
  const filtered = search
    ? docs.filter(d =>
        d.title.toLowerCase().includes(search.toLowerCase()) ||
        d.description.toLowerCase().includes(search.toLowerCase())
      )
    : null;

  return (
    <>
      {/* Toggle button when closed */}
      {!open && (
        <button
          onClick={() => setOpen(true)}
          style={{
            position: "fixed", top: "16px", left: "16px", zIndex: 200,
            background: "#fff", border: "1px solid #e5e5e5", borderRadius: "6px",
            padding: "6px 10px", cursor: "pointer", fontSize: "14px",
          }}
        >
          ☰
        </button>
      )}

      <aside style={{
        position: "fixed", top: 0, left: 0, bottom: 0,
        width: "260px",
        background: "#fafafa",
        borderRight: "1px solid #e5e5e5",
        display: "flex", flexDirection: "column",
        transform: open ? "translateX(0)" : "translateX(-100%)",
        transition: "transform 0.2s ease",
        zIndex: 100,
        overflowY: "auto",
      }}>
        {/* Logo */}
        <div style={{
          padding: "16px 20px",
          borderBottom: "1px solid #e5e5e5",
          display: "flex", alignItems: "center", justifyContent: "space-between",
        }}>
          <div
            onClick={() => { navigate(null); }}
            style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}
          >
            <div style={{
              width: "28px", height: "28px", borderRadius: "6px",
              background: "#0f172a", display: "flex", alignItems: "center",
              justifyContent: "center", color: "#fff", fontSize: "14px", fontWeight: "700",
            }}>F</div>
            <span style={{ fontSize: "15px", fontWeight: "600", color: "#1a1a1a" }}>Flowdesk Docs</span>
          </div>
          <button
            onClick={() => setOpen(false)}
            style={{
              background: "none", border: "none", cursor: "pointer",
              fontSize: "16px", color: "#999", padding: "2px",
            }}
          >✕</button>
        </div>

        {/* Search */}
        <div style={{ padding: "12px 16px", borderBottom: "1px solid #e5e5e5" }}>
          <input
            type="text"
            placeholder="Search docs..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={{
              width: "100%", padding: "7px 12px", fontSize: "13px",
              border: "1px solid #e5e5e5", borderRadius: "6px",
              background: "#fff", outline: "none", boxSizing: "border-box",
              color: "#1a1a1a",
            }}
          />
        </div>

        {/* Nav */}
        <nav style={{ padding: "12px 0", flex: 1 }}>
          {filtered ? (
            <div style={{ padding: "0 8px" }}>
              <p style={{ fontSize: "11px", color: "#999", padding: "0 12px 8px", letterSpacing: "0.05em", textTransform: "uppercase", fontWeight: "600" }}>
                {filtered.length} result{filtered.length !== 1 ? "s" : ""}
              </p>
              {filtered.map(doc => (
                <NavItem key={doc.id} doc={doc} currentSlug={currentSlug} navigate={navigate} />
              ))}
            </div>
          ) : (
            sections.map(section => (
              <div key={section} style={{ marginBottom: "8px" }}>
                <p style={{
                  fontSize: "11px", color: "#999", padding: "4px 20px 6px",
                  letterSpacing: "0.07em", textTransform: "uppercase", fontWeight: "600",
                }}>
                  {section}
                </p>
                {docs.filter(d => d.section === section).map(doc => (
                  <NavItem key={doc.id} doc={doc} currentSlug={currentSlug} navigate={navigate} />
                ))}
              </div>
            ))
          )}
        </nav>

        {/* Bottom */}
        <div style={{ padding: "16px 20px", borderTop: "1px solid #e5e5e5" }}>
          <p style={{ fontSize: "12px", color: "#aaa", margin: 0 }}>Flowdesk v2.4.1</p>
        </div>
      </aside>
    </>
  );
}

function NavItem({ doc, currentSlug, navigate }) {
  const active = currentSlug === doc.slug;
  return (
    <button
      onClick={() => navigate(doc.slug)}
      style={{
        display: "block", width: "100%", textAlign: "left",
        padding: "6px 20px", background: active ? "#f0f0f0" : "none",
        border: "none", cursor: "pointer", fontSize: "14px",
        color: active ? "#0f172a" : "#555",
        fontWeight: active ? "500" : "400",
        borderLeft: active ? "2px solid #0f172a" : "2px solid transparent",
        transition: "all 0.1s",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
      onMouseEnter={e => { if (!active) e.currentTarget.style.color = "#1a1a1a"; }}
      onMouseLeave={e => { if (!active) e.currentTarget.style.color = "#555"; }}
    >
      {doc.title}
    </button>
  );
}
