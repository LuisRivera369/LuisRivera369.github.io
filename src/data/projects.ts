import type { Project, ProjectCardData } from "@/types/content";

export const projects: readonly Project[] = [
  {
    slug: "andes-shop",
    title: {
      en: "Andes Shop: E-commerce",
      es: "Andes Shop: E-commerce",
    },
    summary: {
      en: "E-commerce platform with Mercado Pago checkout, inventory control and an admin dashboard.",
      es: "Plataforma de e-commerce con checkout de Mercado Pago, control de inventario y panel de administración.",
    },
    description: {
      en: "A full e-commerce flow — catalog, cart, checkout and post-purchase confirmation — built on Next.js with a Supabase backend. The admin area covers product and customer management plus real-time inventory control, while the storefront stays fast through server rendering and prefetched queries.",
      es: "Un flujo de e-commerce completo — catálogo, carrito, checkout y confirmación de compra — construido sobre Next.js con backend en Supabase. El área de administración cubre la gestión de productos y clientes además del control de inventario en tiempo real, mientras que la tienda se mantiene rápida gracias al renderizado en servidor y a las consultas precargadas.",
    },
    highlights: {
      en: [
        "Checkout integration with Mercado Pago and an order confirmation flow",
        "Admin dashboard for products, customers and live inventory levels",
        "Typed data layer with TanStack Query and Zustand for cart state",
        "Responsive storefront built with Tailwind CSS and Shark UI components",
      ],
      es: [
        "Integración de checkout con Mercado Pago y flujo de confirmación de pedidos",
        "Panel de administración para productos, clientes y niveles de inventario en vivo",
        "Capa de datos tipada con TanStack Query y Zustand para el estado del carrito",
        "Tienda responsive construida con Tailwind CSS y componentes de Shark UI",
      ],
    },
    role: {
      en: "Full Stack Developer",
      es: "Desarrollador Full Stack",
    },
    year: 2025,
    image: "/imagenes/projects/andes-shop/andes-shop-home.webp",
    images: [
      "/imagenes/projects/andes-shop/andes-shop-home.webp",
      "/imagenes/projects/andes-shop/andes-shop-detalle-producto.webp",
      "/imagenes/projects/andes-shop/andes-shop-finalizar-compra.webp",
      "/imagenes/projects/andes-shop/andes-shop-pasarella-tarjetas.webp",
      "/imagenes/projects/andes-shop/andes-shop-pasarella-success.webp",
      "/imagenes/projects/andes-shop/andes-shop-pedido-confirmado.webp",
      "/imagenes/projects/andes-shop/andes-shop-ordenes-usuario.webp",
      "/imagenes/projects/andes-shop/andes-shop-detalle-pedido.webp",
      "/imagenes/projects/andes-shop/andes-shop-home-footer.webp",
    ],
    tags: [
      "Next.js",
      "Supabase",
      "Shark UI",
      "Zustand",
      "Tanstack",
      "Mercado Pago",
      "Checkout Pro MP",
      "Tailwind",
    ],
    category: "programming",
    liveUrl: "https://andes-shop.vercel.app/",
  },
  {
    slug: "taskuy",
    title: {
      en: "Taskuy: Task Manager",
      es: "Taskuy: Administrador de tareas",
    },
    summary: {
      en: "Real-time collaborative Kanban board powered by Supabase Realtime.",
      es: "Tablero Kanban colaborativo en tiempo real potenciado por Supabase Realtime.",
    },
    description: {
      en: "A collaborative task manager built on a dynamic Kanban board and backed by Supabase. Teams that are working at the same time see card changes instantly thanks to the realtime channel, and every user can tune the workspace with custom backgrounds, dark/light themes and a fully translated interface.",
      es: "Un administrador de tareas colaborativo construido sobre un tablero Kanban dinámico y respaldado por Supabase. Los equipos que trabajan al mismo tiempo ven los cambios de las tarjetas al instante gracias al canal en tiempo real, y cada usuario puede adaptar su espacio de trabajo con fondos personalizados, tema claro/oscuro y una interfaz completamente traducida.",
    },
    highlights: {
      en: [
        "Drag-and-drop Kanban board with columns, labels and due dates",
        "Instant synchronization across team members via Supabase Realtime",
        "Authentication and row-level security scoped per workspace",
        "Multilanguage support with a customizable workspace background",
      ],
      es: [
        "Tablero Kanban con arrastrar y soltar, columnas, etiquetas y fechas límite",
        "Sincronización instantánea entre miembros del equipo vía Supabase Realtime",
        "Autenticación y seguridad a nivel de fila por espacio de trabajo",
        "Soporte multilenguaje con fondo de espacio de trabajo personalizable",
      ],
    },
    role: {
      en: "Full Stack Developer",
      es: "Desarrollador Full Stack",
    },
    year: 2025,
    image: "/imagenes/projects/taskuy/taskuy-tablero-tasks.webp",
    images: [
      "/imagenes/projects/taskuy/taskuy-tablero-tasks.webp",
      "/imagenes/projects/taskuy/taskuy-tablero-custom.webp",
      "/imagenes/projects/taskuy/taskuy-tablero-labels.webp",
      "/imagenes/projects/taskuy/taskuy-tablero-members.webp",
      "/imagenes/projects/taskuy/taskuy-tablero-menu.webp",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Tailwind",
      "Supabase",
      "i18n",
      "Shadcn",
      "Realtime",
    ],
    category: "programming",
    liveUrl: "http://taskuy-task-manager.vercel.app/",
  },
  {
    slug: "pizza-hot",
    title: {
      en: "Pizza Hot: Build Your Pizza",
      es: "Pizza Hot: Arma tu pizza",
    },
    summary: {
      en: "Mobile-first pizzeria landing page with a visual pizza builder. Static demo with no backend integration.",
      es: "Landing page mobile-first para una pizzería, con un configurador visual de pizzas. Demo estática sin integración de backend.",
    },
    description: {
      en: "A responsive landing page for Pizza Hot, an Arequipa-based pizzeria, featuring a visual pizza configurator. Visitors can choose a size, add up to four ingredients, and review the pizza summary and total. This is a static visual demo; it is not connected to Supabase or an ordering backend.",
      es: "Landing page responsive para Pizza Hot, una pizzería arequipeña, con un configurador visual de pizzas. Se puede elegir el tamaño, agregar hasta cuatro ingredientes y revisar el resumen y el total. Es una demo visual estática: aún no está conectada a Supabase ni a un backend de pedidos.",
    },
    highlights: {
      en: [
        "Mobile-first responsive layout for the pizzeria landing page and pizza builder",
        "Pizza customization UI with size selection and up to four ingredients",
        "Order summary and price display, presented as a static visual demo",
        "Built with Next.js 16, TypeScript and Tailwind CSS",
      ],
      es: [
        "Diseño responsive mobile-first para la landing page y el configurador de pizzas",
        "Interfaz de personalización con selección de tamaño y hasta cuatro ingredientes",
        "Resumen del pedido y visualización del precio en una demo visual estática",
        "Construido con Next.js 16, TypeScript y Tailwind CSS",
      ],
    },
    role: {
      en: "Frontend Developer",
      es: "Desarrollador Frontend",
    },
    year: 2026,
    image: "/imagenes/projects/pizza-hot/pizza-hot-home.webp",
    images: [
      "/imagenes/projects/pizza-hot/pizza-hot-armar-pizza.webp",
      "/imagenes/projects/pizza-hot/pizza-hot-home.webp",
    ],
    tags: ["Next.js 16", "TypeScript", "Tailwind CSS"],
    category: "programming",
    liveUrl: "https://pizza-hot-web.vercel.app/",
  },
  {
    slug: "backend-api-stock-manager",
    title: {
      en: "Stock Manager API",
      es: "Stock Manager API",
    },
    summary: {
      en: "REST inventory API with per-user movement auditing, built on Express 5, TypeScript and PostgreSQL.",
      es: "API REST de inventario con auditoría de movimientos por usuario, construida con Express 5, TypeScript y PostgreSQL.",
    },
    description: {
      en: "A modular inventory and audit API with strict TypeScript and a layered architecture: route → middleware → controller → service → repository → Prisma. Stock changes are transactional, so a movement updates the product stock and records its audit entry in one operation. Security is on by default: the JWT lives in an HttpOnly cookie, passwords use bcrypt, every route validates input with Zod, and the EMPLOYEE/ADMIN roles come from the token.",
      es: "API modular de inventario y auditoría con TypeScript estricto y arquitectura en capas: route → middleware → controller → service → repository → Prisma. Los cambios de stock son transaccionales: un movimiento actualiza el stock del producto y registra su auditoría en una sola operación. La seguridad viene por defecto: el JWT vive en una cookie HttpOnly, las contraseñas usan bcrypt, cada ruta valida la entrada con Zod y los roles EMPLOYEE/ADMIN salen del token.",
    },
    highlights: {
      en: [
        "Transactional stock movements: one operation updates the product and writes the audit entry",
        "JWT in an HttpOnly cookie with RBAC roles (EMPLOYEE/ADMIN) validated from the token",
        "Zod validation on every route, rate limiting, Helmet headers and soft delete for products",
        "49 unit and integration tests with Jest and Supertest, plus OpenAPI docs served at /api-docs",
      ],
      es: [
        "Movimientos de stock transaccionales: una sola operación actualiza el producto y escribe la auditoría",
        "JWT en cookie HttpOnly con roles RBAC (EMPLOYEE/ADMIN) validados desde el token",
        "Validación con Zod en todas las rutas, rate limiting, cabeceras de Helmet y soft delete de productos",
        "49 pruebas unitarias y de integración con Jest y Supertest, más documentación OpenAPI en /api-docs",
      ],
    },
    role: {
      en: "Backend Developer",
      es: "Desarrollador Backend",
    },
    year: 2026,
    image: "/imagenes/projects/backend-api-stock-manager/backend-api-almacen.webp",
    tags: [
      "Node.js",
      "Express 5",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "JWT",
      "Jest",
      "Swagger",
      "Docker",
    ],
    category: "programming",
    githubUrl: "https://github.com/LuisRivera369/stock-manager-api",
  },
  {
    slug: "pokedex-app",
    title: {
      en: "Pokedex App",
      es: "Pokedex App",
    },
    summary: {
      en: "React 19 Pokédex for exploring Pokémon data from PokéAPI.",
      es: "Pokédex en React 19 para explorar datos de Pokémon desde PokéAPI.",
    },
    description: {
      en: "A React 19 Pokédex for searching and exploring Pokémon. It retrieves details such as evolutions, moves, abilities and base stats from PokéAPI, while TanStack handles API data and caching and Zustand manages client-side state. The responsive interface is styled with Tailwind CSS.",
      es: "Una Pokédex desarrollada con React 19 para buscar y explorar Pokémon. Obtiene de PokéAPI datos como evoluciones, ataques, habilidades y estadísticas base; TanStack gestiona las consultas y la caché, y Zustand maneja el estado en el cliente. La interfaz responsive está construida con Tailwind CSS.",
    },
    highlights: {
      en: [
        "Search and browse Pokémon with a responsive React 19 interface",
        "Detail views for evolution chains, moves, abilities and base stats from PokéAPI",
        "TanStack for API data and caching, with Zustand for client-side state",
      ],
      es: [
        "Búsqueda y navegación de Pokémon con una interfaz responsive en React 19",
        "Vistas de detalle con evoluciones, ataques, habilidades y estadísticas base desde PokéAPI",
        "TanStack para consultas y caché, y Zustand para el estado en el cliente",
      ],
    },
    role: {
      en: "Frontend Developer",
      es: "Desarrollador Frontend",
    },
    year: 2024,
    image: "/imagenes/projects/pokedex-app/pokedex-app.webp",
    tags: ["React", "TanStack", "Zustand", "Tailwind CSS", "PokéAPI"],
    category: "programming",
    liveUrl: "https://pokedex-app-ultimate.vercel.app/",
  },
  {
    slug: "geo-tiff-app",
    title: {
      en: "Climate analysis app using GeoTIFF",
      es: "App de análisis climático con GeoTIFF",
    },
    summary: {
      en: "Climate data explorer that renders GeoTIFF rasters on an interactive Leaflet map.",
      es: "Explorador de datos climáticos que renderiza rásters GeoTIFF sobre un mapa interactivo de Leaflet.",
    },
    description: {
      en: "A client-server application for exploring climate rasters. A Flask API reads GeoTIFF files with Rasterio, exposes the bands through REST endpoints, and the frontend draws the results on a Leaflet map with layer toggles and per-point value inspection.",
      es: "Una aplicación cliente-servidor para explorar rásters climáticos. Una API en Flask lee archivos GeoTIFF con Rasterio, expone las bandas mediante endpoints REST, y el frontend dibuja los resultados en un mapa de Leaflet con capas conmutables e inspección de valores por punto.",
    },
    highlights: {
      en: [
        "Flask REST API that parses GeoTIFF bands with Rasterio",
        "Interactive Leaflet map with layer switching and point inspection",
        "Client-server architecture separating raster processing from the UI",
      ],
      es: [
        "API REST en Flask que procesa bandas GeoTIFF con Rasterio",
        "Mapa interactivo de Leaflet con cambio de capas e inspección por punto",
        "Arquitectura cliente-servidor que separa el procesamiento ráster de la interfaz",
      ],
    },
    role: {
      en: "Full Stack Developer",
      es: "Desarrollador Full Stack",
    },
    year: 2024,
    image: "/imagenes/projects/geo-tiff-app/geo-tiff-app.webp",
    tags: ["Python", "GeoTIFF", "Rasterio", "Flask", "API REST", "JSON"],
    category: "programming",
    githubUrl: "https://github.com/LuisRivera369/geo-tiff-app",
    liveUrl: "https://luisrivera369.github.io/geo-tiff-app/",
  },
  {
    slug: "footloose-dashboard",
    title: {
      en: "Footloose: Sales Dashboard",
      es: "Footloose: Dashboard de Ventas",
    },
    summary: {
      en: "End-to-end sales analytics project: a Databricks medallion pipeline feeding a star-schema Power BI dashboard.",
      es: "Proyecto end-to-end de analítica de ventas: pipeline medallion en Databricks que alimenta un dashboard en Power BI con modelo estrella.",
    },
    description: {
      en: "A retail sales case study covering the full analytics stack. Raw CSVs and JSON transactions are ingested into Databricks with Spark Structured Streaming and Auto Loader, then refined through a bronze → silver → gold architecture using PySpark and Delta Lake, with idempotent MERGE upserts on each layer. The gold fact table feeds a Power BI model in import mode built as a star schema with a dedicated DAX calendar, explicit measures and a custom dark theme across desktop and mobile views.",
      es: "Caso de estudio de ventas retail que recorre todo el stack analítico. Los CSV y las transacciones JSON crudas se ingieren en Databricks con Spark Structured Streaming y Auto Loader, y se refinan mediante una arquitectura bronze → silver → gold con PySpark y Delta Lake, usando upserts idempotentes con MERGE en cada capa. La tabla de hechos gold alimenta un modelo de Power BI en modo importación con esquema estrella, tabla de fechas calculada en DAX, medidas explícitas y tema oscuro personalizado para las vistas de escritorio y móvil.",
    },
    highlights: {
      en: [
        "Medallion pipeline in Databricks (bronze, silver, gold) with Spark Structured Streaming and Auto Loader checkpoints",
        "Idempotent Delta Lake writes: MERGE by business key with foreachBatch so retries never duplicate rows",
        "Power BI star schema in import mode with M:1 relationships and a dedicated DAX calendar table",
        "Two-page dashboard (desktop and mobile) with KPI cards, bubble map, cross-filtering and a clear-filters action",
      ],
      es: [
        "Pipeline medallion en Databricks (bronze, silver, gold) con Spark Structured Streaming y checkpoints de Auto Loader",
        "Escrituras idempotentes en Delta Lake: MERGE por clave de negocio con foreachBatch para que los reintentos no dupliquen filas",
        "Esquema estrella en Power BI en modo importación con relaciones M:1 y tabla de fechas dedicada en DAX",
        "Dashboard de dos páginas (escritorio y móvil) con tarjetas KPI, mapa de burbujas, filtrado cruzado y botón para limpiar filtros",
      ],
    },
    role: {
      en: "Data Analyst & BI Developer",
      es: "Analista de Datos y Desarrollador BI",
    },
    year: 2025,
    image: "/imagenes/projects/footloose-dashboard/footloose.webp",
    tags: [
      "Power BI",
      "Databricks",
      "PySpark",
      "Delta Lake",
      "DAX",
      "Spark Streaming",
      "ELT",
    ],
    category: "data",
    githubUrl: "https://github.com/LuisRivera369/footloose-sales-dashboard",
    liveUrl:
      "https://app.powerbi.com/view?r=eyJrIjoiYjliZjc4ODYtNWQ4Ni00OTFiLTk2MTQtZTE4MGRhYTZiNTUzIiwidCI6ImM0YTY2YzM0LTJiYjctNDUxZi04YmUxLWIyYzI2YTQzMDE1OCIsImMiOjR9",
  },
  {
    slug: "portfolio-website",
    title: {
      en: "Portfolio Website",
      es: "Sitio Web Personal",
    },
    summary: {
      en: "Personal portfolio built with Next.js 16, static rendering per locale and daisyUI v5.",
      es: "Portafolio personal construido con Next.js 16, renderizado estático por idioma y daisyUI v5.",
    },
    description: {
      en: "This site. A single-page portfolio with projects, certificates and skills, plus a detail page per project. Every locale is prerendered at build time, metadata and hreflang are generated per language, and the theme is applied by a blocking script so there is no flash of the wrong colours.",
      es: "Este sitio. Un portafolio de una sola página con proyectos, certificados y habilidades, más una página de detalle por proyecto. Cada idioma se prerenderiza en el build, los metadatos y el hreflang se generan por idioma, y el tema se aplica con un script bloqueante para evitar el destello de colores incorrectos.",
    },
    highlights: {
      en: [
        "Static generation per locale with next-intl and path-based routing",
        "Project detail pages generated from the data layer at build time",
        "Accessible dark/light theme with no flash of the wrong theme",
        "SEO essentials: sitemap, robots, hreflang and JSON-LD",
      ],
      es: [
        "Generación estática por idioma con next-intl y rutas por prefijo",
        "Páginas de detalle de proyecto generadas desde la capa de datos en el build",
        "Tema claro/oscuro accesible sin destello de tema incorrecto",
        "Lo esencial de SEO: sitemap, robots, hreflang y JSON-LD",
      ],
    },
    role: {
      en: "Frontend Developer",
      es: "Desarrollador Frontend",
    },
    year: 2026,
    image: "/imagenes/projects/portfolio-website/portafolio.webp",
    tags: ["Next.js", "TypeScript", "DaisyUI", "i18n"],
    category: "programming",
    githubUrl: "https://github.com/LuisRivera369/portfolio",
    liveUrl: "https://luisrivera.dev",
  }
];

export function getProjects(): readonly Project[] {
  return projects;
}

/** Card-only projection: omits detail-page copy from the client payload. */
export function getProjectCards(): readonly ProjectCardData[] {
  return projects.map(
    ({ slug, title, summary, image, images, tags, category, githubUrl, liveUrl }) => ({
      slug,
      title,
      summary,
      image,
      images,
      tags,
      category,
      githubUrl,
      liveUrl,
    }),
  );
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((project) => project.slug);
}

/** Other projects in the same category, excluding the current one. */
export function getRelatedProjects(
  slug: string,
  limit = 3,
): readonly Project[] {
  const current = getProjectBySlug(slug);
  if (!current) return [];

  const sameCategory = projects.filter(
    (project) => project.slug !== slug && project.category === current.category,
  );
  const rest = projects.filter(
    (project) => project.slug !== slug && project.category !== current.category,
  );

  return [...sameCategory, ...rest].slice(0, limit);
}
