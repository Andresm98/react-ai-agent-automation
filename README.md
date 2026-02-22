# Nexora AI - Plataforma Web React (Single Page Application)

![Nexora AI Hero Concept](public/images/hero_visual.png)

## 📌 Descripción del Proyecto
Esta es la versión oficial y escalable en **React JS** de la Landing Page de **Nexora AI**. La aplicación es una Single Page Application (SPA) orientada a la conversión y captación de leads B2B dentro del sector de Inteligencia Artificial ("Next-Generation AI Intelligence").

El diseño está construido bajo el paradigma **Dark Luxury Tech**, incorporando interactividad rica mediante **Tailwind CSS**, micro-interacciones, efectos 3D y componentes fluidos "Glassmorphism" que transmiten un aspecto premium y corporativo.

## ✨ Características UX/UI y Funcionalidades Principales

### 1. Sistema de Diseño (Design System)
* **Paleta de Colores:** Tema oscuro principal (`#000000` / `#09090B`) contrastado con el color primario **Azul Eléctrico (`#3B82F6`)**.
* **Tipografía:** Combinación de `Plus Jakarta Sans` para titulares (fuerza y peso moderno), `Inter` para legibilidad general y `JetBrains Mono` para la visualización de bloques de código y métricas.
* **Componentes UI (Atomic Design):** Botones con animaciones pulsantes (`animate-pulse-glow`), tarjetas con efecto cristal (`GlassCard`) y un Navbar adaptable y responsive.

### 2. Animaciones y Micro-interacciones
* **Scroll Reveals Asíncronos:** Los elementos de la página aparecen flotando desde abajo hacia su posición natural conforme el usuario hace scroll, gracias a un `IntersectionObserver` reescrito como React Hook (`useIntersectionObserver`).
* **Sistema de Partículas 3D:** Un fondo dinámico y sutil de partículas flotantes construido con el hook `useParticleSystem`.
* **Métricas Vivas:** Contadores automáticos que incrementan del valor `0` hasta el valor real (Ej: "System Uptime: 99.99%", "API Response: 45ms") controlados por `useAnimatedCounter`.
* **Hero Section Interactivo:** Visual core y esfera animada rotando en el eje (`animate-float`).
* **Flip Cards (Servicios):** Tarjetas de servicios iterables que muestran capacidades (Machine Learning, NLP, etc.) reaccionando al cursor/touch en móvil y desktop (`Services > Features.jsx`).

### 3. Integración Backend (n8n Webhook)
* **`Contact.jsx`**: Un formulario de contacto para captación de clientes.
* Maneja sus propios estados reactivos de envío y errores (`loading`, `status`).
* Se comunica asíncronamente vía servicio limpio en `src/services/api.js` hacia un **Webhook de Automatización n8n** para volcar directamente el payload transaccional (`nombre`, `email`, `teléfono`, `mensaje`, `acepta_privacidad`) en formato JSON.

## 🏗️ Arquitectura de Código (React Vite + Tailwind CSS)

El proyecto promueve los principios **SOLID**, modularizando lógicas complejas de la UI para mantener el escalado del negocio ágil.

### Estructura
```text
NexoraAI-React/
├── public/                 # Recursos estáticos
│   └── images/             # Imágenes core renderizadas
├── src/
│   ├── components/
│   │   ├── home/           # Secciones lógicas orientadas a la vista principal
│   │   │   ├── CallToAction.jsx
│   │   │   ├── Contact.jsx
│   │   │   ├── Features.jsx
│   │   │   ├── Hero.jsx
│   │   │   ├── Integration.jsx
│   │   │   └── SocialProof.jsx
│   │   ├── layout/         # Componentes transversales
│   │   │   ├── Footer.jsx
│   │   │   └── Navbar.jsx
│   │   └── ui/             # Diseño base y Core UI abstractions
│   │       ├── Button.jsx
│   │       └── GlassCard.jsx
│   ├── hooks/              # Comportamiento Reactivo puro
│   │   ├── useAnimatedCounter.js
│   │   ├── useIntersectionObserver.js
│   │   └── useParticleSystem.js
│   ├── services/           # Lógica y llamadas a API HTTP
│   │   └── api.js
│   ├── App.jsx             # Layout centralizador
│   ├── main.jsx            # Entry point y Router provider
│   └── index.css           # Custom utilities y globals extendidos para Tailwind
├── tailwind.config.js      # Theming completo y animaciones compiladas
└── vite.config.js          # Compilador rápido
```

## 🚀 Despliegue Lógicol y Scripts (Cómo correr)

Asegúrate de tener un entorno `Node.js` reciente válido.

**1. Instalar dependencias**
```bash
npm install
```

**2. Levantar el entorno local**
```bash
npm run dev
```

**3. Compilar para Producción**
```bash
npm run build
```
*(El empaquetado final quedará minificado y optimizado con sus assets estáticos listos en el folder `/dist`)*.

---
*Desarrollado bajo una arquitectura Premium Frontend.*
