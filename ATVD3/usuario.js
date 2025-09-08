const express = require ("express");
const fs = require ("fs");
const PORT = 8081;
const app = express ();


app.get("/eventos", (req, res) => {
 conts (data) = req.query;

 try{
    const eventosData = fs.readFileSync ("./eventos.json", "utf-8");
    let eventos = JSON.parse(eventosData);

    if (data) {
        eventos = eventos.filter(e => e.data === data);

    }
  return  res.status(200).json(eventos);
}catch (error) {
   return res.status(500).json({erro: "erro ao ler o arquivo de eventos!"})
}
 

 });
