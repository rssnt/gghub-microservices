import { useEffect, useState } from "react";

import FavoriteEditor from "../components/FavoriteEditor";
import GameCard from "../components/GameCard";

import { getFavorites } from "../services/favoritesApi";
import { getUser } from "../services/authService";

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  const user = getUser();
  const userId = user?.user_id;
  useEffect(() => {
    async function loadFavorites() {
      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const data = await getFavorites();
        setFavorites(data);
      } catch (error) {
        console.log(error.response?.data);
      } finally {
        setLoading(false);
      }
    }

    loadFavorites();
  }, [userId]);

  function handleRemoved(favoriteId) {
    setFavorites((currentFavorites) =>
      currentFavorites.filter(
        (favorite) => favorite.id !== favoriteId
      )
    );
  }

  function handleUpdated(updatedFavorite) {
    setFavorites((currentFavorites) =>
      currentFavorites.map((favorite) =>
        favorite.id === updatedFavorite.id
          ? updatedFavorite
          : favorite
      )
    );
  }

  if (loading) {
    return <h2>Carregando favoritos...</h2>;
  }

  if (!user) {
    return (
      <h2>
        Faça login para visualizar seus favoritos.
      </h2>
    );
  }

  return (
    <div className="favorites-page">
      <h1>Meus Favoritos</h1>

      {favorites.length === 0 ? (
        <p>
          Você ainda não adicionou nenhum jogo aos favoritos.
        </p>
      ) : (
        <div className="games-grid">
          {favorites.map((favorite) => (
            <div
              className="favorite-item"
              key={favorite.id}
            >
              <GameCard
                game={favorite}
                mode="remove"
                onRemoved={handleRemoved}
              />

              <FavoriteEditor
                favorite={favorite}
                onUpdated={handleUpdated}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
