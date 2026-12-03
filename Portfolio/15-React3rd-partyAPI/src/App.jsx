import { Container, Navbar } from "react-bootstrap";
import { Link, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import MoviePage from "./pages/MoviePage";

export default function App() {
  return (
    <>
      <Navbar bg="dark" variant="dark" className="mb-4">
        <Container>
          <Navbar.Brand as={Link} to="/">Star Wars Fandom</Navbar.Brand>
        </Container>
      </Navbar>
      <Container className="pb-4">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/movie/:episode" element={<MoviePage />} />
        </Routes>
      </Container>
    </>
  );
}
