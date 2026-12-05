const WebSocket = require('ws');

const Port =  process.env.PORT || 12000;

const wsServer = new WebSocket.Server({ 
    port: Port 
});

wsServer.on('connection', function(socket) {

    console.log("A client just connected");

    socket.on('message', function(msg){
        console.log("Received message from client: " + msg);
        // socket.send("Take this back: " + msg);

        wsServer.clients.forEach(function (client){
            client.send("Someone said: " + msg);
        })
    })
});


console.log((new Date()) + ' Server is listening on port ' + PORT);