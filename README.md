# DANZA! — Directorio Digital de Danza

**DANZA!** es un directorio digital dedicado al mundo de la danza. Su objetivo es ofrecer un espacio donde los usuarios puedan descubrir diferentes estilos de baile, conocer sus características y explorar actividades relacionadas.

El proyecto fue desarrollado como parte de una práctica de desarrollo Full Stack, utilizando Next.js y Supabase.

🌐 **Sitio web:** https://danza-directory.vercel.app/  
💻 **Repositorio:** https://github.com/kvpleitez/danza-directory

## Tecnologías utilizadas

- **Next.js 16+:** Framework de React con App Router.
- **React:** Construcción de interfaces de usuario.
- **JavaScript:** Lenguaje principal del proyecto.
- **Tailwind CSS:** Diseño y estilos responsive.
- **Supabase:** Base de datos PostgreSQL y backend serverless.
- **Lucide React:** Iconografía.
- **Vercel:** Despliegue y alojamiento de la aplicación.
- **Git y GitHub:** Control de versiones y almacenamiento del código fuente.

## Funcionalidades principales

- Página de inicio con presentación del directorio.
- Catálogo de estilos de danza.
- Visualización de información individual de cada estilo.
- Directorio de actividades relacionadas con la danza.
- Páginas de detalle para cada actividad.
- Consulta de información almacenada en Supabase.
- Fotografías asociadas a los diferentes estilos de danza.
- Navegación responsive para dispositivos móviles, tablets y computadoras.
- Manejo de estados de carga y errores en las secciones correspondientes.
- Página 404 para rutas inexistentes.

## Estructura del proyecto

```text
danza-directory/
│
├── app/
│   ├── actividades/
│   │   ├── [id]/
│   │   │   └── page.js
│   │   ├── loading.js
│   │   └── page.js
│   │
│   ├── estilos/
│   │   ├── [slug]/
│   │   │   └── page.js
│   │   ├── error.js
│   │   ├── loading.js
│   │   └── page.js
│   │
│   ├── globals.css
│   ├── layout.js
│   └── page.js
│
├── components/
│   └── Navbar.jsx
│
├── lib/
│   └── supabase/
│       ├── queries.js
│       └── server.js
│
├── public/
│   └── images/
│       └── styles/
│
├── .env.local
├── .gitignore
├── package.json
└── README.md
```

## Base de datos — Supabase

El proyecto utiliza una base de datos PostgreSQL administrada mediante Supabase.

Se implementaron dos tablas principales:

### 1. dance_styles

Almacena la información de los estilos de danza.

| Campo | Descripción |
|---|---|
| id | Identificador único (UUID) |
| name | Nombre del estilo |
| slug | Identificador para la ruta dinámica |
| description | Descripción del estilo |
| origin | Lugar de origen |
| image_url | Ruta de la imagen |
| category | Categoría del estilo |
| created_at | Fecha de creación |

### 2. dance_activities

Almacena las actividades relacionadas con los estilos de danza.

| Campo | Descripción |
|---|---|
| id | Identificador único (UUID) |
| style_id | Referencia al estilo de danza |
| title | Nombre de la actividad |
| description | Descripción de la actividad |
| activity_type | Tipo de actividad |
| location | Ubicación |
| date | Fecha de realización |
| image_url | Ruta de la imagen |
| created_at | Fecha de creación |

### Relación entre tablas

La tabla `dance_activities` contiene una clave foránea `style_id` que referencia el campo `id` de `dance_styles`.

La relación permite asociar cada actividad con su estilo de danza correspondiente.

### Seguridad

- Row Level Security (RLS) habilitado en ambas tablas.
- Políticas de lectura pública para los roles `anon` y `authenticated`.
- Permisos de consulta `SELECT` configurados para los roles correspondientes.
- Las consultas se realizan desde componentes del servidor.

## Instalación y ejecución local

### Requisitos previos

- Node.js instalado.
- npm.
- Una cuenta de Supabase.

### 1. Clonar el repositorio

```bash
git clone https://github.com/kvpleitez/danza-directory.git
```

### 2. Ingresar al proyecto

```bash
cd danza-directory
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar las variables de entorno

Crear un archivo `.env.local` en la raíz del proyecto y agregar:

```env
NEXT_PUBLIC_SUPABASE_URL=tu_url_de_supabase
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=tu_clave_publishable
```

Los valores deben obtenerse desde la configuración del proyecto en Supabase.

**Importante:** No compartir ni subir el archivo `.env.local` al repositorio. Las credenciales deben mantenerse protegidas.

### 5. Ejecutar el proyecto

```bash
npm run dev
```

Abrir en el navegador:

http://localhost:3000

## Rutas principales

| Ruta | Funcionalidad |
|---|---|
| `/` | Página de inicio |
| `/estilos` | Catálogo de estilos de danza |
| `/estilos/[slug]` | Detalle de un estilo |
| `/actividades` | Catálogo de actividades |
| `/actividades/[id]` | Detalle de una actividad |

Las rutas dinámicas permiten consultar información específica almacenada en Supabase.

## Despliegue

La aplicación se encuentra desplegada en **Vercel** y conectada al repositorio de GitHub.

Para configurar un nuevo despliegue:

1. Importar el repositorio desde Vercel.
2. Configurar las variables de entorno de Supabase.
3. Seleccionar Next.js como framework.
4. Ejecutar el despliegue.

**URL de producción:** https://danza-directory.vercel.app/

## Autora

Proyecto desarrollado por **Karla Pleitez** como parte de una práctica académica del curso de Desarrollo Full Stack Jr.

---

**DANZA! — Descubre el ritmo, explora el movimiento y vive la danza.** 💃