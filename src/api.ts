import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
});

export const getUsers = () => api.get("/users").then(res => res.data);

export const getPosts = (userId:any) =>
  api.get(`/posts?userId=${userId}`).then(res => res.data);

export const getComments = (postId:any) =>
  api.get(`/comments?postId=${postId}`).then(res => res.data);