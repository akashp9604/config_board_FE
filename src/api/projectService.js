import axios from "axios";

const BASE_URL = "http://localhost:8082/api/projects"; // change if needed

export const getAllProjects = async () => {
  return axios.get(BASE_URL);
};

export const getProjectById = async (id) => {
  return axios.get(`${BASE_URL}/${id}`);
};

export const createProject = async (project) => {
  return axios.post(BASE_URL, project);
};
