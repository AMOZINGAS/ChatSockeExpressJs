const express = require('express');
const app = express();
const http = require('node:http');
const { connect } = require('node:http2');
const server = http.createServer(app);
const {Server} = require('socket.io');
const io = new Server(server);
const port = 3000;


app.get('/', (req, res) =>{

    res.sendFile(process.cwd() + '/cliente/index.html');

});

io.on('connection', (socket)=>{

    console.log('Usuario conectado');
    socket.on('chat message', (msg) =>{

        //console.log(`Mensaje recibido: ${msg}`);
        io.emit('chat message', msg);

    });
    
    socket.on('disconnect', ()=>{

        console.log('Usuario desconectado');

    });

});


server.listen(port, ()=>{

    console.log(`Escuchando en el puerto ${port}`)

});