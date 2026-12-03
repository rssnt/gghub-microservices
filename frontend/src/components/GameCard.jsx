import { Link } from "react-router-dom";

import {
  addFavorite,
  removeFavorite,
} from "../services/favoritesApi";

import { getUser } from "../services/authService";


function GameCard({
  game,
  mode = "favorite",
  onRemoved,
}) {
  // Na Home, o ID está em "id".
  // Nos favoritos, o ID do jogo está em "game_id".
  const gameId = game.game_id || game.id;

  const gameTitle =
    game.game_title || game.title;

  // Quando o objeto veio do Django,
  // game.id é o ID do registro Favorite.
  const favoriteId =
    game.game_id ? game.id : null;

  const platform =
    game.platform === "PC (Windows)"
      ? "💻 PC"
      : game.platform;

  async function handleFavorite() {
    const user = getUser();

    if (!user) {
      alert("Faça login para favoritar.");
      return;
    }

    try {
      const response = await addFavorite({
        game_id: gameId,
        game_title: gameTitle,
        thumbnail: game.thumbnail,
        genre: game.genre,
        platform: game.platform,
      });

      alert(response.message);
    } catch (error) {
      console.log(error.response?.data);

      if (
        error.response?.data?.non_field_errors
      ) {
        alert(
          "⭐ Este jogo já está nos seus favoritos!"
        );
      } else {
        alert("Erro ao favoritar.");
      }
    }
  }

  async function handleRemove() {
    if (!favoriteId) {
      alert("Não foi possível identificar o favorito.");
      return;
    }

    try {
      const response =
        await removeFavorite(favoriteId);

      alert(response.message);

      if (onRemoved) {
        onRemoved(favoriteId);
      }
    } catch (error) {
      console.log(error.response?.data);
      alert("Erro ao remover favorito.");
    }
  }

  return (
    <div className="game-card">
      <Link
        to={`/game/${gameId}`}
        className="game-link"
      >
        <img
          src={game.thumbnail}
          alt={gameTitle}
        />

        <div className="game-info">
          <h3>{gameTitle}</h3>

          <p>🎮 {game.genre}</p>

          <span>{platform}</span>
        </div>
      </Link>

      {mode === "remove" ? (
        <button onClick={handleRemove}>
          🗑 Remover dos favoritos
        </button>
      ) : (
        <button onClick={handleFavorite}>
          ⭐ Favoritar
        </button>
      )}
    </div>
  );
}

export default GameCard;
