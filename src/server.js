import app from "./app.js";
import "dotenv/config";
import connectDB from "./config/db.js";

const PORT = process.env.PORT || 4000;

//connect to DB before starting server
connectDB();

app.listen(PORT, () => {
  console.log(`🚀 server running on http://localhost:${PORT}`);
});
