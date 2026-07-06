import { useState } from "react";
import "./App.css";

export default function App() {
  // ==========================================
  // 1. ZONA DE ESTADOS (HOOKS)
  // ==========================================
  const [productos, setProductos] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [email, setEmail] = useState("");

  // 🔴 ¡AQUÍ VAN LOS NUEVOS ESTADOS DE SEGURIDAD!
  const [inputInseguro, setInputInseguro] = useState("");
  const [mostrarBotonSecreto, setMostrarBotonSecreto] = useState(false);

  // ==========================================
  // 2. REGLAS DE VALIDACIÓN FORMAL
  // ==========================================
  const isEmailValid = email.includes("@") && email.endsWith(".com");
  const isButtonDisabled = !email || !isEmailValid;

  // ==========================================
  // 3. FUNCIONES DE SIMULACIÓN Y LÓGICA
  // ==========================================
  const simularCaminoFeliz = () => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      setProductos([
        { id: 1, nombre: "Laptop HP Intel i3", imagen: "" }, 
        { id: 2, nombre: "Memoria RAM 8GB", imagen: "https://via.placeholder.com/150" }
      ]);
      setIsLoading(false);
    }, 1500);
  };

  const simularApiVacia = () => {
    setIsLoading(true);
    setError(null);
    setTimeout(() => {
      setProductos([]);
      setIsLoading(false);
    }, 1500);
  };

  const simularErrorServidor = () => {
    setIsLoading(true);
    setTimeout(() => {
      setError("Error 500: Conexión perdida con la base de datos.");
      setIsLoading(false);
    }, 1500);
  };

  // 🔴 ¡AQUÍ VA LA NUEVA FUNCIÓN DE LOCALSTORAGE!
  const guardarDatoEnLocalStorage = (tipo) => {
    if (tipo === "INSEGURO") {
      localStorage.setItem("user_session_token", "JWT_SECRETO_EXPUESTO_12345");
      alert("¡Mal hecho! Token guardado en LocalStorage. Revisa la pestaña Aplicación en tus DevTools.");
    } else {
      localStorage.setItem("user_theme", "dark");
      alert("¡Correcto! Preferencia de interfaz guardada de forma segura.");
    }
  };

  // ==========================================
  // 4. RENDERIZADO DE INTERFAZ (UI)
  // ==========================================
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

      {/* RENDERIZADO CONDICIONAL DEFENSIVO */}
      <div className="zona-render">
        
        {/* LOADING */}
        {isLoading && (
          <div className="estado-loading">
            <span className="spinner">⏳</span> Cargando información desde el servidor...
          </div>
        )}

        {/* ERROR */}
        {!isLoading && error && (
          <div className="estado-error">
            <p>🚨 {error}</p>
            <button onClick={simularCaminoFeliz}>🔄 Mitigar: Reintentar petición</button>
          </div>
        )}

        {/* EMPTY STATE */}
        {!isLoading && !error && productos.length === 0 && (
          <div className="estado-empty">
            <p>📂 No se encontraron registros coincidentes en este módulo.</p>
          </div>
        )}

        {/* CAMINO FELIZ */}
        {!isLoading && !error && productos.length > 0 && (
          <div className="grid-productos">
            {productos.map((prod) => (
              <div key={prod.id} className="tarjeta">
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

      {/* CONTROL DE FORMULARIOS */}
      <div className="zona-formulario">
        <h3>Formulario de Control Preventivo (Módulo 1)</h3>
        <input 
          type="email" 
          placeholder="Ingresa tu correo institucional" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        {!isEmailValid && email.length > 0 && (
          <p className="msg-invalido">❌ Estructura de correo inválida (debe contener @ y .com)</p>
        )}

        <button disabled={isButtonDisabled} className="btn-enviar">
          {isButtonDisabled ? "Campos Incompletos / Inválidos" : "✓ Enviar Registro"}
        </button>
      </div>

      <hr />

      {/* 🔴 INTERFAZ VISUAL DEL SEGUNDO MÓDULO (SEGURIDAD Y AUDITORÍA) */}
      <div className="zona-formulario" style={{ marginTop: "20px", borderTop: "2px dashed #555", paddingTop: "20px" }}>
        <h3>🔒 Laboratorio de Exposición y Límites (Módulo 2)</h3>
        
        {/* PRUEBA LOCALSTORAGE */}
        <div style={{ marginBottom: "20px" }}>
          <h4>1. Almacenamiento en Cliente (Local Storage)</h4>
          <button onClick={() => guardarDatoEnLocalStorage("INSEGURO")} style={{ background: "#e74c3c", color: "white", marginRight: "10px" }}>
            Simular Mal Uso (Guardar Token)
          </button>
          <button onClick={() => guardarDatoEnLocalStorage("SEGURO")} style={{ background: "#2ecc71", color: "white" }}>
            Simular Buen Uso (Guardar Tema)
          </button>
        </div>

        {/* PRUEBA XSS ESCAPING */}
        <div style={{ marginBottom: "20px" }}>
          <h4>2. Sanitización Nativa contra XSS</h4>
          <input 
            type="text" 
            placeholder="Escribe código HTML aquí..." 
            value={inputInseguro}
            onChange={(e) => setInputInseguro(e.target.value)}
            style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
          />
          <p style={{ fontSize: "14px", background: "#222", padding: "10px", borderRadius: "5px" }}>
            <strong>Visualización Segura:</strong> {inputInseguro}
          </p>
        </div>

        {/* PRUEBA OCULTAR VS PROTEGER */}
        <div>
          <h4>3. Seguridad por Ocultación (Falacia)</h4>
          <button onClick={() => setMostrarBotonSecreto(!mostrarBotonSecreto)}>
            {mostrarBotonSecreto ? "Ocultar panel con CSS" : "Mostrar panel con CSS"}
          </button>
          
          <div style={{ display: mostrarBotonSecreto ? "block" : "none", marginTop: "15px", padding: "15px", background: "#2a2a2a", borderLeft: "4px solid #e74c3c" }}>
            <p style={{ color: "#e74c3c", margin: "0 0 10px 0" }}>⚠️ Panel Administrativo Oculto mediante CSS (Inspeccionable)</p>
            <button onClick={() => alert("Acción crítica ejecutada directamente desde el cliente.")}>
              Eliminar Registros del Servidor
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}