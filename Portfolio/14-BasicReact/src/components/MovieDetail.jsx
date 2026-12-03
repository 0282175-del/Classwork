import { useState } from "react";

export default function MovieDetail({ movie, comments, onAddComment }) {
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");
  const char = movie.best_character;

  const submit = (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    onAddComment({ name: name.trim(), comment: comment.trim() });
    setName("");
    setComment("");
  };

  return (
    <div className="mt-5">
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          <div className="row align-items-start g-4">
            <div className="col-lg-5 text-center">
              <img src={`/images/${char.image}`} alt={char.name} className="detail-img" />
            </div>
            <div className="col-lg-7">
              <h2>{char.name}</h2>
              <p className="text-primary fw-semibold">{char.affiliation}</p>
              <p>{char.bio}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="mt-4">
        <h4>Comments</h4>
        {comments.length === 0 && <p className="text-muted">No comments yet.</p>}
        {comments.map((c, i) => (
          <div key={i} className="mb-2">
            <h6 className="mb-0">{c.name}</h6>
            <p className="mb-1">{c.comment}</p>
          </div>
        ))}
        <form className="mt-3" onSubmit={submit}>
          <div className="mb-2">
            <input className="form-control" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="mb-2">
            <textarea className="form-control" placeholder="Your comment" rows="3" value={comment} onChange={(e) => setComment(e.target.value)} />
          </div>
          <button className="btn btn-primary" type="submit">Add comment</button>
        </form>
      </div>
    </div>
  );
}
