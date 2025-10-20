import { getPokemonByName } from "../service/pokemonService.js";

export async function getPokemon(req, res) {
  try {
    const { name } = req.params;

    const { data, status } = await getPokemonByName(name);

    return res.status(status).json({
      source: "api or cache",
      data,
    });
  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message,
    });
  }
}
