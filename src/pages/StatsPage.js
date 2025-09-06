import React, { useState, useEffect } from "react";
import { Container, Typography, Card, CardContent } from "@mui/material";

const StatsPage = () => {
  const [stats, setStats] = useState([]);

  useEffect(() => {
    const allKeys = Object.keys(localStorage);
    const data = allKeys.map((key) => {
      try {
        const { longUrl, expiry, clicks } = JSON.parse(localStorage.getItem(key));
        return { code: key, longUrl, expiry, clicks };
      } catch {
        return null;
      }
    }).filter(Boolean);

    setStats(data);
  }, []);

  return (
    <Container>
      <Typography variant="h4" sx={{ mb: 2 }}>
        URL Statistics
      </Typography>

      {stats.length === 0 && <Typography>No data available.</Typography>}

      {stats.map((s, i) => (
        <Card key={i} sx={{ mb: 2 }}>
          <CardContent>
            <Typography><strong>Code:</strong> {s.code}</Typography>
            <Typography><strong>URL:</strong> {s.longUrl}</Typography>
            <Typography><strong>Clicks:</strong> {s.clicks}</Typography>
            <Typography>
              <strong>Expiry:</strong> {new Date(s.expiry).toLocaleString()}
            </Typography>
          </CardContent>
        </Card>
      ))}
    </Container>
  );
};

export default StatsPage;
