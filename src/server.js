const net = require("net");
const HOST = "127.0.0.1";
const PORT = 8080;

const server = net.createServer((socket) => {
    console.log("\n=== TCP CONNECITION ESTABLISHED ===");
    console.log("Client address : ", socket.remoteAddress);
    console.log("Client port :", socket.remotePort);

    socket.on("data", (data) => {
        console.log("Recieved :", data.toString());
    })

    socket.on("end", () => {
        console.log("Client sent Fin / ended writing");
    })

    socket.on("close", () => {
        console.log("socket closed");
    })

    socket.on("error", (err) => {
        console.error("Socket error :", err.message);
    })
});

server.on("listening", () => {
    console.log(`TCP server listening on ${HOST}:${PORT}`);
});

server.on("error", (err) => {
    console.error("Server error : ", err.message);
});

server.listen(PORT, HOST);