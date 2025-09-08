const express = require("express");
const fs = require("fs");
const PORT = 8081;
const app = express();


app.get("/usuários", (req, res) => {
    const {nome} = req.query;
    try {
        const data = fs.readFile("./usuarios.json", "utf-8");
        let usuarios = JSON.parse(data);

        if (nome) {
            usuarios = usuarios.filter(u =>
                u.nome.toLowerCase().includes(nome.toLowerCase)
            );
            
        }
       return res.status(200).json(usuarios);
    } catch (error) {
      return  res.status(500).json({erro: "erro ao ler o arquivo de usuarios!"});

    }
});