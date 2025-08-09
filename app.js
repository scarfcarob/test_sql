import db from './db.js';

// 1) Listar nombres, apellidos y teléfonos de todos los pacientes
async function getTelefonos() {
  const [rows] = await db.query('SELECT nombre, apellido, telefono FROM PACIENTE');
  console.log('Lista de teléfonos:', rows);
}

// 2) Obtener teléfono de un paciente por nro_historial_clinico
async function getTelefonoPaciente(numero_historial) {
  const [rows] = await db.query(
    'SELECT telefono FROM PACIENTE WHERE nro_historial_clinico = ?',
    [numero_historial]
  );
  console.log(`Teléfono del paciente ${numero_historial}:`, rows);
}

// 3) Listar médicos que atendieron a un paciente
async function getMedicosPaciente(numero_historial) {
  const [rows] = await db.query(`
    SELECT DISTINCT m.nombre, m.apellido
    FROM MEDICO m
    INNER JOIN INGRESO i ON m.matricula = i.matricula_medico
    INNER JOIN PACIENTE p ON i.nro_historia_paciente = p.nro_historial_clinico
    WHERE p.nro_historial_clinico = ?;
  `, [numero_historial]);
  console.log(`Médicos que atendieron al paciente ${numero_historial}:`, rows);
}

// Ejemplos de ejecución
await getTelefonos();
await getTelefonoPaciente(1884);
await getMedicosPaciente(1884);


