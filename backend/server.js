const app = require("./app.js");
const dotenv = require("dotenv");
const connectDB = require("./src/config/db.js");
dotenv.config();
const  dns =  require('dns');
dns.setServers(["8.8.8.8", "1.1.1.1"]);
const PORT = process.env.PORT || 9000;

const serverStart = async () => {
    try {
        await connectDB();
        app.listen(PORT, () => {
            console.log(`server runing on http://localhost:/${PORT}`);
        })
    } catch (error) {
        console.log("server failded..");
        console.log(error);
    }
};

 
serverStart();