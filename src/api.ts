// src/api.ts
import keycloak from "./keycloak";

/**
 * Call an API endpoint with Keycloak token
 * @param url - API endpoint
 * @param options - fetch options
 * @param raw - if true, return full Response instead of parsing JSON
 * @returns response JSON or full Response if raw is true
 */
export async function callApiWithToken<T = any>(
  url: string,
  options: RequestInit & { raw?: boolean } = {}
): Promise<T | Response> {
  if (!keycloak.token) {
    throw new Error("No Keycloak token found. User may not be authenticated.");
  }

  const headers = {
    ...options.headers,
    Authorization: `Bearer ${keycloak.token}`,
    "Content-Type": "application/json",
  };

  const response = await fetch(url, { ...options, headers });

  if (options.raw) {
    // Return the raw response so component can handle status codes
    return response;
  }

  if (!response.ok) {
    throw new Error(
      `API request failed with status ${response.status}: ${response.statusText}`
    );
  }

  // If response body is empty (e.g., 204), return null
  const text = await response.text();
  return text ? JSON.parse(text) : null;
}
