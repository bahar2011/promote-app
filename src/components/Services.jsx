import { Link } from "react-router-dom";

const Services = () => {
  return (
    <div style={{ padding: "2rem" }}>
      <h2>Services</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        <li>
          <Link to="/services/promote">Promote</Link>
        </li>
        {/* Hier können weitere Services ergänzt werden */}
      </ul>
    </div>
  );
};

export default Services; 