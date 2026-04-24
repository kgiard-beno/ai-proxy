import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const SECRET_PATH = process.env.SECRET_PATH;
const TARGET_API = "https://api.openai.com/v1";

app.all(`/${SECRET_PATH}/*`, async (req, res) => {
  try {
    const targetUrl = TARGET_API + req.path.replace(`/${SECRET_PATH}`, "");

    const response = await fetch(targetUrl, {
      method: req.method,
      headers: {
        ...req.headers,
        host: undefined,
      },
      body: ["GET", "HEAD"].includes(req.method)
        ? undefined
        : JSON.stringify(req.body),
    });

    const data = await response.text();
    res.status(response.status).send(data);
  } catch (err) {
    res.status(500).send("Proxy error");
  }
});

app.use((req, res) => {
  res.status(403).send("Forbidden");
});

app.listen(3000, () => {
  console.log("Proxy running");
});