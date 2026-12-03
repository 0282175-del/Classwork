import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { sw } from "./data.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;
const mongoUrl = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/sw_fandom";

app.use(cors());
app.use(express.json());

const commentSchema = new mongoose.Schema({
  episode: { type: String, required: true },
  name: { type: String, required: true },
  comment: { type: String, required: true },
}, { timestamps: true });

const movieStateSchema = new mongoose.Schema({
  episode: { type: String, required: true, unique: true },
  likes: { type: Number, default: 0 },
  dislikes: { type: Number, default: 0 },
});

const Comment = mongoose.model("Comment", commentSchema);
const MovieState = mongoose.model("MovieState", movieStateSchema);

async function ensureMovieStates() {
  for (const movie of sw) {
    await MovieState.findOneAndUpdate(
      { episode: movie.episode },
      { $setOnInsert: { episode: movie.episode, likes: 0, dislikes: 0 } },
      { upsert: true }
    );
  }
}

app.get("/api/movies", async (_req, res) => {
  const states = await MovieState.find();
  const stateMap = Object.fromEntries(states.map((s) => [s.episode, s]));
  res.json(sw.map((m) => ({
    ...m,
    likes: stateMap[m.episode]?.likes || 0,
    dislikes: stateMap[m.episode]?.dislikes || 0,
  })));
});

app.get("/api/movies/:episode", async (req, res) => {
  const movie = sw.find((m) => m.episode === req.params.episode);
  if (!movie) return res.status(404).json({ error: "Movie not found" });
  const state = await MovieState.findOne({ episode: movie.episode });
  const comments = await Comment.find({ episode: movie.episode }).sort({ createdAt: 1 });
  res.json({
    ...movie,
    likes: state?.likes || 0,
    dislikes: state?.dislikes || 0,
    comments,
  });
});

app.post("/api/movies/:episode/like", async (req, res) => {
  const movie = sw.find((m) => m.episode === req.params.episode);
  if (!movie) return res.status(404).json({ error: "Movie not found" });
  const state = await MovieState.findOneAndUpdate(
    { episode: movie.episode },
    { $inc: { likes: 1 } },
    { new: true, upsert: true }
  );
  res.json({ likes: state.likes, dislikes: state.dislikes });
});

app.post("/api/movies/:episode/dislike", async (req, res) => {
  const movie = sw.find((m) => m.episode === req.params.episode);
  if (!movie) return res.status(404).json({ error: "Movie not found" });
  const state = await MovieState.findOneAndUpdate(
    { episode: movie.episode },
    { $inc: { dislikes: 1 } },
    { new: true, upsert: true }
  );
  res.json({ likes: state.likes, dislikes: state.dislikes });
});

app.post("/api/movies/:episode/comments", async (req, res) => {
  const movie = sw.find((m) => m.episode === req.params.episode);
  if (!movie) return res.status(404).json({ error: "Movie not found" });
  const name = (req.body.name || "").trim();
  const comment = (req.body.comment || "").trim();
  if (!name || !comment) return res.status(400).json({ error: "Name and comment are required" });
  const created = await Comment.create({ episode: movie.episode, name, comment });
  res.status(201).json(created);
});

mongoose.connect(mongoUrl)
  .then(async () => {
    await ensureMovieStates();
    app.listen(port, () => console.log(`Server running on http://localhost:${port}`));
  })
  .catch((err) => {
    console.error("Mongo connection error", err);
    process.exit(1);
  });
