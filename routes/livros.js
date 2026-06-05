const express = require('express');
const router = express.Router();

let livros = [
    { id: 1, titulo: 'O Senhor dos Anéis', autor: 'Tolkien', ano: 1954 },
    { id: 2, titulo: 'Duna', autor: 'Frank Herbert', ano: 1965 }
];

// EXERCÍCIO 26: Listar Livros com Filtro
router.get('/', (req, res) => {
    const ano = req.query.ano;
    if (ano) {
        const filtrados = livros.filter(l => l.ano == ano);
        return res.json(filtrados);
    }
    res.json(livros);
});

// EXERCÍCIO 27: Busca por Autor
router.get('/autor/:nomeDoAutor', (req, res) => {
    const nome = req.params.nomeDoAutor.toLowerCase();
    const filtrados = livros.filter(l => l.autor.toLowerCase().includes(nome));
    res.json(filtrados);
});

// EXERCÍCIO 28: Adicionar Livro com Validação
router.post('/', (req, res) => {
    const { titulo, autor, ano } = req.body;
    
    if (!titulo || !autor) {
        return res.status(400).json({ erro: "Título e autor são obrigatórios!" });
    }

    const novoLivro = { id: livros.length + 1, titulo, autor, ano };
    livros.push(novoLivro);
    res.status(201).json(novoLivro);
});

module.exports = router;