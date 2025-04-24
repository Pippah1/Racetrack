let io;

function initSocket(serverIo) {
    io = serverIo

    io.on('connection', (socket) => {
        console.log('Socket connected:', socket.id);

        socket.on("disconnect", () => {
            console.log('Client disconnected:', socket.id);
        });
    });
}

const getIo = () => io; //export to other files

module.exports = { initSocket, getIo };