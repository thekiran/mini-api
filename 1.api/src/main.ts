import express from "express";
import { router } from "./router/index";

const app = express();// Create Express app
const PORT = process.env.PORT || 3000;// Default port 3000

app.use(express.json());
app.use(router);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`http://localhost:${PORT}/health`);
  
});     


