import { createContext, useContext, useEffect, useState } from "react";
import {
  getSession,
  signUp as localSignUp,
  signIn as localSignIn,
  signOut as localSignOut,
} from "../utils/localAuth";

const AuthContext = createContext(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setUser(getSession());
    setLoading(false);
  }, []);

  const signUp = async (name, email, password) => {
    const sessionUser = localSignUp(name, email, password);
    setUser(sessionUser);
    return sessionUser;
  };

  const signIn = async (email, password) => {
    const sessionUser = localSignIn(email, password);
    setUser(sessionUser);
    return sessionUser;
  };

  const logOut = () => {
    localSignOut();
    setUser(null);
  };

  const value = {
    user,
    loading,
    signUp,
    signIn,
    logOut,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
};
