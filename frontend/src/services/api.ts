import axios from "axios";

export const API_URL = "http://localhost:3001/api";

export const workflowAPI = {
  list: () => axios.get(`${API_URL}/workflows`),
  get: (id: string) => axios.get(`${API_URL}/workflows/${id}`),
  create: (data: any) => axios.post(`${API_URL}/workflows`, data),
  update: (id: string, data: any) => axios.put(`${API_URL}/workflows/${id}`, data),
  remove: (id: string) => axios.delete(`${API_URL}/workflows/${id}`)
};

export const executionAPI = {
  run: (workflowId: string) => axios.post(`${API_URL}/executions/run/${workflowId}`),
  get: (executionId: string) => axios.get(`${API_URL}/executions/${executionId}`),
  listByWorkflow: (workflowId: string) => axios.get(`${API_URL}/executions/workflow/${workflowId}`)
};
