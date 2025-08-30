// TarjetaDePerfil.jsx
export default function TarjetaDePerfil({ usuario }) {
  return (
    <div style={{ border: "1px solid gray", borderRadius: "8px", padding: "10px", margin: "10px 0" }}>
      <h2>{usuario.nombre}</h2>
      <p>Profesión: Administracion {usuario.profesion}</p>
      <p>Edad: 31 {usuario.edad}</p>
    </div>
  );
}