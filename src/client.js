const net = require("net");

const HOST = "127.0.0.1";
const PORT = 8080;

console.log("Creating TCP connection...");

const socket = net.createConnection({
    host: HOST,
    port: PORT,
},
    () => {
        console.log("\n=== CONNECT EVENT===");
        console.log("TCP connection established");

        socket.write("Hello from client")
    }
);

socket.on("data", (data) => {
    console.log("server sent : ", data.toString());
});

socket.on("connect", () => {
    console.log("client socket is connected");
});

socket.on("end", () => {
    console.log("server ended the connection")
});

socket.on("close", () => {
    console.log("client socket closed")
});

socket.on("error", (err) => {
    console.error("Client error :", err.message)
});