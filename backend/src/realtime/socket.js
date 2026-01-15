export function setupSocketIO(io) {
  io.on('connection', (socket) => {
    console.log(`👤 User connected: ${socket.id}`);

    socket.on('disconnect', () => {
      console.log(`👤 User disconnected: ${socket.id}`);
    });

    socket.on('subscribe:messages', (sessionId) => {
      console.log(`📌 Subscribing to session: ${sessionId}`);
      socket.join(`session:${sessionId}`);
    });

    socket.on('unsubscribe:messages', (sessionId) => {
      console.log(`📌 Unsubscribing from session: ${sessionId}`);
      socket.leave(`session:${sessionId}`);
    });
  });
}

export function emitMessageUpdate(io, sessionId, event, data) {
  io.to(`session:${sessionId}`).emit(event, data);
}
