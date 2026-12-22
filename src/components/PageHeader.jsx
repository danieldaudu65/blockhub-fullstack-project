import "./PageHeader.css";

// Title strip at the top of the Shop, About and Contact pages
function PageHeader({ title, subtitle }) {
  return (
    <section className="page-header">
      <div className="container">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
    </section>
  );
}

export default PageHeader;
