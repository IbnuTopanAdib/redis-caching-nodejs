import express from "express";
import { PORT } from "./config/env.js";
import pokemonRouter from "./routes/pokemonRoute.js";

const app = express();

app.use(express.json());
app.use('/pokemon',pokemonRouter);

app.get('/', (req, res)=> {
    res.send("api berjalan")
})

app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
