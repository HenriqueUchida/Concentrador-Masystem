import express from 'express';
import mysql from 'mysql2/promise';
import cors from 'cors';

const app = express()
app.use(express.json())
app.use(cors());

const dbConfig = {
    host: 'db',
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
}

app.get('/api/teste', async (req, res) => {
    try {
        const conexao = await mysql.createConnection(dbConfig);
        const [rows] = await conexao.execute('select info from teste_api where id=1');
        await conexao.end();

        res.json(rows[0]);
    }catch (error) {
        res.status(500).json({error: error.message});
    }
});

app.listen(3000)