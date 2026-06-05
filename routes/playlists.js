const express = require('express');
const router = express.Router();

let playlists = [];

// Criar uma nova playlist
router.post('/', (req, res) => {
    const { nome } = req.body;
    const novaPlaylist = { id: playlists.length + 1, nome, musicas: [] };
    playlists.push(novaPlaylist);
    res.status(201).json(novaPlaylist);
});

// Listar todas as playlists
router.get('/', (req, res) => {
    res.json(playlists);
});

// Adicionar música a uma playlist específica
router.post('/:id/musicas', (req, res) => {
    const playlist = playlists.find(p => p.id == req.params.id);
    if (!playlist) return res.status(404).json({ erro: "Playlist não encontrada" });

    const { titulo, artista } = req.body;
    playlist.musicas.push({ titulo, artista });
    res.status(201).json({ mensagem: "Música adicionada!", playlist });
});

// Listar todas as músicas de uma playlist específica
router.get('/:id/musicas', (req, res) => {
    const playlist = playlists.find(p => p.id == req.params.id);
    if (!playlist) return res.status(404).json({ erro: "Playlist não encontrada" });

    res.json(playlist.musicas);
});

module.exports = router;