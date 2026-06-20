import { useEffect, useState } from "react";

function ApiData() {
  const [datos, setDatos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const API_URL = `${import.meta.env.VITE_API_URL}/posts`;

  useEffect(() => {
    fetch(API_URL)
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error("Error al obtener los datos de la API");
        }
        return respuesta.json();
      })
      .then((data) => {
        setDatos(data.slice(0, 10));
        setCargando(false);
      })
      .catch((err) => {
        setError(err.message);
        setCargando(false);
      });
  }, [API_URL]);

  if (cargando) return <p>Cargando información...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <section>
      <h2>Datos obtenidos desde la API</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {datos.map((item) => (
          <li
            key={item.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "12px",
              marginBottom: "10px"
            }}
          >
            <h3 style={{ margin: "0 0 8px 0" }}>{item.title}</h3>
            <p style={{ margin: "4px 0" }}>
              <strong>Contenido:</strong> {item.body}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default ApiData;