import db from '../config/db.js';

export const getAllDoctors = (req, res) => {
  const query = 'SELECT * FROM doctors';
  db.query(query, (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Server error' });
    }
    res.json(results);
  });
};

export const getDoctorById = (req, res) => {
  const { id } = req.params;
  const query = 'SELECT * FROM doctors WHERE id = ?';
  db.query(query, [id], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ message: 'Server error' });
    }
    if (results.length === 0) return res.status(404).json({ message: 'Doctor not found' });
    res.json(results[0]);
  });
};