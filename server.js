const http = require("http");
const { MongoClient } = require("mongodb");

const connectionString =
  "mongodb+srv://Otabek:Sinchang2004@cluster0.z4mcrk4.mongodb.net/Reja";

const client = new MongoClient(connectionString);

client
  .connect()
  .then(() => {
    console.log("MongoDB connection succeeded");
    module.exports = client;

    const app = require("./app");
    const server = http.createServer(app);
    let PORT = 3000;
    server.listen(PORT, function () {
      console.log(
        `The Server is running successfully on port ${PORT}, http://localhost:${PORT}`
      );
    });
  })
  .catch((err) => {
    console.log("ERROR on connection MongoDB: ", err);
  });