import conexao from "../config/conexao.js";

const PlaymusicaSchema = new conexao.Schema({
  nome: String,
  duracao:String,
  artista:String,
  anoLancamento:Number
});

const Playmusica = conexao.model("Playmusica", PlaymusicaSchema);

export default Playmusica;