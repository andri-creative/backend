import express from "express";

const app = express();

app.use(express.json());
app.use('/', (req, res) => {
    res.json({
        message: 'Hello World',
        backend: 'Node.js',
        version: '1.0.0'
    })
})

export default app;
