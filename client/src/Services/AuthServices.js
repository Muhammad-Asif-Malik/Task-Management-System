import axios from "axios";

const baseUrl = process.env.REACT_APP_BASEURL;

const registerUser = (data) => {
  return axios.post(`${baseUrl}/user/register`, data);
};

const loginUser = (data) => {
  // <-- fix function name
  return axios.post(`${baseUrl}/user/login`, data);
};

const AuthServices = { registerUser, loginUser };

export default AuthServices;
