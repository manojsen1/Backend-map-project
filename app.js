/*const  express = require("express");
const app = express()
const http = require("http");
// const { SocketAddress } = require("net");
const path = require("path");
const socketio = require("socket.io");
const server = http.createServer(app);
const io = socketio(server);



app.set("view engine", "ejs")
app.set(express.static(path.join(__dirname, "public")))

io.on("connection", function(socket){
  socket.on("send-location", function(data){
    io.emit("receive-location", {id:socket.id, ...data});
  })
  //  console.log("connected");
  socket.on("disconnect", function(){
    io.emit("user-disconnect", socket.id)
  });

});



app.get("/"  , function(req,res){
  res.render("index")
});

server.listen(3000);*/
const express = require("express");
const app = express();
const http = require("http");
const path = require("path");
const socketio = require("socket.io");
const server = http.createServer(app);
const io = socketio(server);

// Set view engine
app.set("view engine", "ejs");

// Serve static files from public directory
app.use(express.static(path.join(__dirname, "public")));

// Socket connection handling
io.on("connection", function(socket){
    console.log("New user connected:", socket.id);
    
    // Listen for location data from client
    socket.on("send-location", function(data){
        // Broadcast location to all connected clients
        io.emit("receive-location", {id: socket.id, ...data});
    });
    
    // Handle user disconnect
    socket.on("disconnect", function(){
        console.log("User disconnected:", socket.id);
        io.emit("user-disconnected", socket.id);
    });
});

// Route to serve the main page
app.get("/", function(req, res){
    res.render("index");
});

// Start server
server.listen(8000, function(){
    console.log("Server running on http://localhost:8000");
});
