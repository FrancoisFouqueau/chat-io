const express = require("express"); // Importe Express (framework web).
const http = require("http"); // Importe le module HTTP natif de Node.
const { Server } = require("socket.io"); // Importe la classe Server de Socket.IO.

const app = express(); // Crée l'application Express.
const server = http.createServer(app); // Crée un serveur HTTP et y monte Express.
const io = new Server(server); // Attache Socket.IO au serveur HTTP.

app.use(express.static(__dirname + "/public")); // Sert les fichiers statiques de /public ; __dirname = dossier courant.

io.on("connection", (socket) => { // À chaque connexion d'un client Socket.IO...
  console.log("connect:", socket.id); // Affiche l'identifiant du client.

  socket.on("chat:msg", (txt) => { // Écoute l'événement "chat:msg" émis par ce client.
    io.emit("chat:msg", { id: socket.id.slice(0,4), txt }); // Réémet à tous avec un id court + le texte.
  }); // Fin écoute "chat:msg".

  socket.on("disconnect", () => console.log("disconnect:", socket.id)); // Quand le client se déconnecte, on log.
}); // Fin gestion de la connexion.

server.listen(3000, () => console.log("http://localhost:3000")); // Démarre sur le port 3000 et affiche l'URL.
