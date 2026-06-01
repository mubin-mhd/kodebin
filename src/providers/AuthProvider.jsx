import { AuthContext, useProvideAuth } from "@hooks/useAuth";

export function AuthProvider({ children }) {
  const auth = useProvideAuth();

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
}
