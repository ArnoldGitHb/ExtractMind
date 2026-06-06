import axios from "axios";

const API_URL = "http://127.0.0.1:8000";

export const extractPDF = async (file, rules) => {
  const formData = new FormData();

  formData.append("file", file);
  formData.append("rules", JSON.stringify(rules));

  const response = await axios.post(`${API_URL}/extract/`, formData);

  return response.data;
};