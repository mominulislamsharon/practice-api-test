import express from "express";
import mongoose from "mongoose";

const app = express();
app.use(express.json);

const Mongo_URL = "mongodb://127.0.0.1:27017";
mongoose
  .connect(Mongo_URL, {
    dbName: "Crud-Api-Test",
  })
  .then(() => {
    console.log(`Database Connected`);
  }).catch((error)=> {
    console.log(error);
  })

app.listen(3000, () => {
  console.log(`server is running`);
});
