import {
    WebSocketGateway,
    WebSocketServer,
} from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
    cors: {
        origin: '*',
    },
})
export class EventsGateway {
    @WebSocketServer()
    server: Server;

    // 📡 emit event to frontend
    emitEvent(event: any) {
        this.server.emit('event', event);
    }

    emitRuleTrigger(data: any) {
        this.server.emit('rule_triggered', data);
    }
}