const bodyParser = require("body-parser");
const { configViewEngine } = require("./config/viewEngine");
const { connectDB } = require("./config/configdb");

let app = express();

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
configViewEngine(app);
initWebRoutes(app);
connectDB();

let port = process.env.PORT || 6969;
app.listen(port, () => {
  console.log("Backend nodejs is running on the port: " + port);
});
