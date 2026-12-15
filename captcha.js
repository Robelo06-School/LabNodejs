// Import FROM package
const express = require("express");
const fetch = require("isomorphic-fetch");

// Load ENV
const { existsSync } = require("node:fs");
const path = require("path");
const app = express();
const envFile = path.join(__dirname, ".env");
if (existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

// Send HTML
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "captcha.html"));
});

// Link CSS
app.get("/index.css", (req, res) => {
  res.sendFile(path.join(__dirname, "index.css"));
});

// parse URLencoded request bodies
app.use(express.urlencoded({ extended: false }));

// submit form function
app.post("/submit", (req, res) => {
  const name = req.body.name;
  // GET site keys
  const response_key = req.body["g-recaptcha-response"];
  const secret_key = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret_key) {
    return res.status(500).json({ error: "RECAPTCHA_SECRET_KEY is not set" });
  }
  if (typeof response_key !== "string" || !response_key.trim()) {
    return res.status(400).json({ error: "Complete the reCAPTCHA before submitting" });
  }
  const url = "https://www.google.com/recaptcha/api/siteverify";

  // post to verify
  fetch(url, {
    method: "post",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret: secret_key, response: response_key }).toString(),
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`reCAPTCHA verification returned HTTP ${response.status}`);
      }
      return response.json();
    })
    .then((google_response) => {

      if (google_response.success == true) {
        return res.send({ response: "Successful" });
      } else {
        return res.send({
          response: "Failed",
          "error-codes": google_response["error-codes"],
        });
      }
    })
    .catch((error) => {
      console.error("reCAPTCHA verification failed:", error);
      return res.status(502).json({ error: "reCAPTCHA verification failed" });
    });
});

// APP on PORT 4000.
const PORT = 4000;
app.listen(PORT, () => console.log(`Server is running at http://localhost:${PORT}`));