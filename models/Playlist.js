import conexao from "../config/conexao.js";

const PlaylistSchema = new conexao.Schema({
  nome: String
});

const Playlist = conexao.model("Playlist", PlaylistSchema);

export default Playlist;