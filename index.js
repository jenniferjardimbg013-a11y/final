import express from "express";
import Genero from './models/Genero.js';
import Musica from './models/Musica.js';
import Playlist from "./models/Playlist.js";

const app = express();
const PORT = 3000;


app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", "./views");

import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

app.use(express.static(__dirname + '/public'));

app.get("/", (req, res) => {
  res.render("index");
});

// GÊNERO 

app.get("/genero/lst", async (req, res) => {
  const generos = await Genero.find();
  res.render("genero/lst", { generos });
});

app.get("/genero/add", (req, res) => {
  res.render("genero/add");
});

app.post("/genero/add", async (req, res) => {
  const nome = req.body.nome;

  await Genero.create({ nome });

  res.render("genero/addok");


});


app.get('/genero/edit/:id', async (req, res) => {
  const genero = await Genero.findById(req.params.id);

  res.render("genero/edit", { genero });
});


app.post('/genero/edit/:id', async (req, res) => {
  const { nome } = req.body;

  await Genero.findByIdAndUpdate(
    req.params.id,
    { nome }
  );

  res.redirect('/genero/lst');
});


//rota para pesquisar instrumento por nome
app.post('/genero/lst', async (req, res) => {
  const { pesquisar } = req.body;
  const generos = await Genero.find({
    nome: new RegExp(pesquisar, 'i')
  });
  res.render("genero/lst", { generos });
})

//  MÚSICA 

app.get("/musica/lst", async (req, res) => {
  const musicas = await Musica.find();
  res.render("musica/lst", { musicas });
});

app.get("/musica/add", (req, res) => {
  res.render("musica/add");
});

app.post("/musica/add", async (req, res) => {
  const { nome, duracao, artista, anoLancamento } = req.body;

  await Musica.create({
    nome,
    duracao,
    artista,
    anoLancamento
  });

  res.render("musica/addok");
});

//  PLAYLIST 

app.get("/playlist/lst", async (req, res) => {
  const playlist = await Playlist.find();
  res.render("playlist/lst", { playlist });
});

app.get("/playlist/add", (req, res) => {
  res.render("playlist/add");
});

app.post("/playlist/add", async (req, res) => {
  const {
    nome,
    artista,
    musicaMaisOuvida,
    lancamento
  } = req.body;

  await Playlist.create({
    nome,
    artista,
    musicaMaisOuvida,
    lancamento
  });

  res.render("playlist/addok");
});

//  OUTRAS PÁGINAS

app.get("/cadastro", (req, res) => {
  res.render("cadastro");
});

app.post("/cadastro", (req, res) => {
  res.render("cadastrook");
});

app.get("/detalhe", (req, res) => {
  res.render("detalhe");
});

app.get("/lista", (req, res) => {
  res.render("lista");
});

//  EXCLUIR MÚSICA 

app.get("/musica/del/:id", async (req, res) => {
  await Musica.findByIdAndDelete(req.params.id);
  res.redirect("/musica/lst");
});

//  EXCLUIR PLAYLIST 

app.get("/playlist/del/:id", async (req, res) => {
  await Playlist.findByIdAndDelete(req.params.id);
  res.redirect("/playlist/lst");
});




//  EXCLUIR GÊNERO 

app.get("/genero/del/:id", async (req, res) => {
  await Genero.findByIdAndDelete(req.params.id);
  res.redirect("/genero/lst");
});



app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
