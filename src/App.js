import { useState } from "react";
import Titulo from "./Titulo";
import TarjetaDePerfil from "./TarjetaDePerfil";
import ListaDeHabilidades from "./ListaDeHabilidades";

export default function App() {
  // Objeto usuario
  const usuario = {
    nombre: "Gaston Toro",
    profesion: "Desarrollador Web",
    edad: 31,
  };

  // Estado para mostrar/ocultar lista
  const [mostrarLista, setMostrarLista] = useState(true);

  // Lista de habilidades
  const habilidades = ["React", "JavaScript", "HTML", "CSS"];

  // Función para alternar la visibilidad
  const toggleLista = () => setMostrarLista(!mostrarLista);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <Titulo />
      <TarjetaDePerfil usuario={usuario} />

      <button onClick={toggleLista}>
        {mostrarLista ? "Ocultar habilidades" : "Mostrar habilidades"}
      </button>

      {/* Renderizado condicional con && */}
      {mostrarLista && <ListaDeHabilidades habilidades={habilidades} />}
    </div>
  );
}