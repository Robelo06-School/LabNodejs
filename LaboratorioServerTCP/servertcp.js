const net = require("net");
const PORT = 4000;
const HOST = "127.0.0.1";

const server = net.createServer((socket) => {
  const clientId = `${socket.remoteAddress}:${socket.remotePort}`;
  console.log(`Client connesso: ${clientId}`);

  socket.setEncoding("utf8");

  socket.on("data", (chunk) => {
    console.log(`Ricevuto da ${clientId}: ${chunk.trim()}`);
    socket.write(`Echo: ${chunk}`);
  });

  socket.on("end", () => {
    console.log(`Client disconnesso: ${clientId}`);
  });

  socket.on("error", (err) => {
    console.error(`Errore socket (${clientId}): ${err.message}`);
  });
});

server.on("error", (err) => {
  console.error(`Errore server: ${err.message}`);
});

server.listen(PORT, HOST, () => {
  console.log(`Server TCP in ascolto su ${HOST}:${PORT}`);
});
