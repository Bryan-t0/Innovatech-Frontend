function StatCard({ title, value, detail }) {
  return (
    <article className="stat-card">
      <p>{title}</p>
      <h3>{value}</h3>
      <span>{detail}</span>
    </article>
  );
}

export default StatCard;