import React, { useEffect, useState } from "react";
import { callApiWithToken } from "./api";

const MyComponent: React.FC = () => {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [noData, setNoData] = useState<boolean>(false);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setNoData(false);

    callApiWithToken(`${import.meta.env.VITE_API_URL}/api/portfolio/all`, {
      raw: true,
    })
      .then(async (res: Response) => {
        if (res.status === 200) {
          const text = await res.text();
          if (text) {
            setData(JSON.parse(text));
          } else {
            setNoData(true);
          }
        } else if (res.status === 204) {
          setNoData(true);
        } else {
          throw new Error(`Unexpected status code: ${res.status}`);
        }
      })
      .catch((err) => {
        console.error("API error:", err);
        setError(err instanceof Error ? err.message : "Unknown error");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) return <div>Loading API...</div>;
  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;
  if (noData) return <div>No data available.</div>;

  return (
    <div>
      <h2>API Data:</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  );
};

export default MyComponent;
