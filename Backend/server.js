import app from "./src/app.js";
import {config} from "./src/config/config.js";
import { connectToDB } from "./src/config/db.js";

const port = config.PORT;

connectToDB();

app.listen(port, "0.0.0.0", () => {
    console.log(`Server is running on port ${port}`)
})