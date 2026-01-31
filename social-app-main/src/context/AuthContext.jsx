import React, { createContext, useEffect, useState } from "react";
import { getLoggedUserData } from "../services/authServices";

export const authContext = createContext();

export default function AuthContextProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("userToken"));
  const [userData, setUserData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const getUserData = async () => {
    if (!token) return;
    setIsLoading(true);
    try {
      const { data } = await getLoggedUserData();
      setUserData(data.user);
    } catch (error) {
      console.error("Error fetching user data:", error);
      setUserData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getUserData();
  }, [token]);

  return (
    <authContext.Provider value={{ token, setToken, userData, isLoading }}>
      {children}
    </authContext.Provider>
  );
}
