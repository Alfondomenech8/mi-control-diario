# Mi Control Diario

App personal de seguimiento de hábitos diarios. Optimizada para iPhone, funciona como PWA.

## Hábitos que controla

- **Entrenamiento** — Plan de entrenamiento desde Excel, seguimiento de series y peso
- **Comida** — Registro de 5 comidas diarias con calidad, agua y peso
- **Fumar** — Calendario de pastillas para dejar de fumar + registro de cigarros
- **Uñas** — Seguimiento del hábito de morderse las uñas con racha y calendario

## Tecnología

- Next.js 16 + TypeScript
- Tailwind CSS v3
- Zustand (estado + persistencia localStorage)
- Framer Motion (animaciones)
- PWA (instalable en iPhone)
- 100% cliente — sin backend, sin base de datos, sin costes

## Instalación local

```bash
# Clonar el repositorio
git clone https://github.com/TU-USUARIO/mi-control-diario.git
cd mi-control-diario

# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev
# Abre http://localhost:3000

# Build de producción
npm run build
npm start
```

## Despliegue en Vercel (GRATIS)

### Opción A — GitHub + Vercel (recomendado)

1. **Crear repositorio en GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TU-USUARIO/mi-control-diario.git
   git push -u origin main
   ```

2. **Conectar con Vercel**
   - Ve a [vercel.com](https://vercel.com) → Sign up con GitHub (gratis)
   - Click "New Project"
   - Importa tu repositorio `mi-control-diario`
   - Deja toda la configuración por defecto (Vercel detecta Next.js automáticamente)
   - Click "Deploy"
   - En 2 minutos tendrás tu URL: `https://mi-control-diario.vercel.app`

3. **Actualizaciones futuras**
   ```bash
   git add .
   git commit -m "Update"
   git push
   # Vercel despliega automáticamente
   ```

### Opción B — Vercel CLI

```bash
npm install -g vercel
vercel login
vercel --prod
```

## Instalar en iPhone como app

1. Abre la URL de tu app en **Safari** (no Chrome)
2. Toca el icono de **Compartir** (cuadrado con flecha hacia arriba)
3. Scroll hasta encontrar **"Añadir a pantalla de inicio"**
4. Ponle el nombre que quieras y toca **"Añadir"**
5. La app aparece en tu pantalla de inicio y abre en pantalla completa

## Backup de datos

Todos los datos se guardan en localStorage del dispositivo.

- **Exportar**: Ajustes → Exportar backup → se descarga un archivo `.json`
- **Importar**: Ajustes → Restaurar backup → selecciona tu archivo `.json`
- **Backup automático**: Los datos persisten entre sesiones automáticamente

## Estructura del proyecto

```
app/
  page.tsx              # Dashboard
  entrenamiento/        # Tracker de entrenamientos
  comida/               # Registro de nutrición
  fumar/                # Tratamiento para dejar de fumar
  unas/                 # Hábito de morderse las uñas
  historial/            # Vista de días anteriores
  ajustes/              # Configuración y backup
components/
  dashboard/            # Tarjetas del dashboard
  entrenamiento/        # Componentes de entrenamiento
  comida/               # Componentes de comida
  fumar/                # Componentes de fumar
  unas/                 # Componentes de uñas
  layout/               # AppShell + BottomNav
store/
  workoutStore.ts       # Estado de entrenamiento (Zustand)
  foodStore.ts          # Estado de comida (Zustand)
  smokingStore.ts       # Estado de fumar (Zustand)
  nailStore.ts          # Estado de uñas (Zustand)
lib/
  utils.ts              # Utilidades
  backup.ts             # Export/import de datos
  excelParser.ts        # Parser de Excel
public/
  manifest.json         # PWA manifest
  sw.js                 # Service worker
  icons/                # Iconos de la app
```

## Datos e historial

Cada hábito guarda un registro por fecha. Ve a **Historial** para navegar por días anteriores.

## Licencia

Uso personal. Sin licencia comercial.
