# 🚀 Automatización de Formulario: Webhook a Google Sheets (n8n)

Este repositorio contiene un flujo de trabajo (workflow) para **n8n** diseñado para capturar datos enviados a través de un Webhook (desde aplicaciones en React, Vue, formularios HTML o herramientas No-Code) y registrarlos automáticamente en una hoja de cálculo de **Google Sheets**.

![Nexora AI Hero Concept](n8n.png)

## 📋 Requisitos Previos

* **n8n** (Instancia propia o Cloud).
* Una cuenta de **Google Cloud** con la API de Google Sheets habilitada.
* Una hoja de cálculo de Google con las siguientes columnas en la primera fila:
    | Nombre | Telefono | Email | Mensaje | Privacidad |
    | :--- | :--- | :--- | :--- | :--- |

## 🛠️ Instalación y Configuración

1.  **Importar el Workflow:**
    * Copia el contenido del archivo `workflow.json` de este repositorio.
    * En tu interfaz de n8n, ve a **Workflows** > **Import from JSON** y pega el código.

2.  **Configurar el Webhook:**
    * Abre el nodo **Webhook**.
    * Copia la **Production URL** para usarla en tu aplicación frontend.
    * El nodo está configurado para recibir peticiones `POST`.

3.  **Configurar Google Sheets:**
    * Abre el nodo **Append row in sheet**.
    * En **Credential for Google Sheets**, selecciona tu cuenta conectada por OAuth2.
    * En **Document**, selecciona tu archivo de Google Sheets desde la lista.
    * En **Sheet**, elige la hoja específica (ej. `Hoja 1`).

4.  **Activar el Workflow:**
    * Haz una prueba con el botón **Test Step** enviando datos reales.
    * Una vez verificado, cambia el interruptor a **Active** en la parte superior derecha.

## 🖥️ Ejemplo de Implementación (Frontend)

Puedes enviar los datos desde tu sitio web usando el siguiente fragmento de código en JavaScript:

```javascript
const sendData = async (formData) => {
  const response = await fetch('TU_WEBHOOK_URL_AQUI', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      nombre_completo: "Santiago Moreta",
      telefono: "+593967316479",
      email: "correo@ejemplo.com",
      mensaje: "Hola, me interesa el servicio.",
      acepta_privacidad: true
    }),
  });

  if (response.ok) {
    console.log('Datos enviados correctamente');
  }
};