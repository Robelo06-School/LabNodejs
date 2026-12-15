# LabNodejs

## Gemini example

Use Node.js 22 or later. Set `GEMINI_API_KEY` in your environment or in a
`.env` file next to `geminiai.js`, then run:

```powershell
node geminiai.js
```

Keep the API key private; `.env` is ignored by Git.

## CAPTCHA example

Create a reCAPTCHA v2 "I'm not a robot" checkbox key pair and allow
`localhost` in its domain settings. Put the site key in the `data-sitekey`
attribute in `captcha.html`. Set the matching secret in `.env` next to
`captcha.js` or in your environment; do not put it in the source code or share
it. An existing environment variable takes precedence over `.env`.

```powershell
node captcha.js
```

Open http://localhost:4000/ (not HTTPS). Restart the server after changing its
code or environment.