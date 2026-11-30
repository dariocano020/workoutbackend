const express = require("express");
const cors = require("cors")
const v1Router = require("./v1/routes/workoutRoutes");//NEW //como el archivo de routes de v1 es un index.js no hace falta ponerlo lo pilla automaticamente
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

// app.get("/", (req, res) => {
//     res.send("<h1>Servidor básico funcionando a tope!</h1>");
// });

app.use(cors())
app.use(bodyParser.json())
app.use("/api/v1/workouts", v1Router);
app.use("/api/v1/entrenamientos", v1Router);

app.listen(PORT, () => {
    console.log(`API is listening on port ${PORT}`);
});