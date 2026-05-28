import "dotenv/config";
import express from "express";
import cors from "cors";
import { runDynamicTest } from "./agent";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/run-test", async (req, res) => {
  const { url, steps } = req.body;

  if (!url || !steps || !Array.isArray(steps)) {
    return res.status(400).json({ error: "Nieprawidłowe dane wejściowe" });
  }

  try {
    const result = await runDynamicTest(url, steps);
    res.json(result);
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    res.status(500).json({ error: errorMessage });
  }
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Serwer API działa na porcie ${PORT}`);
});
