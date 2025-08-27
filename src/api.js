import axios from 'axios';
const BASE_URL = 'http://localhost:5199/api/Property';

export async function fetchProperties() {
  const { data } = await axios.get(BASE_URL);
  return data;
}

export async function fetchPropertyDetails(id) {
  const { data } = await axios.get(`${BASE_URL}/${id}/details`);
  return data;
}
