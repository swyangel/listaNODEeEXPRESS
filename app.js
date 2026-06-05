const express = require('express');
const app = express();

// EXERCÍCIO 17: Middlewares para req.body
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// EXERCÍCIO 10: Servidor de Arquivos Estáticos
// Ao acessar "/", o Express tentará carregar o index.html desta pasta primeiro.
app.use(express.static('public'));

// Importando as rotas modulares (Exercícios 8, 9, 29, etc)
const usersRoutes = require('./routes/users');
const postsRoutes = require('./routes/posts');
const livrosRoutes = require('./routes/livros');
const playlistsRoutes = require('./routes/playlists');

// EXERCÍCIO 3: Olá, Mundo! com Express
// Nota: Se o public/index.html existir, o express.static() assume a rota '/' antes de chegar aqui.
app.get('/', (req, res) => {
    res.send('Olá, Express!');
});

// EXERCÍCIO 4: Rota de Boas-Vindas
app.get('/bem-vindo', (req, res) => {
    res.send('<h1>Seja bem-vindo ao meu servidor!</h1>');
});

// EXERCÍCIO 5: Rota de Informações
app.get('/info', (req, res) => {
    res.json({ versao: "1.0.0", autor: "Seu Nome" });
});

// EXERCÍCIO 11: Saudação Personalizada
app.get('/saudacao/:nome', (req, res) => {
    res.send(`Olá, ${req.params.nome}!`);
});

// EXERCÍCIO 12: Calculadora
app.get('/calcular/:num1/:num2', (req, res) => {
    const soma = Number(req.params.num1) + Number(req.params.num2);
    res.send(`A soma é: ${soma}`);
});

// EXERCÍCIO 13: Perfil de Usuário
app.get('/perfil/:id', (req, res) => {
    res.send(`<h1>Perfil do usuário com ID: ${req.params.id}</h1>`);
});

// EXERCÍCIO 14: Busca Simples
app.get('/pesquisa', (req, res) => {
    const q = req.query.q;
    if (!q) {
        return res.send('Por favor, forneça um termo para a busca.');
    }
    res.send(`Você pesquisou por: ${q}`);
});
// EXERCÍCIO 15: Filtrando Produtos
app.get('/produtos', (req, res) => {
    const { categoria, precoMax } = req.query;
    res.send(`Produtos da categoria ${categoria} com preço máximo de R$ ${precoMax}`);
});

// EXERCÍCIO 16: Paginação
app.get('/artigos', (req, res) => {
    const pagina = req.query.pagina || 1;
    res.send(`Exibindo a página ${pagina} dos artigos`);
});

// EXERCÍCIO 18: Cadastro com req.body
app.post('/cadastro', (req, res) => {
    const { nome, email } = req.body;
    res.status(201).json({ mensagem: "Sucesso", dados: { nome, email } });
});

// EXERCÍCIO 19: Formulário de Contato
app.get('/contato', (req, res) => {
    res.send(`
        <form action="/enviar-contato" method="POST">
            <input type="text" name="assunto" placeholder="Assunto" required />
            <textarea name="mensagem" placeholder="Sua mensagem" required></textarea>
            <button type="submit">Enviar</button>
        </form>
    `);
});

app.post('/enviar-contato', (req, res) => {
    console.log(req.body); 
    res.send('<h1>Contato recebido!</h1>');
});

//REGISTRANDO ROTAS MODULARES
app.use('/users', usersRoutes);     // Ex 9 e 20
app.use('/posts', postsRoutes);     // Ex 29
app.use('/livros', livrosRoutes);   // Ex 26-28
app.use('/playlists', playlistsRoutes); // Ex 30

// EXERCÍCIO 7: Página Não Encontrada (404)
// Middleware de 404 DEVE ser a última rota definida!
app.use((req, res) => {
    res.status(404).send('Página não encontrada.');
});

// EXERCÍCIO 6: Variável de Ambiente para a Porta
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Servidor Express rodando na porta ${PORT}`);
});