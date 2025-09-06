import React, { useState } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardContent,
  Box,
} from "@mui/material";
import { useLogger } from "../utils/Logger";
import { nanoid } from "nanoid";

const UrlShortener = () => {
  const [urls, setUrls] = useState([{ longUrl: "", validity: "", shortcode: "" }]);
  const [shortened, setShortened] = useState([]);
  const { log } = useLogger();

  const handleChange = (index, field, value) => {
    const newUrls = [...urls];
    newUrls[index][field] = value;
    setUrls(newUrls);
  };

  const handleAddField = () => {
    if (urls.length < 5) {
      setUrls([...urls, { longUrl: "", validity: "", shortcode: "" }]);
    }
  };

  const handleShorten = () => {
    const results = [];

    urls.forEach(({ longUrl, validity, shortcode }) => {
      if (!longUrl.startsWith("http")) {
        log("Invalid URL entered", "ERROR");
        return;
      }

      const code = shortcode || nanoid(6);
      const expiry = validity
        ? Date.now() + validity * 60000
        : Date.now() + 20 * 60000;

      const record = { longUrl, expiry, clicks: 0 };
      localStorage.setItem(code, JSON.stringify(record));
      log(`Shortened ${longUrl} -> /${code}`);

      results.push({ code, longUrl });
    });

    setShortened(results);
  };

  return (
    <Container>
      <Typography variant="h4" sx={{ mb: 2 }}>
        URL Shortener
      </Typography>

      {urls.map((u, idx) => (
        <Card key={idx} sx={{ mb: 2 }}>
          <CardContent>
            <Grid container spacing={2}>
              <Grid item xs={12} md={5}>
                <TextField
                  label="Long URL"
                  fullWidth
                  value={u.longUrl}
                  onChange={(e) => handleChange(idx, "longUrl", e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  label="Validity (min)"
                  type="number"
                  fullWidth
                  value={u.validity}
                  onChange={(e) => handleChange(idx, "validity", e.target.value)}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField
                  label="Custom Code"
                  fullWidth
                  value={u.shortcode}
                  onChange={(e) => handleChange(idx, "shortcode", e.target.value)}
                />
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      ))}

      <Button onClick={handleAddField} disabled={urls.length >= 5}>
        Add More
      </Button>
      <Button variant="contained" sx={{ ml: 2 }} onClick={handleShorten}>
        Shorten
      </Button>

      {shortened.length > 0 && (
        <Box mt={4}>
          <Typography variant="h6">Generated Links:</Typography>
          {shortened.map((s, i) => (
            <Typography key={i}>
              <strong>{s.longUrl}</strong> →{" "}
              <a
                href={`/${s.code}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                http://localhost:3000/{s.code}
              </a>
            </Typography>
          ))}
        </Box>
      )}
    </Container>
  );
};

export default UrlShortener;
