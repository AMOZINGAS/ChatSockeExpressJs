const express = require('express');
const app = express();
const http = require('node:http');
const server = http.createServer(app);
const {Server} = require('socket.io');
const io = new Server(server);
const port = 3000;


app.get('/', (req, res) =>{

    res.sendFile(process.cwd() + '/cliente/index.html');

});

let users = {};

io.on('connection', (socket)=>{

    console.log('Usuario conectado');
    socket.on('chat message', (msg) =>{

        //console.log(`Mensaje recibido: ${msg}`);
        io.emit('chat message', { user: users[socket.id], msg });

    });
    
    socket.on('disconnect', ()=>{

        console.log('Usuario desconectado');
        io.emit("serverMessage", `${users[socket.id]} se ha desconectado`);
        delete users[socket.id];
        io.emit("onlineUsers", Object.values(users));

    });

    socket.on("private message", ({ to, message }) => {
        const targetId = Object.keys(users).find(id => users[id] === to);
        if (targetId) {
            io.to(targetId).emit("private message", {
                from: users[socket.id],
                message
            });
        }
    });

    socket.on("typing", () => {
        socket.broadcast.emit("typing", users[socket.id]);
    });

     socket.on("register", (username) => {
        users[socket.id] = username;
        io.emit("onlineUsers", Object.values(users));
        io.emit("serverMessage", `${username} se ha conectado`);
    });

});


server.listen(port, ()=>{

    console.log(`Escuchando en el puerto ${port}`)

});