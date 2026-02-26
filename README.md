# GriSend 🕯️

Tienda de vestidos religiosos (Umbanda · Candomblé · Tradición).

---

## 🛠️ Inicializar el proyecto

### 1. Crear el proyecto con Next.js

```bash
npx create-next-app@latest grisend
```

Respondé así a las preguntas:
- TypeScript → **Yes**
- ESLint → **Yes**
- Tailwind CSS → **No**
- `src/` directory → **Yes**
- App Router → **Yes**
- Customize import alias → **No**

### 2. Instalar dependencias extra

```bash
cd grisend
npm install styled-components @sanity/client @sanity/image-url next-sanity
npm install -D @types/styled-components
```

### 3. Copiar los archivos de este proyecto

Archivos a **pisar** (reemplazar los que genera Next.js):
- `src/app/layout.tsx`
- `src/app/page.tsx`
- `next.config.js`
- `tsconfig.json`

Carpetas/archivos a **agregar** (no existen por defecto):
- `src/components/` → Nav, Hero, About, Catalog, Contact, Footer
- `src/lib/` → sanity.ts, StyledComponentsRegistry.tsx
- `src/styles/` → theme.ts
- `sanity/` → va en la **raíz**, no dentro de `src/`
- `sanity.config.ts` → va en la **raíz**
- `.env.local.example` → renombrarlo a `.env.local` y completarlo

### 4. Correr el proyecto

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). Funciona aunque Sanity no esté configurado — el catálogo aparece vacío hasta que lo conectes.

---

## ⚙️ Configurar Sanity (para gestionar productos)

### 1. Crear cuenta en Sanity

1. Entrá a [sanity.io](https://sanity.io) y creá una cuenta gratuita (con Google está bien)
2. Creá un nuevo proyecto — llamalo `grisend`
3. Elegí dataset `production`
4. Copiá el **Project ID** que te aparece

### 2. Instalar Sanity CLI

```bash
npm install -g sanity
npx sanity init --env
```

Cuando te pregunte si querés usar un proyecto existente, elegí el que creaste. Esto genera el `.env.local` automáticamente.

### 3. Configurar variables de entorno

Renombrá `.env.local.example` a `.env.local` y completá:

```
NEXT_PUBLIC_SANITY_PROJECT_ID=tu_project_id_aqui
NEXT_PUBLIC_SANITY_DATASET=production
SANITY_API_TOKEN=tu_token_aqui
```

Para conseguir el token:
- Entrá a [sanity.io/manage](https://sanity.io/manage)
- Tu proyecto → API → Tokens → Add API token
- Nombre: `grisend-web`, permisos: **Viewer**

### 4. Publicar el Studio de Sanity

El Studio es la interfaz para cargar productos. Publicalo gratis con:

```bash
npx sanity deploy
```

Te da una URL tipo `https://grisend.sanity.studio` — **esa es la URL que le das a quien administra los productos.**

También podés correrlo localmente con:
```bash
npx sanity dev
```

---

## 📱 Guía para la administradora de productos

> Guardá este texto para dárselo a quien va a cargar los vestidos.

---

### Cómo agregar un vestido nuevo

1. Abrí el navegador en tu celular o computadora
2. Entrá a la URL del Studio (te la dan cuando lo configuran)
3. Iniciá sesión con tu cuenta de Sanity
4. Tocá **"Dress"** en el menú de la izquierda
5. Tocá **"+ New Dress"** arriba a la derecha

Completá los campos:
- **Dress name** → el nombre que aparece en la tienda
- **Description / Material** → tela, detalles, cuidados
- **Price** → solo el número, sin el signo $
- **Main color** → elegí el que más corresponde
- **Available sizes** → marcá las que tenés en stock
- **Dress photo** → tocá el campo para subir desde la galería
- **Orixá / Entity** → (opcional) ej: Oxalá, Xangó...
- **Visible in store?** → dejalo activado para que se vea

6. Tocá **Publish** para publicar ✨

---

### Cómo ocultar un vestido sin borrarlo

1. Entrá al Studio y buscá el vestido
2. Desactivá el switch **"Visible in store?"**
3. Tocá **Publish**

El vestido desaparece de la tienda pero queda guardado. Podés volver a activarlo cuando quieras.

---

### Cómo borrar un vestido

1. Abrí el vestido en el Studio
2. Tocá los tres puntitos (**...**) arriba a la derecha
3. Elegí **Delete**

---

## 🌐 Deploy en Vercel

1. Subí el proyecto a GitHub
2. Entrá a [vercel.com](https://vercel.com) y conectá el repo
3. En **Environment Variables**, agregá las mismas variables del `.env.local`
4. Deploy ✅

---

## 📁 Estructura del proyecto

```
grisend/
├── src/
│   ├── app/
│   │   ├── layout.tsx              → Layout global + fuentes
│   │   └── page.tsx                → Página principal (Server Component)
│   ├── components/
│   │   ├── Nav.tsx                 → Barra de navegación
│   │   ├── Hero.tsx                → Sección principal con animaciones
│   │   ├── About.tsx               → Historia y valores de GriSend
│   │   ├── Catalog.tsx             → Grilla de productos con filtros
│   │   ├── Contact.tsx             → Formulario y canales de contacto
│   │   └── Footer.tsx              → Pie de página
│   ├── lib/
│   │   ├── sanity.ts               → Cliente de Sanity + tipos + query
│   │   └── StyledComponentsRegistry.tsx  → SSR support para styled-components
│   └── styles/
│       └── theme.ts                → Colores, fuentes y estilos globales
├── sanity/
│   └── schema/
│       └── product.ts              → Schema de Sanity (campos del vestido)
├── sanity.config.ts                → Configuración del Studio de Sanity
├── next.config.js                  → Configuración de Next.js
├── tsconfig.json
└── .env.local
```

---

## 🎨 Personalización rápida

### Cambiar colores o fuentes
Editá `src/styles/theme.ts` → objeto `theme.colors` o `theme.fonts`

### Cambiar links de contacto
Editá `src/components/Contact.tsx` → los `href` de WhatsApp, Instagram y email

### Cambiar el texto de "Nosotras"
Editá `src/components/About.tsx` → los párrafos dentro del componente