import express from "express" //type: module
import cors from "cors"
import dotenv from "dotenv"
import path from "path"

dotenv.config();

import notesRoutes from './routes/notesRoutes.js'
import { connectDB } from "./config/db.js"
import rateLimiter from "./middleware/rateLimiter.js";



//SERVER
const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve() //   '/backend'



//MIDDLEARE
//THIS DON'T REQUIRE IN PRODUCTION
//same domain name dont require CORS()
if (process.env.NODE_ENV !== "production") {
    app.use(cors());
}
// allow specific url to use api
/* 
app.use(cors({
    origin:"http://localhost:5173"
}));
*/
app.use(express.json())
app.use(rateLimiter);




//ROUTES
//all request of '/api/routes' fulfilled by notesRoutes
app.use("/api/notes", notesRoutes)




// =================== USE IN PRODUCTION ===================
//optimised react app is inthe '/dist'
//server /dist react app int the server
if (process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")))
    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"))
    })
}
// ==========================================================



//DATABASE CONNECTION
//first connectDB then server start
connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server run on PORT: ${PORT}`)
    })
})