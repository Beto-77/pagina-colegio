# 🚀 Guía Rápida de Inicio

## Para Iniciar la Aplicación

```bash
cd C:\Users\USUARIO\Desktop\paginacolegio
npm start
```

Esto abrirá automáticamente el navegador en `http://localhost:3000`

## Estructura de Archivos Clave

### 📄 Páginas Principales
- `/src/pages/Home.js` - Página de inicio
- `/src/pages/Historia.js` - Historia del colegio
- `/src/pages/PersonalAdministrativo.js` - Personal directivo
- `/src/pages/Carreras.js` - Programas académicos
- `/src/pages/Admisiones.js` - Proceso de admisión
- `/src/pages/Contacto.js` - Contacto e información
- `/src/pages/Galeria.js` - Galería de fotos

### 🎨 Componentes
- `/src/components/Navigation.js` - Barra de navegación
- `/src/components/Footer.js` - Pie de página

### 🎯 Configuración
- `/src/config.js` - Configuración centralizada del sitio

## Personalización Rápida

### 1. Cambiar Información de Contacto
Edita `/src/config.js` y actualiza:
```javascript
contact: {
  email: 'tu-email@colegio.edu',
  phone: '+1 (555) 000-0000',
  address: 'Tu dirección',
}
```

### 2. Cambiar Colores
En `/src/index.css`, modifica:
```css
:root {
  --guindo: #6b1b47;        /* Color primario */
  --white: #ffffff;         /* Color secundario */
}
```

### 3. Actualizar Contenido
Cada página está en `/src/pages/` - simplemente edita el contenido del componente.

## Configuración de la API de Gemini

Parece que la aplicación intenta comunicarse con la API de Gemini. Si estás experimentando el error "Failed to call the Gemini API", es probable que necesites configurar tu clave de API.

1.  **Obtén tu Clave de API de Gemini:** Visita el sitio web de Google AI Studio (o la plataforma donde gestionas tus claves de Gemini) y genera una nueva clave de API.
2.  **Configura la Clave en el Archivo `.env`:**
    Hemos creado un archivo `.env` en la raíz de tu proyecto. Ábrelo y reemplaza `YOUR_GEMINI_API_KEY_HERE` con tu clave de API real:
    ```
    REACT_APP_GEMINI_API_KEY=tu_clave_api_de_gemini_aqui
    ```
    **Importante:** No cometas el archivo `.env` a tu repositorio de Git, ya que contiene información sensible. `.gitignore` ya está configurado para ignorarlo.
3.  **Reinicia el Servidor de Desarrollo:** Después de guardar el archivo `.env`, deberás reiniciar tu servidor de desarrollo (`npm start`) para que los cambios en las variables de entorno surtan efecto.

## Solución de Problemas de Recursos (Imágenes)

Hemos detectado que la imagen `hero-background.jpg` referenciada en `src/pages/Home.css` no se encontraba en el proyecto. Para permitir que la aplicación se construya y funcione, hemos creado una imagen de marcador de posición vacía en `public/images/hero-background.jpg`.

**Pasos Siguientes:**

1.  **Reemplaza la Imagen:** Deberás reemplazar `public/images/hero-background.jpg` con tu imagen real. Asegúrate de que la imagen sea un archivo JPEG válido.
2.  **Verifica el Nombre y la Extensión:** Si tu imagen tiene un nombre o extensión diferente (por ejemplo, `hero-background.png`), deberás actualizar la referencia en `src/pages/Home.css` en consecuencia.

## Comandos Útiles

```bash
# Iniciar desarrollo
npm start

# Construir para producción
npm build

# Ejecutar pruebas
npm test

# Instalar nuevas dependencias
npm install nombre-del-paquete

# Actualizar dependencias
npm update
```

## Solución de Problemas

### Puerto 3000 ocupado
```bash
# En PowerShell:
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process
npm start
```

### Limpiar caché
```bash
npm run build
rmdir /s build
npm start
```

## Características Implementadas ✓

- ✅ Navegación responsive con menú hamburguesa
- ✅ Diseño profesional con colores guindo y blanco
- ✅ 7 páginas principales
- ✅ Formulario de contacto
- ✅ Proceso de admisión multi-paso
- ✅ Galería interactiva
- ✅ Footer completo con links
- ✅ Sección de preguntas frecuentes
- ✅ Timeline de historia
- ✅ Información de personal administrativo
- ✅ Detalles de carreras académicas
- ✅ Totalmente responsive (móvil, tablet, desktop)

## Próximos Pasos

1. Personaliza los colores y contenido
2. Reemplaza los emoji con imágenes reales
3. Conecta los formularios a un backend
4. Agrega imágenes auténticas a la galería
5. Despliega a producción

¡Disfruta construyendo con React! 🎓