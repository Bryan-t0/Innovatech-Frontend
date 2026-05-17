import { useEffect, useState } from "react";
import { api } from "../api";

const emptyResource = {
  id: "",
  fullName: "",
  role: "",
  availability: "AVAILABLE",
  email: "",
  assignedProjectId: "",
};

function ResourcesScreen() {
  const [resources, setResources] = useState([]);
  const [formData, setFormData] = useState(emptyResource);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");

  const loadResources = async () => {
    try {
      setResources(await api.getResources());
      setError("");
    } catch {
      setError("No se pudieron cargar los recursos.");
    }
  };

  useEffect(() => {
    let active = true;

    api.getResources()
      .then((data) => {
        if (!active) return;
        setResources(data);
        setError("");
      })
      .catch(() => {
        if (active) setError("No se pudieron cargar los recursos.");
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
    fullName: formData.fullName,
    role: formData.role,
    availability: formData.availability,
    email: formData.email,
    assignedProjectId: formData.assignedProjectId ? Number(formData.assignedProjectId) : null,
  });

  const handleSubmit = async () => {
    try {
      if (isEditing) {
        await api.updateResource(formData.id, buildPayload());
      } else {
        await api.createResource(buildPayload());
      }
      clearForm();
      await loadResources();
    } catch {
      setError("No se pudo guardar el recurso.");
    }
  };

  const handleEdit = (resource) => {
    setFormData({ ...resource, assignedProjectId: resource.assignedProjectId ?? "" });
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Deseas eliminar este recurso?")) return;
    try {
      await api.deleteResource(id);
      await loadResources();
    } catch {
      setError("No se pudo eliminar el recurso.");
    }
  };

  const clearForm = () => {
    setFormData(emptyResource);
    setIsEditing(false);
  };

  return (
    <section className="screen">
      <div className="screen-header">
        <div>
          <p className="dashboard-label">Recursos humanos</p>
          <h1>Administrar recursos y capacidad</h1>
          <p>Gestiona profesionales, disponibilidad, asignacion a proyectos y carga laboral.</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <div className="panel-card">
        <h2>{isEditing ? "Editar recurso" : "Nuevo recurso"}</h2>

        <div className="form-grid">
          <input name="fullName" placeholder="Nombre completo" value={formData.fullName} onChange={handleChange} />
          <input name="role" placeholder="Rol" value={formData.role} onChange={handleChange} />
          <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
          <select name="availability" value={formData.availability} onChange={handleChange}>
            <option value="AVAILABLE">Disponible</option>
            <option value="ASSIGNED">Asignado</option>
            <option value="UNAVAILABLE">No disponible</option>
          </select>
          <input type="number" name="assignedProjectId" placeholder="ID proyecto asignado" value={formData.assignedProjectId} onChange={handleChange} />
        </div>

        <div className="form-actions">
          <button className="small-button" onClick={handleSubmit}>{isEditing ? "Actualizar" : "Crear"}</button>
          <button className="secondary-button" onClick={clearForm}>Limpiar</button>
        </div>
      </div>

      <div className="panel-card">
        <h2>Listado de recursos</h2>
        <table>
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Rol</th>
              <th>Email</th>
              <th>Disponibilidad</th>
              <th>Proyecto</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {resources.map((resource) => (
              <tr key={resource.id}>
                <td>{resource.fullName}</td>
                <td>{resource.role}</td>
                <td>{resource.email}</td>
                <td><span className="status">{resource.availability}</span></td>
                <td>{resource.assignedProjectId ?? "Sin asignar"}</td>
                <td>
                  <button className="table-button" onClick={() => handleEdit(resource)}>Editar</button>
                  <button className="table-button danger" onClick={() => handleDelete(resource.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default ResourcesScreen;