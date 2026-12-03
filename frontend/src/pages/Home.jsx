import { useEffect, useState } from "react";
import { getGames } from "../services/gamesApi";
import GameCard from "../components/GameCard";

function Home() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  useEffect(() => {
    async function loadGames() {
      try {
        const data = await getGames();

        setGames(data.slice(0, 12));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadGames();
  }, []);

  if (loading) {
    return <h2>Carregando jogos...</h2>;
  }
  
  const filteredGames = games.filter((game) =>
    game.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
  <div className="home">
    <section className="hero">
      <h1>Bem-vindo ao GGHub</h1>

      <p>
        Descubra jogos gratuitos para PC e navegador.
      </p>

      <input
        type="text"
        placeholder="🔍 Pesquisar jogos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
    </section>

    <h2>Jogos em destaque</h2>

    {filteredGames.length === 0 ? (
      <p>Nenhum jogo encontrado.</p>
    ) : (
      <div className="games-grid">
        {filteredGames.map((game) => (
          <GameCard key={game.id} game={game} />
        ))}
      </div>
    )}
  </div>
);
}

export default Home;