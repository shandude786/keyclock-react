import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ReactKeycloakProvider } from "@react-keycloak/web";
import keycloak from "./keycloak.ts";

createRoot(document.getElementById("root")!).render(
  <ReactKeycloakProvider
    authClient={keycloak}
    initOptions={{
      onLoad: "check-sso", // don't force login if tokens exist
      silentCheckSsoRedirectUri:
        window.location.origin + "/silent-check-sso.html",
      checkLoginIframe: false, // keeps session in sync
    }}
    autoRefreshToken={false} // enables silent refresh
  >
    <App />
  </ReactKeycloakProvider>
);
