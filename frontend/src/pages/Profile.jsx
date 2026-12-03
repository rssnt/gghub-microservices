import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getUser } from "../services/authService";
import { getFavorites } from "../services/favoritesApi";

function Profile() {
  const [favoriteCount, setFavoriteCount] = useState(0);
  const [loading, setLoading] = useState(true);

  const user = getUser();
  const userId = user?.user_id;
  useEffect(() => {
    async function loadProfile() {
      if (!userId) {
        setLoading(false);
        return;
      }

      try {
        const favorites = await getFavorites();
        setFavoriteCount(favorites.length);
      } catch (error) {
        console.log(error.response?.data);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [userId]);

  if (!user) {
    return (
      <div className="profile-message">
        <h1>Perfil</h1>

        <p>Faça login para visualizar seu perfil.</p>

        <Link to="/login" className="profile-link">
          Ir para o login
        </Link>
      </div>
    );
  }

  if (loading) {
    return <h2>Carregando perfil...</h2>;
  }

  return (
    <div className="profile-page">
      <section className="profile-card">
        <div className="profile-avatar">
          {user.username.charAt(0).toUpperCase()}
        </div>

        <h1>{user.username}</h1>

        <p className="profile-email">
          {user.email || "E-mail não carregado"}
        </p>

        <div className="profile-statistics">
          <div className="profile-stat">
            <strong>{favoriteCount}</strong>
            <span>Jogos favoritos</span>
          </div>
        </div>

        <Link to="/favorites" className="profile-link">
          Ver meus favoritos
        </Link>
      </section>
    </div>
  );
}

export default Profile;
