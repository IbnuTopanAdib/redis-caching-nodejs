import axios from "axios";
import redis from "../config/redisClient.js";

const CACHE_TTL = Number(process.env.CACHE_TTL) || 60;

export async function getPokemonByName(pokemonName) {
  const cacheKey = `pokemon:${pokemonName.toLowerCase()}`;

  const cached = await redis.get(cacheKey);
  if (cached) {
    console.log(`📦 Data ${pokemonName} dari cache`);
    return {
      data: JSON.parse(cached),
      status: 200,
      source: "cache",
    };
  }
  const { data, status } = await axios.get(
    `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
  );

  console.log(`Data ${data} dari API eksternal`);

  await redis.setex(cacheKey, CACHE_TTL, JSON.stringify(data));

  return {
    data,
    status,
    source: "api",
  };
}
