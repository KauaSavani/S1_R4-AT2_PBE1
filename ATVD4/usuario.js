const express = require ("express");
const fs = require ("fs");
const PORT = 8081;
const app = express ();


app.get("/livros", (req, res) => {

    const {titulo, autor, ano} = req.query;

    try {
        const data = fs.readFileSync("./livros.json", "utf-8");

        let livros = JSON.parse(data);

        if (titulo) {

            livros = livros.filter(l =>

                l.titulo.toLowerCase().includes(titulo.toLowerCase())
            );
        }

        if (autor) {

            livros = livros.filter(l =>

                autor.toLowerCase().includes(autor.toLowerCase())
            );
        }

        if (ano) {

            livros = livros.filter(l => ano >= parseInt(ano));

        }


        return res.status(200).json(livros);

    } catch (error) {
       return res.status(500).json({ erro: "erro ao ler o arquivo de livros!" });
    }
});
