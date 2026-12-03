import { useEffect, useState } from "react";
import { Alert, Button, Card, Col, Form, Row, Spinner } from "react-bootstrap";
import { Link, useParams } from "react-router-dom";

export default function MoviePage() {
  const { episode } = useParams();
  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [name, setName] = useState("");
  const [comment, setComment] = useState("");

  const load = () => {
    setLoading(true);
    fetch(`/api/movies/${episode}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to load movie");
        return res.json();
      })
      .then((data) => setMovie(data))
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  };

  useEffect(load, [episode]);

  const submitComment = async (e) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;
    const res = await fetch(`/api/movies/${episode}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name.trim(), comment: comment.trim() }),
    });
    if (!res.ok) return;
    const created = await res.json();
    setMovie((prev) => ({ ...prev, comments: [...prev.comments, created] }));
    setName("");
    setComment("");
  };

  if (loading) return <div className="text-center py-5"><Spinner animation="border" /></div>;
  if (error) return <Alert variant="danger">{error}</Alert>;
  if (!movie) return null;

  const char = movie.best_character;
  return (
    <>
      <Button as={Link} to="/" variant="outline-secondary" className="mb-3">Back</Button>
      <Card className="border-0 shadow-sm">
        <Card.Body className="p-4">
          <Row className="g-4 align-items-start">
            <Col lg={5} className="text-center">
              <img src={`/images/${char.image}`} alt={char.name} className="detail-img" />
            </Col>
            <Col lg={7}>
              <h2>{char.name}</h2>
              <p className="text-primary fw-semibold">{char.affiliation}</p>
              <p>{char.bio}</p>
              <p className="text-muted mb-0">{movie.title} ({movie.year}) · 👍 {movie.likes} · 👎 {movie.dislikes}</p>
            </Col>
          </Row>
        </Card.Body>
      </Card>

      <div className="mt-4">
        <h4>Comments</h4>
        {movie.comments.length === 0 && <p className="text-muted">No comments yet.</p>}
        {movie.comments.map((c) => (
          <div key={c._id} className="mb-2">
            <h6 className="mb-0">{c.name}</h6>
            <p className="mb-1">{c.comment}</p>
          </div>
        ))}
        <Form className="mt-3" onSubmit={submitComment}>
          <Form.Group className="mb-2">
            <Form.Control placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
          </Form.Group>
          <Form.Group className="mb-2">
            <Form.Control as="textarea" rows={3} placeholder="Your comment" value={comment} onChange={(e) => setComment(e.target.value)} />
          </Form.Group>
          <Button type="submit">Add comment</Button>
        </Form>
      </div>
    </>
  );
}
