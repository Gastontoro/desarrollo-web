// ListaDeHabilidades.jsx
export default function ListaDeHabilidades({ habilidades }) {
  return (
    <div>
      {habilidades.length > 0 ? (
        <ul>
          {habilidades.map((habilidad, index) => (
            <li key={index}>{habilidad}</li>
          ))}
        </ul>
      ) : (
        <p>me considero un buen orador, y quiero aprender programacion</p>
      )}
    </div>
  );
}