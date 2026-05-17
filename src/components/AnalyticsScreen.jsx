import { useEffect, useState } from "react";
import { api } from "../api";
import StatCard from "./StatCard";

const emptyMetric = {
  id: "",
  metricName: "",
  metricType: "QUALITY",
  metricValue: "",
  description: "",
  generatedDate: "",
};

function AnalyticsScreen() {
  const [metrics, setMetrics] = useState([]);
  const [formData, setFormData] = useState(emptyMetric);
  const [isEditing, setIsEditing] = useState(false);
  const [error, setError] = useState("");

  const loadMetrics = async () => {
    try {
      setMetrics(await api.getAnalytics());
      setError("");
    } catch {
      setError("No se pudieron cargar las metricas.");
    }
  };

  useEffect(() => {
    let active = true;

    api.getAnalytics()
      .then((data) => {
        if (!active) return;
        setMetrics(data);
        setError("");
      })
      .catch(() => {
        if (active) setError("No se pudieron cargar las metricas.");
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
    metricName: formData.metricName,
    metricType: formData.metricType,
    metricValue: Number(formData.metricValue),
    description: formData.description,
    generatedDate: formData.generatedDate,
  });

  const handleSubmit = async () => {
    try {
      if (isEditing) {
        await api.updateMetric(formData.id, buildPayload());
      } else {
        await api.createMetric(buildPayload());
      }
      clearForm();
      await loadMetrics();
    } catch {
      setError("No se pudo guardar la metrica.");
    }
  };

  const handleEdit = (metric) => {
    setFormData(metric);
    setIsEditing(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Deseas eliminar esta metrica?")) return;
    try {
      await api.deleteMetric(id);
      await loadMetrics();
    } catch {
      setError("No se pudo eliminar la metrica.");
    }
  };

  const clearForm = () => {
    setFormData(emptyMetric);
    setIsEditing(false);
  };

  const averageValue = metrics.length
    ? Math.round(metrics.reduce((sum, metric) => sum + Number(metric.metricValue || 0), 0) / metrics.length)
    : 0;

  return (
    <section className="screen">
      <div className="screen-header">
        <div>
          <p className="dashboard-label">Monitoreo y analitica</p>
          <h1>Indicadores clave de desempeno</h1>
          <p>Consulta metricas de avance, utilizacion de recursos y estado general de la organizacion.</p>
        </div>
      </div>

      {error && <div className="error-message">{error}</div>}

      <section className="stats-grid">
        <StatCard title="Metricas" value={metrics.length} detail="Registros almacenados" />
        <StatCard title="Promedio" value={`${averageValue}%`} detail="Promedio de valores KPI" />
        <StatCard title="Ultimo tipo" value={metrics.at(-1)?.metricType || "-"} detail="Tipo de metrica mas reciente" />
      </section>

      <div className="panel-card">
        <h2>{isEditing ? "Editar metrica" : "Nueva metrica"}</h2>
        <div className="form-grid">
          <input name="metricName" placeholder="Nombre de metrica" value={formData.metricName} onChange={handleChange} />
          <input name="metricType" placeholder="Tipo" value={formData.metricType} onChange={handleChange} />
          <input type="number" name="metricValue" placeholder="Valor" value={formData.metricValue} onChange={handleChange} />
          <input name="description" placeholder="Descripcion" value={formData.description} onChange={handleChange} />
          <input type="date" name="generatedDate" value={formData.generatedDate} onChange={handleChange} />
        </div>
        <div className="form-actions">
          <button className="small-button" onClick={handleSubmit}>{isEditing ? "Actualizar" : "Crear"}</button>
          <button className="secondary-button" onClick={clearForm}>Limpiar</button>
        </div>
      </div>

      <div className="panel-card">
        <h2>Metricas registradas</h2>
        <table>
          <thead>
            <tr>
              <th>Metrica</th>
              <th>Tipo</th>
              <th>Valor</th>
              <th>Fecha</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map((metric) => (
              <tr key={metric.id}>
                <td>{metric.metricName}</td>
                <td><span className="status">{metric.metricType}</span></td>
                <td>{metric.metricValue}</td>
                <td>{metric.generatedDate}</td>
                <td>
                  <button className="table-button" onClick={() => handleEdit(metric)}>Editar</button>
                  <button className="table-button danger" onClick={() => handleDelete(metric.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default AnalyticsScreen;