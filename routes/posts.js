const express = require('express');
const router = express.Router();

// Simulando o banco de dados em memória
let posts = [
    { id: 1, titulo: 'Meu primeiro post', conteudo: 'Olá blog!' }
];

// EXERCÍCIO 21: Listar Posts
router.get('/', (req, res) => {
    res.json(posts);
});

// EXERCÍCIO 22: Buscar Post por ID
router.get('/:id', (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    if (!post) {
        return res.status(404).json({ erro: "Post não encontrado" });
    }
    res.json(post);
});

// EXERCÍCIO 23: Criar Novo Post
router.post('/', (req, res) => {
    const { titulo, conteudo } = req.body;
    const novoPost = {
        id: posts.length + 1,
        titulo,
        conteudo
    };
    posts.push(novoPost);
    res.status(201).json(novoPost);
});

// EXERCÍCIO 24: Atualizar um Post
router.put('/:id', (req, res) => {
    const post = posts.find(p => p.id == req.params.id);
    if (!post) return res.status(404).json({ erro: "Post não encontrado" });

    const { titulo, conteudo } = req.body;
    if (titulo) post.titulo = titulo;
    if (conteudo) post.conteudo = conteudo;

    res.json(post);
});

// EXERCÍCIO 25: Deletar um Post
router.delete('/:id', (req, res) => {
    const index = posts.findIndex(p => p.id == req.params.id);
    if (index === -1) return res.status(404).json({ erro: "Post não encontrado" });

    posts.splice(index, 1);
    res.status(200).json({ mensagem: "Post deletado com sucesso" });
});

module.exports = router;