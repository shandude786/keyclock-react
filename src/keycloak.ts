// src/keycloak.ts
import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: import.meta.env.VITE_KEY_CLOCK_URL, // Keycloak base URL
  realm: import.meta.env.VITE_REALME, // Your realm name
  clientId: import.meta.env.VITE_CLIENT_ID, // Client ID from Keycloak
});

// Try loading tokens from localStorage
const storedToken = localStorage.getItem("kc_token");
const storedRefreshToken = localStorage.getItem("kc_refreshToken");

if (storedToken && storedRefreshToken) {
  keycloak.token = storedToken;
  keycloak.refreshToken = storedRefreshToken;
}

export default keycloak;
