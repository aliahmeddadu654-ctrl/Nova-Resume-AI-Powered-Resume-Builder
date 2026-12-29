require("dotenv").config();
const express = require("express");
const { connect } = require("./config/db");
const { bootstrap } = require("nova-core");

const app = express();
app.use(express.json());
app.use("/api/user", require("./routes/user.routes"));
app.use("/api/resume", require("./routes/resume.routes"));
app.use("/api/template", require("./routes/template.routes"));
app.use("/api/subscription", require("./routes/subscription.routes"));
app.use("/api/feedback", require("./routes/feedback.routes"));
app.use("/api/export", require("./routes/export.routes"));

bootstrap(app)
  .then(connect)
  .then(() => app.listen(process.env.PORT || 5000));
