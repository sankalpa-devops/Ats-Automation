import axios from "axios";

const API_BASE = "http://localhost:8000"; // change if deployed

export const fetchCandidates = async (job, status, search) => {
  const response = await axios.get(`${API_BASE}/candidates`, {
    params: {
      job,
      status,
      search,
    },
  });

  return response.data;
};