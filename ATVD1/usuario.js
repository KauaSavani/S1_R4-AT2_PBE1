const express = require (`express`);
const app = express();
const PORT = 8081;
const fs = require(`fs`);

app.get("/usuários", async (req, res)=>{
    try {
        const data = fs.readFileSync("./usários.json","utf-8");
        const usuários = JSON.parse(data);
        
       return res.status(200).json(usuários);
    } catch (error) {
        console.error("erro ao ler o arquivo:", error);
     return   res.status(500).json({erro: "erro ao processar a informaçao requisitada"});

    }
});
         app.listen(PORT, () => {
            console.log(`servidor rodando em http://localhost:${PORT}`);
         });