import { Bell, UserCircle } from "lucide-react";

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-brand">
        <div className="brand-icon">IS</div>

        <div>
          <h2>Innovatech Solutions</h2>
          <span>Plataforma de gestión interna</span>
        </div>
      </div>

      <div className="navbar-actions">
        <button className="icon-button">
          <Bell size={20} />
        </button>

        <div className="user-box">
          <UserCircle size={28} />
          <div>
            <strong>Administrador</strong>
            <span>Gestión de proyectos</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Navbar;