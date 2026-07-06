import { useState } from "react";
import "./App.css";

export default function App() {
  // Simuladores de estado de la API
  const [productos, setProductos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  // Simuladores de estado del Formulario
  const [email, setEmail] = useState("");
  
  // REGISTRAR REGLA DE VALIDACIÓN (Estado Invalid)
  const isEmailValid = email.includes("@") && email.endsWith(".com");
  // REGISTRAR REGLA DE BLOQUEO (Estado Disabled)
  const isButtonDisabled = !email || !isEmailValid;

  // Función para simular éxito con datos
  const simularCaminoFeliz = () => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      setProductos([
        { id: 1, nombre: "Laptop HP Intel i3", imagen: "" }, // Sin imagen para forzar Fallback
        { id: 2, nombre: "Memoria RAM 8GB", imagen: "https://via.placeholder.com/150" }
      ]);
      setIsLoading(false);
    }, 1500);
  };

  // Función para simular respuesta vacía (Empty State)
  const simularApiVacia = () => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      setProductos([]);
      setIsLoading(false);
    }, 1500);
  };

  // Función para simular caída del servidor (Error State)
  const simularErrorServidor = () => {
    setIsLoading(true);
    setTimeout(() => {
      setError("Error 500: Conexión perdida con la base de datos.");
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="panel-practica">
      <h1>🔬 Laboratorio de Matriz de Estados</h1>
      <p>Interactúa con los controles para simular los comportamientos del Frontend.</p>

      {/* CONTROLADOR DE SIMULACIONES */}
      <div className="controles">
        <button onClick={simularCaminoFeliz}>Simular Datos OK</button>
        <button onClick={simularApiVacia}>Simular Lista Vacía</button>
        <button onClick={simularErrorServidor}>Simular Error de Servidor</button>
      </div>

      <hr />

      {/* 📊 RENDERIZADO CONDICIONAL DEFENSIVO */}
      <div className="zona-render">
        
        {/* 1. ESTADO: LOADING */}
        {isLoading && (
          <div className="estado-loading">
            <span className="spinner">⏳</span> Cargando información desde el servidor...
          </div>
        )}

        {/* 2. ESTADO: ERROR */}
        {!isLoading && error && (
          <div className="estado-error">
            <p>🚨 {error}</p>
            <button onClick={simularCaminoFeliz}>🔄 Mitigar: Reintentar petición</button>
          </div>
        )}

        {/* 3. ESTADO: EMPTY STATE */}
        {!isLoading && !error && productos.length === 0 && (
          <div className="estado-empty">
            <p>📂 No se encontraron registros coincidentes en este módulo.</p>
          </div>
        )}

        {/* CAMINO FELIZ (Solo renderiza si pasó los filtros defensivos de arriba) */}
        {!isLoading && !error && productos.length > 0 && (
          <div className="grid-productos">
            {productos.map((prod) => (
              <div key={prod.id} className="tarjeta">
                {/* 4. ESTADO: FALLBACK (Si no hay foto, pone una por defecto) */}
                <img 
                  src={prod.imagen || "https://placehold.co/150x150?text=Sin+Foto"} 
                  alt={prod.nombre} 
                />
                <h3>{prod.nombre}</h3>
              </div>
            ))}
          </div>
        )}
      </div>

      <hr />

      {/* 🔐 CONTROL DE FORMULARIOS (PREVENCIÓN ACTIVA) */}
      <div className="zona-formulario">
        <h3>Formulario de Control Preventivo</h3>
        <input 
          type="email" 
          placeholder="Ingresa tu correo institucional" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* 5. ESTADO: INVALID */}
        {!isEmailValid && email.length > 0 && (
          <p className="msg-invalido">❌ Estructura de correo inválida (debe contener @ y .com)</p>
        )}

        {/* 6. ESTADO: DISABLED */}
        <button disabled={isButtonDisabled} className="btn-enviar">
          {isButtonDisabled ? "Campos Incompletos / Inválidos" : "✓ Enviar Registro"}
        </button>
      </div>
    </div>
  );
}