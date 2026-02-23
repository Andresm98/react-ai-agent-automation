# Nexora AI - react-ai-agent-automation

![Nexora AI Hero Concept](public/images/hero_visual.png)

## 📌 Visión del Proyecto
**Nexora AI** es una plataforma de vanguardia desarrollada bajo el repositorio `Andresm98/react-ai-agent-automation`. Representa un ecosistema híbrido que fusiona un **Frontend High-End (React)** con la potencia de la **Orquestación de Procesos (n8n)** y **Modelos de Lenguaje de Gran Escala (Google Gemini)**.

A diferencia de una landing page convencional, esta aplicación implementa un **Agente de IA Autónomo** capaz de realizar captación de leads, persistencia de datos en tiempo real y soporte conversacional inteligente con reconocimiento de contexto y personalización dinámica.



## 🧠 Arquitectura de Inteligencia (Agentic Workflow)
El sistema opera bajo una arquitectura agéntica de tres capas diseñada para la escalabilidad:

1.  **Capa de Interacción (React SPA):** Interfaz premium *Dark Luxury* que gestiona la sesión del usuario, captura intenciones y mantiene una comunicación asíncrona mediante Hooks personalizados.
2.  **Capa de Orquestación (n8n Middleware):** El "sistema nervioso" central que recibe el payload, gestiona la lógica de negocio, actualiza la base de datos en **Google Sheets** y rutea la consulta hacia el modelo de lenguaje.
3.  **Capa de Inferencia (Gemini AI):** Procesamiento de lenguaje natural que genera respuestas dinámicas con formato Markdown, adaptándose a la identidad del usuario capturada en el flujo.

## ✨ Características Enterprise

### 🤖 Chatbot AI con Reconocimiento de Contexto
* **Identidad Dinámica:** El agente identifica al usuario por su nombre tras la captura inicial (ej: "¡Hola Santiago!"), personalizando toda la experiencia de soporte.
* **Renderizado Markdown:** Soporte completo para negritas, listas y estructuras de datos en las respuestas de la IA mediante `react-markdown`.
* **UI Premium:** Interfaz de chat flotante con efectos de *Glassmorphism*, fondos con desenfoque (`backdrop-blur`) y animaciones fluidas.

### ⚡ Automatización de Leads y Datos
* **Persistencia Sincronizada:** Registro automático de prospectos en una hoja de cálculo a través de la API de Google Sheets.
* **Webhook Handshaking:** Protocolo de respuesta síncrona mediante el nodo `Respond to Webhook` de n8n, eliminando latencias en la UI.



## 🏗️ Estructura del Ecosistema

```text
react-ai-agent-automation/
├── automation/             # Workflow de n8n (JSON anonimizado para importación)
├── public/                 # Assets estáticos y recursos visuales
├── src/
│   ├── components/
│   │   ├── ai/             # Core del Agente de IA (ChatBot, MessageBubble)
│   │   ├── home/           # Secciones lógicas de la SPA
│   │   └── ui/             # Abstracciones de diseño (GlassCard, Buttons)
│   ├── hooks/              # Hooks reactivos (useChatLogic, useIntersection)
│   ├── services/           # Lógica de comunicación con el Webhook (api.js)
│   └── App.jsx             # Punto de entrada y gestión de layout
├── .env.example            # Plantilla de variables de entorno (Seguridad)
└── tailwind.config.js      # Configuración del Design System Dark Luxury
```

## 🛠️ Stack Tecnológico

| Tecnología | Rol en el Ecosistema |
| :--- | :--- |
| **React 18 + Vite** | Framework de Frontend de alto rendimiento. |
| **n8n** | Orquestador de flujos y motor de automatización. |
| **Google Gemini Pro** | LLM para generación de respuestas inteligentes. |
| **Tailwind CSS** | Estilizado Dark Luxury y Glassmorphism. |
| **Framer Motion** | Animaciones de interfaz y micro-interacciones. |
| **Google Sheets API** | Base de datos persistente para gestión de leads. |

## 🚀 Instalación y Configuración

### 1. Preparación del Backend (n8n)
* Importa el archivo JSON ubicado en la carpeta `/automation` a tu instancia de n8n.
* Configura tus credenciales para los nodos de **Google Sheets** y **Google Gemini**.
* Asegúrate de que el nodo Webhook esté en modo **"Production"** o usa la URL de **"Test"** para pruebas iniciales.

### 2. Configuración del Frontend (React)
1.  **Clonar el repositorio:**
    ```bash
    git clone [https://github.com/Andresm98/react-ai-agent-automation.git](https://github.com/Andresm98/react-ai-agent-automation.git)
    cd react-ai-agent-automation
    ```
2.  **Instalar dependencias:**
    ```bash
    npm install
    ```
3.  **Configurar variables de entorno:**
    Renombra el archivo `.env.example` a `.env` y pega tu URL de Webhook:
    ```env
    VITE_N8N_WEBHOOK_URL=[https://tu-instancia.n8n.cloud/webhook/tu-path-id](https://tu-instancia.n8n.cloud/webhook/tu-path-id)
    ```
4.  **Iniciar la aplicación:**
    ```bash
    npm run dev
    ```

# 🐳 Docker Strategy: Multi-Stage Build & Orchestration

Este documento describe la arquitectura de contenedores implementada para **NexoraAI-React**, enfocada en la escalabilidad, seguridad y optimización de recursos en entornos de producción.

---

## 🏗️ Arquitectura de Construcción (Multi-Stage)

Para optimizar el peso de la imagen final y proteger el código fuente, se ha implementado un proceso de construcción en dos etapas dentro del `Dockerfile`:

### 1. Etapa de Build (Entorno de Compilación)
* **Base:** `node:18-alpine`
* **Función:** Instalación de dependencias y compilación del código fuente.
* **Inyección de Variables:** Se utilizan `ARG` y `ENV` para inyectar `VITE_N8N_WEBHOOK_URL` en tiempo de compilación. Esto es mandatorio ya que Vite "quema" las variables de entorno en el bundle estático de la SPA.

### 2. Etapa de Producción (Servidor Web)
* **Base:** `nginx:stable-alpine`
* **Función:** Servir los archivos estáticos generados (`/dist`).
* **Optimización:** Se eliminan todas las dependencias de Node.js, herramientas de build y código fuente, resultando en una imagen final ~80% más ligera y segura.

---

## 🚦 Configuración de Nginx (SPA-Ready)

Se incluye un archivo `nginx.conf` personalizado para gestionar el comportamiento de una Single Page Application (SPA):

* **Fallback Routing:** Implementación de `try_files $uri $uri/ /index.html;`. Esto garantiza que las rutas gestionadas por `react-router` sean accesibles directamente desde la barra de direcciones o mediante actualizaciones (F5), evitando errores 404 del servidor.

---

## 🛠️ Orquestación con Docker Compose

El archivo `docker-compose.yml` actúa como el orquestador del ecosistema, facilitando la portabilidad entre entornos (Local, AWS, GCP):

* **Build Context & Args:** Sincroniza las variables del archivo `.env` del host con el proceso de construcción del contenedor.
* **Network Isolation:** Crea una red tipo bridge (`nexora_network`) para aislar el tráfico del frontend y permitir futuras integraciones con contenedores de backend (n8n self-hosted o bases de datos) mediante resolución de nombres interna.
* **Política de Reinicio:** `restart: always` garantiza la recuperación automática del servicio ante fallos del sistema o reinicios de la instancia.

---

## 🚀 Guía de Operaciones Rápidas

| Acción | Comando |
| :--- | :--- |
| **Desplegar / Actualizar** | `docker-compose up --build -d` |
| **Detener Servicio** | `docker-compose down` |
| **Logs en Tiempo Real** | `docker logs -f nexora_frontend` |
| **Limpiar Imágenes Huérfanas** | `docker image prune -f` |

---

> **Nota de Seguridad:** El archivo `.env` está excluido del control de versiones mediante `.gitignore`. Para despliegues en nuevas instancias, es necesario crear el archivo basándose en `.env.example`.


## 🔐 Seguridad y Privacidad
Este proyecto utiliza variables de entorno para proteger los endpoints de n8n. El archivo `.env` está incluido en el `.gitignore` para evitar la exposición pública de infraestructuras de backend.

---
*Desarrollado bajo una arquitectura de Agentes Autónomos por **Andresm98 - Nexora AI Architect**.*