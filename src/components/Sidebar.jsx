import {
  LayoutDashboard,
  FolderKanban,
  Users,
  BarChart3,
  Settings,
} from "lucide-react";

function Sidebar({ activeScreen, setActiveScreen }) {
  return (
    <aside className="sidebar">
      <nav className="sidebar-menu">
        <button
          className={`sidebar-link ${activeScreen === "dashboard" ? "active" : ""}`}
          onClick={() => setActiveScreen("dashboard")}
        >
          <LayoutDashboard size={20} />
          <span>Panel general</span>
        </button>

        <button
          className={`sidebar-link ${activeScreen === "projects" ? "active" : ""}`}
          onClick={() => setActiveScreen("projects")}
        >
          <FolderKanban size={20} />
          <span>Proyectos</span>
        </button>

        <button
          className={`sidebar-link ${activeScreen === "resources" ? "active" : ""}`}
          onClick={() => setActiveScreen("resources")}
        >
          <Users size={20} />
          <span>Recursos humanos</span>
        </button>

        <button
          className={`sidebar-link ${activeScreen === "analytics" ? "active" : ""}`}
          onClick={() => setActiveScreen("analytics")}
        >
          <BarChart3 size={20} />
          <span>Analítica</span>
        </button>

        <button className="sidebar-link">
          <Settings size={20} />
          <span>Configuración</span>
        </button>
      </nav>

      <div className="sidebar-card">
        <p>Arquitectura</p>
        <strong>React + API Gateway + Microservicios</strong>
      </div>
    </aside>
  );
}

export default Sidebar;