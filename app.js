require('dotenv').config();
const { pool } = require('./db');

// 🔹 Obtener todas las tareas
async function obtenerTareas() {
  try {
    const result = await pool.query('SELECT * FROM tareas ORDER BY id DESC');
    console.table(result.rows);
  } catch (error) {
    console.error('Error al obtener tareas:', error.message);
  }
}

// 🔹 Obtener tarea por ID
async function obtenerTareaPorId(id) {
  try {
    const result = await pool.query(
      'SELECT * FROM tareas WHERE id = $1',
      [id]
    );

    if (result.rows.length === 0) {
      console.log('Tarea no encontrada');
    } else {
      console.table(result.rows);
    }
  } catch (error) {
    console.error('Error al obtener tarea:', error.message);
  }
}

// 🔹 Crear tarea
async function crearTarea(titulo, descripcion) {
  try {
    const result = await pool.query(
      'INSERT INTO tareas (titulo, descripcion) VALUES ($1, $2) RETURNING *',
      [titulo, descripcion]
    );

    console.log('Tarea creada:');
    console.table(result.rows);
  } catch (error) {
    console.error('Error al crear tarea:', error.message);
  }
}

// 🔹 Actualizar tarea
async function actualizarTarea(id, titulo, descripcion, completada) {
  try {
    const result = await pool.query(
      `UPDATE tareas
       SET titulo = $1,
           descripcion = $2,
           completada = $3
       WHERE id = $4
       RETURNING *`,
      [titulo, descripcion, completada, id]
    );

    if (result.rows.length === 0) {
      console.log('Tarea no encontrada');
    } else {
      console.log('Tarea actualizada:');
      console.table(result.rows);
    }
  } catch (error) {
    console.error('Error al actualizar tarea:', error.message);
  }
}

// 🔹 Eliminar tarea
async function eliminarTarea(id) {
  try {
    const result = await pool.query(
      'DELETE FROM tareas WHERE id = $1 RETURNING *',
      [id]
    );

    if (result.rows.length === 0) {
      console.log('Tarea no encontrada');
    } else {
      console.log('Tarea eliminada correctamente');
    }
  } catch (error) {
    console.error('Error al eliminar tarea:', error.message);
  }
}

//  PRUEBAS 
obtenerTareas();
// obtenerTareaPorId(1);
// crearTarea('Estudiar CRUD consola', 'Sin Express');
// actualizarTarea(1, 'Título actualizado', 'Nueva descripción', true);
// eliminarTarea(2);