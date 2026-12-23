const express =  require("express");
const app = express();
const compnayRouter = require("./src/routes/companyRoutes.js");

app.use(express.json());

app.get("/" , (req , res)=>{
    res.send("zyntra-credit-notes  server running...");
});

app.use("/api/auth", require("./src/routes/authRouter.js"));
app.use("/api/company", compnayRouter );

module.exports = app