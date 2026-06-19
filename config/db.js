const dns = require("dns");

dns.setServers([
  "8.8.8.8",
  "8.8.4.4"
]);

console.log("DNS usados:", dns.getServers());

const mongoose = require("mongoose");

const conectarDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB conectado com sucesso!");
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

module.exports = conectarDB;
