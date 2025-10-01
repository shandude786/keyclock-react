import React, { useEffect } from "react";
import { useKeycloak } from "@react-keycloak/web";
import MyComponent from "./MyComponent ";

const App: React.FC = () => {
  const { keycloak, initialized } = useKeycloak();

  // Save tokens whenever they change
  useEffect(() => {
    if (initialized && keycloak.authenticated) {
      localStorage.setItem("kc_token", keycloak.token || "");
      localStorage.setItem("kc_refreshToken", keycloak.refreshToken || "");
    }
  }, [initialized, keycloak]);

  // Smarter background refresh
  useEffect(() => {
    if (initialized && keycloak.authenticated) {
      const scheduleRefresh = () => {
        if (!keycloak.tokenParsed?.exp) return;

        const expiresIn = keycloak.tokenParsed.exp * 1000 - Date.now();
        const refreshTime = expiresIn - 30000; // refresh 30s before expiry

        return setTimeout(() => {
          keycloak
            .updateToken(30)
            .then((refreshed) => {
              if (refreshed) {
                console.log("✅ Token refreshed");
                localStorage.setItem("kc_token", keycloak.token || "");
                localStorage.setItem(
                  "kc_refreshToken",
                  keycloak.refreshToken || ""
                );
              }
              scheduleRefresh(); // schedule next
            })
            .catch(() => {
              console.log("❌ Refresh failed → logging out");
              keycloak.logout();
            });
        }, Math.max(refreshTime, 5000));
      };

      const timer = scheduleRefresh();
      return () => clearTimeout(timer);
    }
  }, [initialized, keycloak]);

  if (!initialized) {
    return <div>Loading...</div>;
  }

  if (!keycloak.authenticated) {
    keycloak.login();
    return <div>Redirecting...</div>;
  }

  return (
    <div>
      <h1>Welcome, {keycloak.tokenParsed?.preferred_username}</h1>
      <MyComponent/>
      <button
        onClick={() => {
          localStorage.removeItem("kc_token");
          localStorage.removeItem("kc_refreshToken");

          keycloak.logout({
            redirectUri: window.location.origin, // must match allowed URIs
          });
        }}
      >
        Logout
      </button>
    </div>
  );
};

export default App;
