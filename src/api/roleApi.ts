import api from "./axios";

export const getRoleAccessApi = (roleId: string) => {
  return api.get(`/api/v1/roles/access/${roleId}`);
};
