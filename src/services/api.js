import axios from "axios";

const API = axios.create({
  baseURL: "https://fake-currency-detector-1.onrender.com"
});

export default API;