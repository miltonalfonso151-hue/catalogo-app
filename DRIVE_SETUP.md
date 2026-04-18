# Configurar Google Drive (Fix Error 400)

## El problema
El error "Acceso bloqueado: redirect_uri_mismatch" ocurre porque
Google Cloud Console no tiene registrado el dominio desde donde se abre la app.

## Solución paso a paso

### 1. Abre Google Cloud Console
https://console.cloud.google.com/apis/credentials

### 2. Clic en tu credencial OAuth 2.0
ID: `257796622994-lcfuffrbtdp35q6t7mqhpjkgjqha4bun`

### 3. En "Orígenes de JavaScript autorizados" agrega:

**Si usas desarrollo local (npm run dev):**
```
http://localhost:5173
http://localhost:3000
http://127.0.0.1:5173
```

**Si usas servidor de producción:**
```
https://TU-DOMINIO.com
```
(Solo el dominio raíz, sin rutas como /Catalogo/...)

**Si usas app.cotzul.com:**
```
https://app.cotzul.com
```

### 4. Guarda los cambios

### 5. Espera 5 minutos y refresca la app

---

## ¿Cómo saber qué URL agregar?

Abre la app en el navegador y copia la parte del dominio de la barra de direcciones.
Ejemplo: si la URL es `https://app.cotzul.com/Catalogo/prod/catalogo-app/`
entonces debes agregar: `https://app.cotzul.com`

## Nota importante
- Solo se agrega el DOMINIO, no la ruta completa
- HTTP y HTTPS son diferentes — agrega el que uses
- localhost:5173 es para desarrollo, el dominio real es para producción
