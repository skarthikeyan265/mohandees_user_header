export const getAuth = () => {
  const data = localStorage.getItem("auth");
  return data ? JSON.parse(data) : null;
};

export const setAuth = (data: any) => {
  localStorage.setItem("auth", JSON.stringify(data));
};

export const getToken = () => {
  const auth = getAuth();
  return auth?.token?.accessToken || "";
};
