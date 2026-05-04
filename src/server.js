import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import initWebRoutes from "./route/web";
import { configViewEngine } from "./config/viewEngine";
import { connectDB } from "./config/configdb";

dotenv.config();

let app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
configViewEngine(app);
initWebRoutes(app);
connectDB();

let port = process.env.PORT || 8080;
app.listen(port, () => {
  console.log("Backend nodejs is running on the port: " + port);
});
