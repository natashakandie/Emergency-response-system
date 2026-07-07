let io = null;

const initSocket = (serverIo) => {
  io = serverIo;
};

const emit = (event, payload) => {
  if (!io) return;
  io.emit(event, payload);
};

module.exports = {
  initSocket,
  emit,
};
