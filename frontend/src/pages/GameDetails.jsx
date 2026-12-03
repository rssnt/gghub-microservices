import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getGameById } from "../services/gamesApi";

function GameDetails() {
  const { id } = useParams();

  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadGame() {
      try {
        const data = await getGameById(id);
        setGame(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadGame();
  }, [id]);

  if (loading) {
    return <h2>Carregando...</h2>;
  }

  if (!game) {
    return <h2>Jogo não encontrado.</h2>;
  }

  return (
    <div className="game-details">

      <img
        src={game.thumbnail}
        alt={game.title}
        className="details-image"
      />

      <div className="details-info">

        <h1>{game.title}</h1>

        <p>{game.short_description}</p>

        <p><strong>🎮 Gênero:</strong> {game.genre}</p>

        <p><strong>💻 Plataforma:</strong> {game.platform}</p>

        <p><strong>🏢 Publisher:</strong> {game.publisher}</p>

        <p><strong>👨‍💻 Desenvolvedor:</strong> {game.developer}</p>

        <p><strong>📅 Lançamento:</strong> {game.release_date}</p>

        <button>
          ⭐ Adicionar aos favoritos
        </button>

      </div>

    </div>
  );
}

export default GameDetails;