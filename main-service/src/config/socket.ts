import { Server, Socket } from 'socket.io';

export const setupSocket = (io: Server) => {
	io.on('connection', (socket: Socket) => {
		console.log(`New connection: ${socket.id}`);

		// Обработка игровых событий
		socket.on('JOIN_GAME_ROOM', (gameId: string) => {
			socket.join(`game_${gameId}`);
			console.log(`Socket ${socket.id} joined room game_${gameId}`);
		});

		socket.on('disconnect', () => {
			console.log(`Disconnected: ${socket.id}`);
		});
	});
};
