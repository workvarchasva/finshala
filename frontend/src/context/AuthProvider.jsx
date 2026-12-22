import { useCallback, useEffect, useState } from "react";
import { authApi } from "@/api/client";
import AuthContext from "@/context/auth-context";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    let active = true;

    authApi
      .currentUser({ signal: controller.signal })
      .then(({ user: currentUser }) => {
        if (active) setUser(currentUser);
      })
      .catch((error) => {
        if (active && error.name !== "AbortError" && error.statusCode === 401) {
          setUser(null);
        }
      })
      .finally(() => {
        if (active) setReady(true);
      });

    return () => {
      active = false;
      controller.abort();
    };
  }, []);

  const login = useCallback(async (credentials) => {
    const { user: signedInUser } = await authApi.login(credentials);
    setUser(signedInUser);
    return signedInUser;
  }, []);

  const register = useCallback(async (details) => {
    const { user: registeredUser } = await authApi.register(details);
    setUser(registeredUser);
    return registeredUser;
  }, []);

  const logout = useCallback(async () => {
    await authApi.logout();
    setUser(null);
  }, []);

  return <AuthContext value={{ user, ready, login, register, logout }}>{children}</AuthContext>;
}
