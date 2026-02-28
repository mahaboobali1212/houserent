const { Server } = require('socket.io');
const Message = require('../models/Message');

module.exports = (server) => {
  const io = new Server(server, { cors: { origin: process.env.CLIENT_URL || '*' } });

  io.on('connection', (socket) => {
    const userId = socket.handshake.query.userId;
    if (userId) socket.join(userId);

    socket.on('private_message', async ({ to, content, from, propertyId }) => {
      try {
        const msg = await Message.create({ from, to, content, property: propertyId });
        io.to(to).emit('private_message', msg);
        io.to(from).emit('private_message', msg);
      } catch (err) {
        console.error('Socket message error', err);
      }
    });

    socket.on('disconnect', () => {});
  });

  return io;
};
