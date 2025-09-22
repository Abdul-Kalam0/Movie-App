import server from "./index.js";
import dotenv from "dotenv";
dotenv.config();
import dbInitialization from "./config/db.js";

dbInitialization();

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`Server is listening on PORT: ${PORT}`);
});
