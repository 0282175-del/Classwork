import { useMemo, useState } from "react";
import sw from "./data";
import MovieCard from "./components/MovieCard";
import MovieDetail from "./components/MovieDetail";

const goodAffiliations = new Set(["Jedi", "Rebellion"]);

export default function App() {
  const movies = useMemo(() => sw, []);
  const [selected, setSelected] = useState(null);
  const [likes, setLikes] = useState(() => Object.fromEntries(movies.map((m) => [m.episode, 0])));
  const [dislikes, setDislikes] = useState(() => Object.fromEntries(movies.map((m) => [m.episode, 0])));
  const [comments, setComments] = useState(() => Object.fromEntries(movies.map((m) => [m.episode, []])));

  const addComment = (episode, comment) => {
    setComments((prev) => ({ ...prev, [episode]: [...prev[episode], comment] }));
  };

  return (
    <div className="container py-4">
      <h1 className="mb-4 text-center">Star Wars Fandom</h1>
      <div className="row g-4">
        {movies.map((movie) => (
          <div className="col-12 col-md-6 col-lg-4" key={movie.episode}>
            <MovieCard
              movie={movie}
              good={goodAffiliations.has(movie.best_character.affiliation)}
              likes={likes[movie.episode]}
              dislikes={dislikes[movie.episode]}
              onMore={() => setSelected(movie.episode)}
              onLike={() => setLikes((p) => ({ ...p, [movie.episode]: p[movie.episode] + 1 }))}
              onDislike={() => setDislikes((p) => ({ ...p, [movie.episode]: p[movie.episode] + 1 }))}
            />
          </div>
        ))}
      </div>
      {selected && (
        <MovieDetail
          movie={movies.find((m) => m.episode === selected)}
          comments={comments[selected]}
          onAddComment={(comment) => addComment(selected, comment)}
        />
      )}
    </div>
  );
}
