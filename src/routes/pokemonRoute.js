import { Router } from "express";
import { getPokemon } from "../controller/pokemonController.js";

const pokemonRouter = Router();

pokemonRouter.get("/:name", getPokemon);

export default pokemonRouter;
