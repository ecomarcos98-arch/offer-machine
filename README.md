# Offer Machine — Generador de Ofertas con IA

Plataforma que genera ofertas irresistibles para talleres en vivo usando **Google Gemini AI** (gratuito).

## Setup rápido

### 1. Instalar dependencias
```bash
npm install
```

### 2. Correr en local
```bash
npm run dev
```
Abre http://localhost:3000

No necesitas configurar ninguna API key del lado del servidor. Cada usuario ingresa su propia key gratuita de Gemini al entrar a la plataforma.

**Obtener API key gratis:** [aistudio.google.com/apikey](https://aistudio.google.com/apikey)

## Deploy en Vercel

### Opción A: Desde GitHub
1. Sube el proyecto a un repo de GitHub
2. Ve a [vercel.com](https://vercel.com) → New Project → Import el repo
3. Click en Deploy (no necesitas variables de entorno)

### Opción B: Desde CLI
```bash
npm i -g vercel
vercel
```

## Estructura del proyecto
```
offer-machine/
├── app/
│   ├── api/
│   │   └── claude/
│   │       └── route.js      ← API route (proxy → Gemini API)
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   └── OfferGenerator.js     ← Componente principal
├── .gitignore
├── next.config.js
├── package.json
└── README.md
```

## Cómo funciona
1. El usuario ingresa su API key gratuita de Gemini
2. Sube un PDF con info de su cliente ideal
3. La IA analiza el PDF y hace preguntas si falta info (incluida temporalidad del taller)
4. Genera 7 secciones: Promesa, Oferta, Bonos, Diferencial, Elevator Pitch, Mecanismo Único, Pilares
5. El usuario puede editar manualmente o regenerar con IA cada sección
6. Exporta como PDF

## Seguridad
- La API key del usuario se mantiene solo en memoria del navegador (state de React)
- Se envía al servidor solo como proxy para evitar CORS — nunca se loguea ni se almacena
- Al cerrar la pestaña, la key desaparece
