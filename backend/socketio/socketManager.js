function initSocket(io) {
    io.on('connection', (socket) => {
        console.log('Socket connected:', socket.id);

        socket.on("disconnect", () => {
            console.log('Client disconnected:', socket.id);
        });

        // Add custom socket events here
    });
}

module.exports = { initSocket };