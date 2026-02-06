import { createContext, useContext, useEffect, useState } from "react";
import { getAuth } from "../utils/storage";

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: any) => {
  const [auth, setAuth] = useState<any>(null);

  useEffect(() => {
    const data = getAuth();
    setAuth(data);
  }, []);

  return (
    <AuthContext.Provider value={{ auth, setAuth }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
