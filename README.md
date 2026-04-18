# 🎯 CatálogoPro — Sistema de Catálogos de Productos

Aplicación web para generar catálogos profesionales estilo **JBL / Apple / Sony**  
a partir de fichas Word + imágenes desde Google Drive o archivos locales.

---

## 🗂️ Estructura del Proyecto

```
catalogo-app/
├── public/
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx          ← Navegación lateral con pasos
│   │   ├── Step1Import.jsx      ← Paso 1: Importar archivos / Drive
│   │   ├── Step2Select.jsx      ← Paso 2: Seleccionar productos (checkbox)
│   │   ├── Step3Design.jsx      ← Paso 3: Ordenar drag&drop + diseño
│   │   ├── Step4Export.jsx      ← Paso 4: Vista previa + exportar PDF
│   │   └── CatalogPreview.jsx   ← ⭐ PLANTILLA del catálogo (A4, multi-página)
│   ├── store/
│   │   └── useCatalogStore.js   ← Estado global (Zustand)
│   ├── utils/
│   │   ├── googleDrive.js       ← Integración Google Drive API
│   │   ├── wordParser.js        ← Parser de archivos .docx (Mammoth)
│   │   └── pdfExporter.js       ← Exportar PDF (html2canvas + jsPDF)
│   ├── data/
│   │   └── demoProducts.js      ← Productos demo para pruebas
│   ├── styles/
│   │   └── global.css           ← Estilos globales + Tailwind
│   ├── App.jsx                  ← Componente raíz + routing por pasos
│   └── main.jsx                 ← Entry point React
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── .env.example                 ← Variables de entorno
```

---

## ⚡ Instalación rápida

```bash
# 1. Clonar / extraer el proyecto
cd catalogo-app

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales de Google (ver sección abajo)

# 4. Iniciar en desarrollo
npm run dev
# → Abre http://localhost:5173

# 5. Build para producción
npm run build
# → Genera carpeta /dist lista para subir a Vercel / Netlify / S3
```

---

## 🔐 Configurar Google Drive (Opcional)

Si quieres habilitar la importación directa desde Drive:

### Paso a paso en Google Cloud Console

1. Ir a https://console.cloud.google.com/
2. **Crear proyecto** nuevo (ej: "CatalogoPro")
3. Menú → **APIs & Services** → **Library**
   - Buscar y habilitar: `Google Drive API`
   - Buscar y habilitar: `Google Picker API`
4. **Credentials** → **+ Create Credentials** → **OAuth 2.0 Client ID**
   - Application type: **Web application**
   - Authorized JavaScript origins:
     - `http://localhost:5173` (desarrollo)
     - `https://tudominio.com` (producción)
5. Copiar el **Client ID** y el **API Key**
6. Pegar en tu `.env`:
   ```
   VITE_GOOGLE_CLIENT_ID=xxxx.apps.googleusercontent.com
   VITE_GOOGLE_API_KEY=xxxx
   ```

---

## 📄 Formato de archivo Word para productos

El parser espera este formato en los archivos `.docx`.  
**Separa cada producto con `---` (tres guiones):**

```
NOMBRE: Auriculares XB900N
SKU: WH-XB900N/B
PRECIO: $129.99
CATEGORÍA: Audio
BADGE: NEW
DESCRIPCIÓN: Cancelación de ruido inteligente con 30h de batería.
ESPECIFICACIONES:
- Batería: 30 horas
- Bluetooth: 5.0
- Peso: 254g
---
NOMBRE: Parlante Flip 6
SKU: JBLFLIP6BLKAM
PRECIO: $99.95
CATEGORÍA: Parlantes
BADGE: HOT
DESCRIPCIÓN: Resistente al agua IP67, sonido 360°.
ESPECIFICACIONES:
- Batería: 12 horas
- Resistencia: IP67
---
```

**Badges disponibles:** `NEW` · `HOT` · `SALE`

---

## 🎨 Temas disponibles

| Tema     | Descripción           | Estilo similar |
|----------|-----------------------|----------------|
| `dark`   | Fondo negro, texto blanco | JBL, Sony, Samsung |
| `light`  | Fondo gris claro, minimalista | Apple, Bose |
| `minimal`| Blanco puro, editorial | Revistas, lookbooks |

---

## 📐 Layouts de productos

| Layout    | Productos/página | Uso ideal |
|-----------|-----------------|-----------|
| `grid`    | 4 (2×2)         | Productos con imagen prominente |
| `magazine`| 6 (3×2)         | Catálogos densos, muchos SKUs |
| `list`    | 5               | Fichas técnicas detalladas |

---

## 📤 Outputs generados

| Output | Descripción |
|--------|-------------|
| **PDF descargable** | Alta resolución (2x scale), listo para imprimir o enviar |
| **Link web** | URL del catálogo online (con Vercel/Netlify) |
| **Guardar en Drive** | Sube el PDF automáticamente a Google Drive del usuario |

---

## 🛠️ Tecnologías usadas

| Librería | Versión | Uso |
|----------|---------|-----|
| React | 18 | UI |
| Vite | 5 | Build |
| TailwindCSS | 3 | Estilos |
| Zustand | 4 | Estado global |
| Framer Motion | 10 | Animaciones |
| @dnd-kit | 6/8 | Drag & Drop |
| Mammoth.js | 1.6 | Parser Word (.docx) |
| jsPDF | 2.5 | Generación PDF |
| html2canvas | 1.4 | Screenshot de páginas |
| Google Drive API | v3 | Importar/exportar archivos |

---

## 🚀 Deploy en Vercel (recomendado)

```bash
npm install -g vercel
vercel --prod
```

En el dashboard de Vercel, agregar las variables de entorno:
- `VITE_GOOGLE_CLIENT_ID`
- `VITE_GOOGLE_API_KEY`

---

## 🔧 Personalización avanzada

### Cambiar colores de acento
En `Step3Design.jsx`, línea `const ACCENTS = [...]`

### Cambiar fuentes
En `tailwind.config.js` → `fontFamily` y en `index.html` → Google Fonts link

### Agregar más layouts
En `CatalogPreview.jsx` → crear nueva función `ProductCardXxx` y añadir al `renderFullCatalog`

### Agregar más campos al Word parser
En `wordParser.js` → función `parseBlock()`, agregar nuevo `else if (lower.startsWith('campo:'))`

---

## 📞 Soporte

Contacto del equipo de desarrollo para dudas técnicas.
