import axios from "axios";

const baseUrl = process.env.REACT_APP_BASEURL;

// Get token from localStorage
const getAuthHeader = () => {
  const userData = JSON.parse(localStorage.getItem("todoapp") || "null");
  const token = userData?.token;
  return { Authorization: `Bearer ${token}` };
};

const createTodo = (data) => {
  return axios.post(`${baseUrl}/todo/create`, data, {
    headers: getAuthHeader(),
  });
};

// ✅ No userId needed
const getAllTodo = () => {
  return axios.get(`${baseUrl}/todo/user`, { headers: getAuthHeader() });
};

// TodoServices.js
const updateTodo = (id, data) => {
  return axios.patch(`${baseUrl}/todo/update/${id}`, data, {
    headers: getAuthHeader(),
  });
};

const deleteTodo = (id) => {
  return axios.delete(`${baseUrl}/todo/delete/${id}`, {
    headers: getAuthHeader(),
  });
};

const TodoServices = { createTodo, getAllTodo, updateTodo, deleteTodo };
export default TodoServices;
