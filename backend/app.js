const express =  require("express");
const app = express();

app.use(express.json());

app.get("/" , (req , res)=>{
    res.send("zyntra-credit-notes  server running...");
});

app.use("/api/auth", require("./src/routes/authRouter.js"));

module.exports = app