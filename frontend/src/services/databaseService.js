import axios from "axios";

const API = "http://localhost:5000/api/database";

export const connectDatabase = async (data, token) => {
  return axios.post(`${API}/connect`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const testConnection = async (token) => {
  return axios.get(`${API}/test`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getSchema = async (token) => {
  return axios.get(`${API}/schema`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const askDatabase = async (question, token) => {
  return axios.post(
    `${API}/ask`,
    { question },
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );
};

export const getDatabases = async (token) => {
  return axios.get(API, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};

export const getHistory = async (token) => {
  return axios.get(`${API}/history`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};