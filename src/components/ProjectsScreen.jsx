import { useEffect, useState } from "react";
import { api } from "../api";

const emptyProject = {
  id: "",
  name: "",
  description: "",
  status: "PLANNED",
  startDate: "",
  endDate: "",
  progress: "",
};

function ProjectsScreen() {
  const [projects, setProjects] = useState([]);
  const [formData, setFormData] = useState(emptyProject);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");

  const loadProjects = async () => {
    try {
      setProjects(await api.getProjects());
      setError("");
    } catch {
      setError("No se pudieron cargar los proyectos.");
    }
  };

  useEffect(() => {
    let active = true;

    api.getProjects()
      .then((data) => {
        if (!active) return;
        setProjects(data);
        setError("");
      })
      .catch(() => {
        if (active) setError("No se pudieron cargar los proyectos.");
      });

    return () => {
      active = false;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const buildPayload = () => ({
    name: formData.name,
    description: formData.description,
    status: formData.status,
    startDate: formData.startDate,
    endDate: formData.endDate,
    progress: Number(formData.progress),
  });

  const handleSubmit = async () => {
    try {
      if (isEditing) {
        await api.updateProject(formData.id, buildPayload());
      } else {
        await api.createProject(buildPayload());
      }
      clearForm();
      await loadProjects();
    } catch {
      setError("No se pudo guardar el proyecto.");
    }
  };

  const handleEdit = (project) => {
    setFormData(project);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Deseas eliminar este proyecto?")) return;
    try {
      await api.deleteProject(id);
      await loadProjects();
    } catch {
      setError("No se pudo eliminar el proyecto.");
    }
  };

  const clearForm = () => {
    setFormData(emptyProject);
    setIsEditing(false);
  };

  return (
    <section className="screen">
      <div className="screen-header">
        <div>
          <p className="dashboard-label">Gestion de proyectos</p>
          <h1>Administrar proyectos</h1>
          <p>Crea, edita y elimina proyectos tecnologicos de la organizacion.</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="panel-card">
        <h2>{isEditing ? "Editar proyecto" : "Nuevo proyecto"}</h2>

        <div className="form-grid">
          <input name="name" placeholder="Nombre del proyecto" value={formData.name} onChange={handleChange} />
          <input name="description" placeholder="Descripcion" value={formData.description} onChange={handleChange} />
          <select name="status" value={formData.status} onChange={handleChange}>
            <option value="PLANNED">Planificado</option>
            <option value="IN_PROGRESS">En progreso</option>
            <option value="COMPLETED">Completado</option>
          </select>
          <input type="date" name="startDate" value={formData.startDate} onChange={handleChange} />
          <input type="date" name="endDate" value={formData.endDate} onChange={handleChange} />
          <input type="number" name="progress" placeholder="Avance %" value={formData.progress} onChange={handleChange} />
        </div>

        <div className="form-actions">
          <button className="small-button" onClick={handleSubmit}>{isEditing ? "Actualizar" : "Crear"}</button>
          <button className="secondary-button" onClick={clearForm}>Limpiar</button>
        </div>
      </div>

      <div className="panel-card">
        <h2>Listado de proyectos</h2>
        <table>
          <thead>
            <tr>
              <th>Proyecto</th>
              <th>Estado</th>
              <th>Inicio</th>
              <th>Fin</th>
              <th>Avance</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td>{project.name}</td>
                <td><span className="status">{project.status}</span></td>
                <td>{project.startDate}</td>
                <td>{project.endDate}</td>
                <td>{project.progress}%</td>
                <td>
                  <button className="table-button" onClick={() => handleEdit(project)}>Editar</button>
                  <button className="table-button danger" onClick={() => handleDelete(project.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ProjectsScreen;