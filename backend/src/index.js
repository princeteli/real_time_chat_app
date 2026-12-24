import express from "express";
import "dotenv/config"
const app = express();


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT} and located at http://localhost:${PORT}`);
});