const express = require('express');
const router = express.Router();
const db = require('../db');

// Listar productos
router.get('/', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT p.*, c.nombre AS categoria FROM productos p LEFT JOIN categorias c ON p.categoria_id = c.id ORDER BY p.id DESC');
    res.render('index', { productos: rows });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error en el servidor');
  }
});

// Formulario crear
router.get('/productos/nuevo', async (req, res) => {
  const [categorias] = await db.query('SELECT * FROM categorias');
  res.render('create', { categorias });
});

// Crear producto
router.post('/productos', async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock, categoria_id } = req.body;
    await db.query('INSERT INTO productos (nombre, descripcion, precio, stock, categoria_id) VALUES (?, ?, ?, ?, ?)', [nombre, descripcion, precio || 0, stock || 0, categoria_id || null]);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al crear');
  }
});

// Formulario editar
router.get('/productos/:id/editar', async (req, res) => {
  try {
    const { id } = req.params;
    const [[producto]] = await db.query('SELECT * FROM productos WHERE id = ?', [id]);
    const [categorias] = await db.query('SELECT * FROM categorias');
    if (!producto) return res.status(404).send('Producto no encontrado');
    res.render('edit', { producto, categorias });
  } catch (err) {
    console.error(err);
    res.status(500).send('Error en el servidor');
  }
});

// Actualizar
router.put('/productos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, precio, stock, categoria_id } = req.body;
    await db.query('UPDATE productos SET nombre = ?, descripcion = ?, precio = ?, stock = ?, categoria_id = ? WHERE id = ?', [nombre, descripcion, precio || 0, stock || 0, categoria_id || null, id]);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al actualizar');
  }
});

// Borrar
router.delete('/productos/:id', async (req, res) => {
  try {
    const { id } = req.params;
    await db.query('DELETE FROM productos WHERE id = ?', [id]);
    res.redirect('/');
  } catch (err) {
    console.error(err);
    res.status(500).send('Error al borrar');
  }
});

module.exports = router;
