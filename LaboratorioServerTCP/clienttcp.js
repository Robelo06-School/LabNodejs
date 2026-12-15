const net = require("net");
const PORT = 4000;
const HOST = "127.0.0.1";

const client = net.createConnection({ port: PORT, host: HOST }, () => {
  console.log(`Connesso al server ${HOST}:${PORT}`);
  client.write("Ciao server! Primo messaggio\n");
});

client.setEncoding("utf8");

client.on("data", (data) => {
  console.log(`Risposta dal server: ${data.trim()}`);
  client.end();
});

client.on("end", () => {
  console.log("Connessione chiusa dal server");
});

client.on("error", (err) => {
  console.error(`Errore client: ${err.message}`);
});