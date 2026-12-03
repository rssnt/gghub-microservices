import { useState } from "react";

import {
  updateFavorite,
} from "../services/favoritesApi";


function FavoriteEditor({
  favorite,
  onUpdated,
}) {
  const [rating, setRating] = useState(
    favorite.rating || 0
  );

  const [comment, setComment] = useState(
    favorite.comment || ""
  );

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      const data = await updateFavorite(
        favorite.id,
        {
          rating: Number(rating),
          comment,
        }
      );

      alert(data.message);

      if (onUpdated) {
        onUpdated(data.favorite);
      }
    } catch (error) {
      console.log(error.response?.data);

      alert(
        "Erro ao salvar a avaliação."
      );
    }
  }

  return (
    <form
      className="favorite-editor"
      onSubmit={handleSubmit}
    >
      <label>
        Minha nota
      </label>

      <select
        value={rating}
        onChange={(event) =>
          setRating(event.target.value)
        }
      >
        <option value="0">
          Sem nota
        </option>

        <option value="1">
          ⭐ 1
        </option>

        <option value="2">
          ⭐⭐ 2
        </option>

        <option value="3">
          ⭐⭐⭐ 3
        </option>

        <option value="4">
          ⭐⭐⭐⭐ 4
        </option>

        <option value="5">
          ⭐⭐⭐⭐⭐ 5
        </option>
      </select>

      <label>
        Meu comentário
      </label>

      <textarea
        maxLength="500"
        placeholder="Escreva sua opinião sobre o jogo..."
        value={comment}
        onChange={(event) =>
          setComment(event.target.value)
        }
      />

      <button type="submit">
        Salvar avaliação
      </button>
    </form>
  );
}

export default FavoriteEditor;