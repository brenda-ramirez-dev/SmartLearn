# SmartLearn

Plataforma web de micro-aprendizaje diseñada para estudiantes universitarios. Permite centralizar materiales de estudio en mazos temáticos, adjuntar documentos PDF (hasta 10 MB) y reforzar la retención a largo plazo mediante flashcards gobernadas por el algoritmo de repetición espaciada **SuperMemo 2 (SM-2)**.

## Características principales

- **Autenticación y seguridad:** Registro e inicio de sesión con tokens JWT mediante Supabase Auth, protección de rutas privadas en el cliente y aislamiento de datos por usuario con políticas *Row Level Security (RLS)*.
- **Gestión de mazos:** Creación, consulta, edición y eliminación en cascada (`ON DELETE CASCADE`) de categorías temáticas.
- **Recursos académicos:** Carga, consulta y eliminación de archivos PDF asociados a cada mazo, con validación de formato y límite máximo de 10 MB.
- **Flashcards y Modo Estudio:** Creación y edición de tarjetas de pregunta y respuesta, revelación interactiva y cálculo automático de intervalos de repaso según la calificación de dificultad (`1 = Difícil`, `2 = Medio`, `3 = Fácil`).
- **Dashboard:** Conteo de tarjetas pendientes para hoy, acceso rápido a mazos y gráfica de actividad de los últimos 7 días.

## Stack tecnológico

- **Frontend:** React 19, Vite, React Router, Axios, Recharts, Lucide Icons y Tailwind CSS.
- **Backend:** Node.js, Express 5 y Multer.
- **Base de datos y servicios:** PostgreSQL, Supabase Auth y Supabase Storage.

## Estructura del proyecto

```text
SmartLearn/
├── database/    # Esquema SQL, restricciones CHECK, índices y políticas RLS
├── backend/     # API REST (controladores, rutas, middlewares y algoritmo SM-2)
└── Frontend/    # Aplicación SPA en React + Vite
```

## Cómo ejecutar el proyecto en local

### Requisitos previos
- Node.js (v18 o superior)
- npm y Git
- Proyecto configurado en Supabase con el esquema de `database/schema.sql`

### 1. Clonar el repositorio

```bash
git clone https://github.com/brenda-ramirez-dev/SmartLearn.git
cd SmartLearn
```

### 2. Configurar y levantar el Backend

Entra a la carpeta del servidor e instala las dependencias:

```bash
cd backend
npm install
```

Crea un archivo `.env` dentro de `backend/` con las credenciales de tu proyecto en Supabase:

```env
PORT=3000
SUPABASE_URL=tu_url_de_supabase
SUPABASE_KEY=tu_clave_anon_de_supabase
SUPABASE_SERVICE_ROLE_KEY=tu_clave_service_role_de_supabase
```

Inicia el servidor:

```bash
npm run dev
```

La API quedará disponible en `http://localhost:3000`.

### 3. Levantar el Frontend

En una segunda terminal, desde la raíz del proyecto:

```bash
cd Frontend
npm install
npm run dev
```

La aplicación abrirá en `http://localhost:5173`.

## Equipo de desarrollo

- **Brenda Saraí Ramírez Aguilar** — Desarrollo Full Stack y QA
- **Julia Vanessa Cortes Quezada** — Diseño UI/UX y Desarrollo Frontend

---
Proyecto desarrollado en el **Centro Universitario de Ciencias Exactas e Ingenierías (CUCEI)** — Universidad de Guadalajara.