const express = require('express');
const router = express.Router();

// EXERCÍCIO 8: Rota principal de usuários (Acessível via /users no app.js)
router.get('/', (req, res) => {
    res.send('Rota de usuários ativada!');
});

// EXERCÍCIO 20: Atualização de Dados (Misto)
router.put('/:id', (req, res) => {
    const id = req.params.id;
    const { email } = req.body;
    res.send(`Usuário com ID ${id} atualizado com o email: ${email}`);
});

module.exports = router;