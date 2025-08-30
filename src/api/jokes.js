import axiosInstance from "./axiosInstance";

export const getJokes = async () => {
  return axiosInstance.get("/jokes").then((res) => res.data);
};
