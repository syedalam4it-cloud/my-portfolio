const express = require("express");
const cors = require("cors");
const servicesRoute = require("./routes/services");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/services", servicesRoute);

app.listen(5000, () => console.log("Backend running on http://localhost:5000"));
