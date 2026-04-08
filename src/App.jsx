import { useState } from "react";
import Sidebar from "./components/Sidebar";
import DocPage from "./pages/DocPage";
import HomePage from "./pages/HomePage";
import { docs } from "./data/docs";

export default function App() {
  const [currentSlug, setCurrentSlug] = useState(null);
  const [search, setSearch] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const currentDoc = docs.find(d => d.slug === currentSlug) || null;

  const navigate = (slug) => {
    setCurrentSlug(slug);
    setSearch("");
    window.scrollTo(0, 0);
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", fontFamily: "'Inter', system-ui, sans-serif", background: "#fff", color: "#1a1a1a" }}>
      <Sidebar
        currentSlug={currentSlug}
        navigate={navigate}
        search={search}
        setSearch={setSearch}
        open={sidebarOpen}
        setOpen={setSidebarOpen}
      />
      <main style={{
        flex: 1,
        marginLeft: sidebarOpen ? "260px" : "0",
        transition: "margin-left 0.2s ease",
        minHeight: "100vh",
      }}>
        {currentDoc
          ? <DocPage doc={currentDoc} navigate={navigate} docs={docs} />
          : <HomePage navigate={navigate} />
        }
      </main>
    </div>
  );
}
