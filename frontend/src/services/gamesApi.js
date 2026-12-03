const API_URL = "https://www.freetogame.com/api";

export async function getGames() {
  const response = await fetch(`${API_URL}/games`);

  if (!response.ok) {
    throw new Error("Erro ao buscar jogos.");
  }

  return response.json();
}

export async function getGameById(id) {
  const response = await fetch(`${API_URL}/game?id=${id}`);

  if (!response.ok) {
    throw new Error("Erro ao buscar detalhes do jogo.");
  }

  return response.json();
}