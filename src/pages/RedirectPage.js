import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

const RedirectPage = () => {
  const { shortCode } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    const record = localStorage.getItem(shortCode);
    if (record) {
      const { longUrl, expiry, clicks } = JSON.parse(record);
      if (Date.now() < expiry) {
        localStorage.setItem(
          shortCode,
          JSON.stringify({ longUrl, expiry, clicks: clicks + 1 })
        );
        window.location.href = longUrl;
      } else {
        alert("Link expired!");
        navigate("/");
      }
    } else {
      alert("Invalid link!");
      navigate("/");
    }
  }, [shortCode, navigate]);

  return <p>Redirecting...</p>;
};

export default RedirectPage;
