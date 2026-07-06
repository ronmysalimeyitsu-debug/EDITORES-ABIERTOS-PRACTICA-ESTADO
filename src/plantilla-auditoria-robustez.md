# Plantilla de Auditoría de Robustez — Clase 08
**Proyecto auditado:** Laboratorio de Matriz de Estados y Seguridad Frontend
**Fecha:** 06 de Julio de 2026
**Estudiante:** Ronmy Salimey

---

## 1. Checklist de estados problemáticos

### Loading
- [x] ¿La app muestra algo mientras carga?
- **¿Qué ve el usuario actualmente?:** Un spinner animado (`⏳`) acompañado del mensaje informativo: *"Cargando información desde el servidor..."*.
- **¿Qué debería ver?:** Un indicador visual claro que deshabilite los clics secundarios para evitar llamadas duplicadas.

### Error
- [x] ¿La app muestra un mensaje cuando algo falla?
- **¿Qué ve el usuario actualmente?:** Un banner de alerta crítica (`🚨 Error 500: Conexión perdida...`) junto con un botón operativo de mitigación: `🔄 Mitigar: Reintentar petición`.
- **¿Qué debería ver?:** El código de error, una explicación clara de lo sucedido y una vía de escape para reintentar la acción.

### Empty state
- [x] ¿La app muestra algo cuando no hay datos?
- **¿Qué ve el usuario actualmente?:** Un contenedor limpio con el mensaje: `📂 No se encontraron registros coincidentes en este módulo.`.
- **¿Qué debería ver?:** Un aviso explícito que aclare que la aplicación funciona correctamente pero que la base de datos o el filtro no arrojó resultados.

### Fallback de imágenes
- [x] ¿Las imágenes rotas o nulas tienen imagen de reemplazo?
- **Comportamiento actual:** Se implementó un operador lógico OR (`||`). Si el campo `prod.imagen` viene vacío o nulo (como en la Laptop HP), el frontend renderiza automáticamente un placeholder seguro: `https://placehold.co/150x150?text=Sin+Foto`.

### Formulario — validación
- [x] ¿El formulario valida antes de enviar?
- [x] ¿Los mensajes de error son claros y útiles?
- [x] ¿El botón está disabled cuando el formulario no es válido?
- **Comportamiento actual:** El botón de envío evalúa reactivamente el estado. Si el input está vacío o no cumple con poseer `@` y finalizar en `.com`, el botón cambia su etiqueta a `Campos Incompletos / Inválidos` y se bloquea nativamente mediante la propiedad `disabled`.

### LocalStorage
- [x] ¿La app tiene protección contra JSON corrupto?
- [x] ¿Se guardan datos sensibles? (¿cuáles?)
- **Comportamiento actual:** Se auditaron los almacenes de persistencia local. Se restringió el uso de tokens de sesión (`JWT`) en este espacio expuesto y se redirigió el almacenamiento exclusivamente a preferencias no críticas del sistema de interfaz (como `user_theme: dark`).

---

## 2. Checklist de ataque — resultados

| Prueba | ¿Qué pasó? | ¿Es un problema? |
| :--- | :--- | :--- |
| **Búsqueda sin resultados** | El sistema interceptó la lista en longitud 0 y renderizó el bloque condicional de `estado-empty`. | **No**, se comunica de forma clara al usuario. |
| **Carga (800ms)** | Se activó el estado booleano `isLoading`, congelando el renderizado principal y mostrando el indicador de espera. | **No**, previene la ansiedad del usuario. |
| **LocalStorage con JSON inválido** | Se separaron los flujos; las preferencias de UI leen texto plano seguro eliminando la posibilidad de desparramar excepciones de parseo. | **No**, controlado. |
| **Producto con imagen null** | El cortocircuito en el atributo `src` detectó el nulo y montó la imagen genérica de respaldo. | **No**, el diseño visual no se rompe. |
| **Submit con formulario vacío** | El botón permaneció en estado `disabled` bloqueando la petición nativamente. | **No**, evita peticiones basura al servidor. |
| **Submit con email sin @** | El estado `isEmailValid` devolvió falso, inyectando un mensaje de error rojo en la UI. | **No**, validado preventivamente en el cliente. |
| **Doble click en el botón** | Durante el flujo de carga, las interacciones se encuentran protegidas o los estados intermedios aíslan la interfaz. | **No**, mitigado. |

---

## 3. Mejoras implementadas

### Mejora 1: Renderizado Condicional Defensivo (Matriz de Estados)
- **¿Qué implementé?:** Una estructura jerárquica de cortocircuitos lógicos en React (`&&`) para segmentar los estados de `Loading`, `Error`, `Empty` e Interfaz de Datos.
- **¿Qué caso problemático cubre?:** Pantallas en blanco, datos congelados en la UI tras caídas de red e incertidumbre del usuario.
- **¿Qué ve el usuario ahora vs antes?:** Antes veía una pantalla vacía sin respuestas; ahora tiene loaders y la capacidad de reintentar solicitudes caídas con un solo clic.

### Mejora 2: Laboratorio de Exposición de Entorno y Límites del Cliente
- **¿Qué implementé?:** Una sección interactiva que demuestra las flaquezas de ocultar elementos mediante CSS (`display: none`) frente a la manipulación del árbol DOM, la sanitización automática de strings contra inyecciones XSS y el manejo correcto del almacén local.
- **¿Qué caso problemático cubre?:** Falsas sensaciones de seguridad en el Frontend (creer que ocultar un botón equivale a proteger una ruta).
- **¿Qué ve el usuario ahora vs antes?:** Un panel educativo interactivo que enseña a no confiar en los inputs del cliente ni en el almacenamiento local para secretos corporativos.

---

## 4. Uso de IA

### Prompt que usé:
```text
Para que tu código funcione perfectamente y respetes las reglas de React (donde los hooks de estado siempre deben ir en la parte superior), debes separar el fragmento en dos partes... [Insertar Prompt de conjugación de componentes de auditoría frontend].