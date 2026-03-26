import axios from "axios";

const BASE_URL = "https://api.jikan.moe/v4";

export const searchAnime = async (query) => {
  const res = await axios.get(`${BASE_URL}/anime?q=${query}`);
  console.log(res);
  return res.data.data;
};

export const getAnimeById = async (id) => {
  const res = await axios.get(`${BASE_URL}/anime/${id}/full`);
  console.log(res.data);
  return res.data.data;
};
