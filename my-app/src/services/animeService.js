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


export const  getAllAnime = async (page = 1) => {
  const res = await axios.get(`${BASE_URL}/anime?page=${page}`);
  console.log(res.data);
  return res.data.data;
}
export const postAnime = async (anime) => {
  const res = await axios.post(`${BASE_URL}/anime`, anime);
  console.log(res.data);
  return res.data;
}