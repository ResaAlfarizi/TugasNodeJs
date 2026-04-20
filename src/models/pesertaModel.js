const pool = require('../config/db');

const getAllPeserta = async () => {
  const result = await pool.query(`
    SELECT 
      p.id,
      p.nama,
      p.tempatlahir,
      p.tanggallahir,
      p.agama,
      p.alamat,
      p.telpon,
      p.jk,
      p.hobi,
      p.foto,
      p.id_kabko,
      k.nama AS nama_kabko,
      pr.nama AS nama_provinsi
    FROM peserta p
    LEFT JOIN kabko k ON p.id_kabko = k.id
    LEFT JOIN provinsi pr ON k.id_provinsi = pr.id
    ORDER BY p.id ASC
  `);

  return result.rows;
};

const getPesertaById = async (id) => {
  const result = await pool.query(`
    SELECT 
      p.id,
      p.nama,
      p.tempatlahir,
      p.tanggallahir,
      p.agama,
      p.alamat,
      p.telpon,
      p.jk,
      p.hobi,
      p.foto,
      p.id_kabko,
      k.nama AS nama_kabko,
      pr.nama AS nama_provinsi
    FROM peserta p
    LEFT JOIN kabko k ON p.id_kabko = k.id
    LEFT JOIN provinsi pr ON k.id_provinsi = pr.id
    WHERE p.id = $1
  `, [id]);

  return result.rows[0];
};

const createPeserta = async (data) => {
  const {
    nama,
    tempatlahir,
    tanggallahir,
    agama,
    alamat,
    telpon,
    jk,
    hobi,
    foto,
    id_kabko,
  } = data;

  const result = await pool.query(`
    INSERT INTO peserta
    (nama, tempatlahir, tanggallahir, agama, alamat, telpon, jk, hobi, foto, id_kabko)
    VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
    RETURNING *
  `, [
    nama,
    tempatlahir,
    tanggallahir,
    agama,
    alamat,
    telpon,
    jk,
    hobi,
    foto,
    id_kabko,
  ]);

  return result.rows[0];
};

const updatePeserta = async (id, data) => {
  const {
    nama,
    tempatlahir,
    tanggallahir,
    agama,
    alamat,
    telpon,
    jk,
    hobi,
    foto,
    id_kabko,
  } = data;

  const result = await pool.query(`
    UPDATE peserta
    SET nama = $1,
        tempatlahir = $2,
        tanggallahir = $3,
        agama = $4,
        alamat = $5,
        telpon = $6,
        jk = $7,
        hobi = $8,
        foto = $9,
        id_kabko = $10
    WHERE id = $11
    RETURNING *
  `, [
    nama,
    tempatlahir,
    tanggallahir,
    agama,
    alamat,
    telpon,
    jk,
    hobi,
    foto,
    id_kabko,
    id,
  ]);

  return result.rows[0];
};

const deletePeserta = async (id) => {
  const result = await pool.query(
    'DELETE FROM peserta WHERE id = $1 RETURNING *',
    [id]
  );
  return result.rows[0];
};

module.exports = {
  getAllPeserta,
  getPesertaById,
  createPeserta,
  updatePeserta,
  deletePeserta,
};