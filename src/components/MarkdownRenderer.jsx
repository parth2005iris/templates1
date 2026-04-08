export default function MarkdownRenderer({ content }) {
  const lines = content.split("\n");
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // H1
    if (line.startsWith("# ")) {
      elements.push(
        <h1 key={i} style={{ fontSize: "32px", fontWeight: "700", color: "#0f172a", marginBottom: "8px", letterSpacing: "-0.5px", lineHeight: "1.2" }}>
          {renderInline(line.slice(2))}
        </h1>
      );
      i++; continue;
    }

    // H2
    if (line.startsWith("## ")) {
      elements.push(
        <h2 key={i} style={{ fontSize: "20px", fontWeight: "600", color: "#0f172a", marginTop: "36px", marginBottom: "12px", paddingBottom: "8px", borderBottom: "1px solid #e5e5e5" }}>
          {renderInline(line.slice(3))}
        </h2>
      );
      i++; continue;
    }

    // H3
    if (line.startsWith("### ")) {
      elements.push(
        <h3 key={i} style={{ fontSize: "16px", fontWeight: "600", color: "#0f172a", marginTop: "24px", marginBottom: "8px" }}>
          {renderInline(line.slice(4))}
        </h3>
      );
      i++; continue;
    }

    // Code block
    if (line.startsWith("```")) {
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <pre key={i} style={{
          background: "#0f172a", color: "#e2e8f0", borderRadius: "8px",
          padding: "20px 24px", overflow: "auto", fontSize: "13px",
          lineHeight: "1.7", margin: "20px 0", fontFamily: "'Fira Code', 'Courier New', monospace",
        }}>
          <code>{codeLines.join("\n")}</code>
        </pre>
      );
      i++; continue;
    }

    // Table
    if (line.includes("|") && lines[i + 1]?.includes("---")) {
      const headers = line.split("|").filter(c => c.trim()).map(c => c.trim());
      i += 2; // skip header + separator
      const rows = [];
      while (i < lines.length && lines[i].includes("|")) {
        rows.push(lines[i].split("|").filter(c => c.trim()).map(c => c.trim()));
        i++;
      }
      elements.push(
        <div key={i} style={{ overflowX: "auto", margin: "20px 0" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
            <thead>
              <tr style={{ background: "#f8fafc" }}>
                {headers.map((h, j) => (
                  <th key={j} style={{ padding: "10px 14px", textAlign: "left", fontWeight: "600", color: "#0f172a", borderBottom: "1px solid #e5e5e5", whiteSpace: "nowrap" }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, j) => (
                <tr key={j} style={{ borderBottom: "1px solid #f0f0f0" }}>
                  {row.map((cell, k) => (
                    <td key={k} style={{ padding: "10px 14px", color: "#374151", verticalAlign: "top" }}>
                      {renderInline(cell)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Bullet list
    if (line.startsWith("- ")) {
      const items = [];
      while (i < lines.length && lines[i].startsWith("- ")) {
        items.push(lines[i].slice(2));
        i++;
      }
      elements.push(
        <ul key={i} style={{ margin: "12px 0", paddingLeft: "20px" }}>
          {items.map((item, j) => (
            <li key={j} style={{ fontSize: "15px", color: "#374151", lineHeight: "1.7", marginBottom: "4px" }}>
              {renderInline(item)}
            </li>
          ))}
        </ul>
      );
      continue;
    }

    // Numbered list
    if (/^\d+\. /.test(line)) {
      const items = [];
      while (i < lines.length && /^\d+\. /.test(lines[i])) {
        items.push(lines[i].replace(/^\d+\. /, ""));
        i++;
      }
      elements.push(
        <ol key={i} style={{ margin: "12px 0", paddingLeft: "20px" }}>
          {items.map((item, j) => (
            <li key={j} style={{ fontSize: "15px", color: "#374151", lineHeight: "1.7", marginBottom: "4px" }}>
              {renderInline(item)}
            </li>
          ))}
        </ol>
      );
      continue;
    }

    // Empty line
    if (line.trim() === "") { i++; continue; }

    // Paragraph
    elements.push(
      <p key={i} style={{ fontSize: "15px", color: "#374151", lineHeight: "1.8", marginBottom: "16px" }}>
        {renderInline(line)}
      </p>
    );
    i++;
  }

  return <div>{elements}</div>;
}

function renderInline(text) {
  const parts = [];
  let remaining = text;
  let key = 0;

  while (remaining.length > 0) {
    // Bold
    const boldMatch = remaining.match(/\*\*(.+?)\*\*/);
    // Inline code
    const codeMatch = remaining.match(/`(.+?)`/);
    // Link
    const linkMatch = remaining.match(/\[(.+?)\]\((.+?)\)/);

    const matches = [boldMatch, codeMatch, linkMatch].filter(Boolean);
    if (matches.length === 0) { parts.push(remaining); break; }

    const first = matches.reduce((a, b) => a.index < b.index ? a : b);

    if (first.index > 0) parts.push(remaining.slice(0, first.index));

    if (first === boldMatch) {
      parts.push(<strong key={key++} style={{ fontWeight: "600", color: "#0f172a" }}>{first[1]}</strong>);
      remaining = remaining.slice(first.index + first[0].length);
    } else if (first === codeMatch) {
      parts.push(<code key={key++} style={{ background: "#f1f5f9", color: "#0f172a", padding: "1px 6px", borderRadius: "4px", fontSize: "13px", fontFamily: "'Fira Code', monospace" }}>{first[1]}</code>);
      remaining = remaining.slice(first.index + first[0].length);
    } else if (first === linkMatch) {
      parts.push(<a key={key++} href={first[2]} style={{ color: "#2563eb", textDecoration: "none" }}>{first[1]}</a>);
      remaining = remaining.slice(first.index + first[0].length);
    }
  }

  return parts;
}
