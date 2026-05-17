import { useEffect, useState } from "react";
import { api } from "../api";
import StatCard from "./StatCard";

function DashboardScreen() {
  const [dashboard, setDashboard] = useState({
    projects: [],
    resources: [],
    analytics: [],
    totalProjects: 0,
    totalResources: 0,
    totalAnalytics: 0,
    activeProjects: 0,
    availableResources: 0,
  });
  const [error, setError] = useState("");

  useEffect(() => {
    api.getDashboard()
      .then((data) => {
        setDashboard(data);
        setError("");
      })
      .catch(() => setError("No se pudo cargar el dashboard."));
  }, []);

  const averageProgress = dashboard.projects.length
    ? Math.round(dashboard.projects.reduce((sum, project) => sum + Number(project.progress || 0), 0) / dashboard.projects.length)
    : 0;

  return (
    <>
      <section className="dashboard-header">
        <p className="dashboard-label">Panel general</p>
        <h1>Gestion integral de proyectos tecnologicos</h1>
        <p>Visualiza proyectos, recursos humanos, carga de trabajo e indicadores clave de Innovatech Solutions.</p>
        <div className="dashboard-date">
          <span>Estado del sistema:</span>
          <strong> {error ? "Revisar APIs" : "Operativo"}</strong>
        </div>
      </section>

      {error && <div className="error-message">{error}</div>}

      <section className="stats-grid">
        <StatCard title="Proyectos totales" value={dashboard.totalProjects} detail={`${dashboard.activeProjects} proyectos en progreso`} />
        <StatCard title="Recursos totales" value={dashboard.totalResources} detail={`${dashboard.availableResources} profesionales disponibles`} />
        <StatCard title="Metricas activas" value={dashboard.totalAnalytics} detail="Indicadores cargados desde Analytics" />
        <StatCard title="Avance promedio" value={`${averageProgress}%`} detail="Promedio general de proyectos" />
      </section>

      <section className="dashboard-grid">
        <div className="panel-card">
          <div className="panel-header">
            <p>Gestion de proyectos</p>
            <h2>Proyectos recientes</h2>
          </div>

          <table>
            <thead>
              <tr>
                <th>Proyecto</th>
                <th>Estado</th>
                <th>Avance</th>
              </tr>
            </thead>
            <tbody>
              {dashboard.projects.slice(0, 5).map((project) => (
                <tr key={project.id}>
                  <td>{project.name}</td>
                  <td><span className="status">{project.status}</span></td>
                  <td>
                    <div className="progress-wrapper">
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${project.progress}%` }}></div>
                      </div>
                      <span>{project.progress}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="panel-card">
          <div className="panel-header">
            <p>Recursos humanos</p>
            <h2>Recursos destacados</h2>
          </div>

          {dashboard.resources.slice(0, 4).map((resource) => (
            <div className="resource-card" key={resource.id}>
              <strong>{resource.fullName}</strong>
              <p>{resource.role}</p>
              <div className="capacity-text">
                <span>Disponibilidad</span>
                <strong>{resource.availability}</strong>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default DashboardScreen;
