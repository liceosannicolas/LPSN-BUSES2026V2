# Transporte Escolar — V2 (GitHub Pages / Offline)

Sitio web estático (sin backend) para **asignar buses** a estudiantes usando una **base Excel (XLSX)** como fuente.

## Acceso (Digitadores)
- belenacuna@liceosannicolas.cl / **Buses2026**
- franciscopinto@liceosannicolas.cl / **Buses2026**
- echeverri@liceosannicolas.cl / **Buses2026**

> La autenticación es **local** (en el navegador). Para producción real, se recomienda backend / Google Workspace / SSO.

## Flujo recomendado
1. Abrir `tools/importer.html` y **cargar el Excel (XLSX)**.
2. Elegir la **hoja** (por defecto se recomienda `formulario` si existe).
3. Confirmar el **mapeo de campos** (RUT, Nombre, Domicilio/Comuna, etc.) y **Guardar base**.
4. Ir a `app/login.html`, iniciar sesión.
5. En `app/dashboard.html`:
   - Definir **Zonas** (patrones/palabras clave).
   - Definir **Buses** (capacidad, recorrido, zonas que cubre).
   - Asignar bus por **RUT** (búsqueda instantánea + sugerencia de zona/bus).
   - Exportar Excel:
     - `Base_Actualizada` (misma base con 2 columnas nuevas: **Bus Asignado** y **Recorrido**)
     - `Asignaciones` (solo asignados)
     - `En_espera` (rezagados por falta de cupos)
     - `Buses`, `Zonas`

## Importante (privacidad)
No se incluye ninguna nómina dentro del repositorio.  
La base se carga desde tu PC y se guarda en `localStorage` del navegador del digitador.

## Publicación (GitHub Pages)
- Sube el contenido del ZIP a un repo.
- Settings → Pages → Deploy from branch → `/ (root)`.

