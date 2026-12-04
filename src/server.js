import app from "./app.js";
import config from "./config/config.js";
import { connectDB } from "./config/database.js";

await connectDB();
app.listen(config.port, () => {
  console.log("servidor levantado en el puerto: " + config.port);
});
