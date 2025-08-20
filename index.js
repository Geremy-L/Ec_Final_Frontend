const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const app = express();
const PUERTO = 3006;

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "73587881",
    database: "sistema_motorizados"
});

db.connect(err => {
    if (err){
        console.error("Error: ", err);
        return;
    }
    console.log("Conectado");
});


                      //CRUD 
//listar

app.get("/motorizados", (req, res) => {
    const sql ="SELECT * FROM motorizado ORDER BY id_motorizado as";
    db.query(sql, (err, results) =>{
        if (err) {
            return res.status(500).json({error: err});
        }
        res.json(results);
    });
});

//obtener por id
app.get("/motorizados/:id", (req, res) =>{
    const {id} = req.params;
    const sql= "select * from motorizado where id_motorizado = ?";
    db.query(sql, [id], (err, results) =>{
        if(err) return res.status(500).json({error: err});
        res.json(results[0]);
    });
});

// crear nuevo 
app.post("/motorizados", (req, res) => {
  const { nombre, placa_vehiculo, dni, telefono } = req.body;
  const sql = "INSERT INTO motorizado (nombre, placa_vehiculo, dni, telefono) VALUES (?, ?, ?, ?)";
  db.query(sql, [nombre, placa_vehiculo, dni, telefono], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Motorizado creado", id: result.insertId });
  });
});

//actualizar

app.put("/motorizados/:id", (req, res) => {
  const { id } = req.params;
  const { nombre, placa_vehiculo, dni, telefono } = req.body;
  const sql = "UPDATE motorizado SET nombre = ?, placa_vehiculo = ?, dni = ?, telefono = ? WHERE id_motorizado = ?";
  db.query(sql, [nombre, placa_vehiculo, dni, telefono, id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Motorizado actualizado" });
  });
});

// eliminar
app.delete("/motorizados/:id", (req, res) => {
  const { id } = req.params;
  const sql = "DELETE FROM motorizado WHERE id_motorizado = ?";
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Motorizado eliminado" });
  });
});

app.listen(PUERTO, () =>{
    console.log(`Servidor http://localhost:${PUERTO}`);
    
});