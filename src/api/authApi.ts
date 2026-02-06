import api from "./axios";

export const loginApi = (payload: any) => {
  return api.post("/api/v1/auth/login", payload);
};
