# 🚀 Guía de Despliegue - Regalo para Puffy

## Opción 1: Render (RECOMENDADO) ⭐

### Pasos para desplegar en Render:

1. **Crear cuenta en Render**
   - Ve a https://render.com
   - Regístrate gratis con tu cuenta de GitHub

2. **Subir tu proyecto a GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Regalo mágico para Puffy"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/regalo-puffy.git
   git push -u origin main
   ```

3. **Conectar con Render**
   - En Render, haz clic en "New +"
   - Selecciona "Web Service"
   - Conecta tu repositorio de GitHub
   - Selecciona el repo "regalo-puffy"

4. **Configurar el servicio**
   - **Name**: regalo-puffy (o el que prefieras)
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free (gratis)

5. **Deploy**
   - Haz clic en "Create Web Service"
   - Espera 2-3 minutos mientras se despliega
   - ¡Listo! Recibirás una URL como: `https://regalo-puffy.onrender.com`

### Ventajas de Render:
- ✅ Completamente gratis (tier permanente)
- ✅ SSL/HTTPS automático
- ✅ Deploy automático cuando haces push a GitHub
- ✅ Logs en tiempo real
- ✅ No necesita tarjeta de crédito

### Limitaciones del plan gratuito:
- ⚠️ Se "duerme" después de 15 minutos de inactividad
- ⚠️ Primera carga puede tardar 30 segundos al despertar
- ✅ Perfecto para regalos personales y demos

---

## Opción 2: Railway

### Pasos para Railway:

1. **Crear cuenta**
   - Ve a https://railway.app
   - Regístrate con GitHub

2. **Crear nuevo proyecto**
   - Haz clic en "New Project"
   - Selecciona "Deploy from GitHub repo"
   - Conecta tu repositorio

3. **Configuración**
   - Railway detectará automáticamente que es Node.js
   - No necesitas configurar nada más
   - Deploy automático

4. **Obtener URL**
   - Ve a Settings → Generate Domain
   - Obtendrás una URL como: `https://regalo-puffy.up.railway.app`

### Ventajas:
- ✅ $5 de crédito gratis al mes
- ✅ Muy rápido
- ✅ No se duerme
- ⚠️ Después de usar los $5, necesitas plan de pago

---

## Opción 3: Vercel

### Pasos para Vercel:

1. **Crear cuenta**
   - Ve a https://vercel.com
   - Regístrate con GitHub

2. **Importar proyecto**
   - Haz clic en "Add New..." → Project
   - Selecciona tu repositorio de GitHub

3. **Deploy**
   - Vercel configurará todo automáticamente
   - Obtendrás una URL como: `https://regalo-puffy.vercel.app`

### Ventajas:
- ✅ Completamente gratis
- ✅ Muy rápido (CDN global)
- ✅ Deploy instantáneo
- ✅ SSL automático

---

## Opción 4: GitHub Pages (Solo para versión estática)

Si quieres evitar usar Node.js, puedes:

1. Eliminar server.js
2. Subir solo la carpeta `public/` a GitHub
3. Activar GitHub Pages en Settings
4. Tu sitio estará en: `https://TU_USUARIO.github.io/regalo-puffy`

**Nota**: Esta opción solo sirve archivos estáticos (HTML/CSS/JS).

---

## ¿Qué opción elegir?

| Servicio | Mejor para | Limitación |
|----------|-----------|------------|
| **Render** | Uso personal, demos | Se duerme después de inactividad |
| **Railway** | Proyectos activos | $5/mes de crédito |
| **Vercel** | Sitios rápidos | Excelente CDN |
| **GitHub Pages** | Solo estáticos | No soporta Node.js |

---

## Mi Recomendación: RENDER ⭐

Para este proyecto de regalo personal, **Render** es perfecto porque:
- Es 100% gratis para siempre
- No necesitas tarjeta de crédito
- El "sleep mode" no es problema para un regalo que verá ocasionalmente
- Deploy automático desde GitHub

---

## Comandos Git necesarios

```bash
# 1. Inicializar repositorio
git init

# 2. Agregar todos los archivos
git add .

# 3. Hacer commit
git commit -m "🎄 Regalo mágico navideño para Puffy"

# 4. Crear repositorio en GitHub y conectar
git branch -M main
git remote add origin https://github.com/TU_USUARIO/regalo-puffy.git
git push -u origin main
```

---

## Solución de problemas

### Error: "Module not found"
- Asegúrate de que package.json tenga todas las dependencias
- Verifica que el Build Command sea: `npm install`

### Error: "Port already in use"
- En server.js, asegúrate de usar: `const PORT = process.env.PORT || 3000`

### El sitio se ve roto
- Verifica que las rutas sean relativas en index.html
- Asegúrate de que Express sirva la carpeta `public/` correctamente

---

## 🎁 ¡Tu regalo estará en línea en 5 minutos!

Sigue los pasos de Render y tendrás tu regalo mágico accesible desde cualquier parte del mundo.

**URL de ejemplo**: `https://regalo-puffy.onrender.com`

Puffy podrá abrir el regalo desde su teléfono, tablet o computadora. ✨
