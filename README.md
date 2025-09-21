# CRUD Productos - Node.js + MySQL

## Requisitos
- Node.js (>=16)
- MySQL

## Pasos
1. Clona o descarga este proyecto.
2. Crea la base de datos y tablas: ejecutar `schema.sql` en tu servidor MySQL.
3. Ajusta `db.js` con tu usuario/contraseña/host.
4. Instala dependencias:
   ```bash
   npm install
   ```
5. Ejecuta el servidor:
   ```bash
   npm run dev
   # ó
   npm start
   ```
6. Abre http://localhost:3000

## Subir a GitHub
```bash
git init
git add .
git commit -m "CRUD Productos - inicial"
# Crea un repositorio en GitHub (ej: crud-productos)
# Luego añade remoto y pushea:
git remote add origin https://github.com/tu_usuario/crud-productos.git
git branch -M main
git push -u origin main
```

## Notas
- Si prefieres una versión en PHP, pídemelo y la genero.
- Crea al menos una categoría para probar: `INSERT INTO categorias(nombre) VALUES ('General');`
