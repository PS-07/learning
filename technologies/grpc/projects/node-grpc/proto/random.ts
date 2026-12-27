import type * as grpc from '@grpc/grpc-js';
import type { MessageTypeDefinition } from '@grpc/proto-loader';

import type { ChatRequest as _pb_ChatRequest, ChatRequest__Output as _pb_ChatRequest__Output } from './pb/ChatRequest';
import type { ChatResponse as _pb_ChatResponse, ChatResponse__Output as _pb_ChatResponse__Output } from './pb/ChatResponse';
import type { NumberRequest as _pb_NumberRequest, NumberRequest__Output as _pb_NumberRequest__Output } from './pb/NumberRequest';
import type { NumberResponse as _pb_NumberResponse, NumberResponse__Output as _pb_NumberResponse__Output } from './pb/NumberResponse';
import type { PingRequest as _pb_PingRequest, PingRequest__Output as _pb_PingRequest__Output } from './pb/PingRequest';
import type { PongResponse as _pb_PongResponse, PongResponse__Output as _pb_PongResponse__Output } from './pb/PongResponse';
import type { RandomClient as _pb_RandomClient, RandomDefinition as _pb_RandomDefinition } from './pb/Random';
import type { TodoRequest as _pb_TodoRequest, TodoRequest__Output as _pb_TodoRequest__Output } from './pb/TodoRequest';
import type { TodoResponse as _pb_TodoResponse, TodoResponse__Output as _pb_TodoResponse__Output } from './pb/TodoResponse';

type SubtypeConstructor<Constructor extends new (...args: any) => any, Subtype> = {
  new(...args: ConstructorParameters<Constructor>): Subtype;
};

export interface ProtoGrpcType {
  pb: {
    ChatRequest: MessageTypeDefinition<_pb_ChatRequest, _pb_ChatRequest__Output>
    ChatResponse: MessageTypeDefinition<_pb_ChatResponse, _pb_ChatResponse__Output>
    NumberRequest: MessageTypeDefinition<_pb_NumberRequest, _pb_NumberRequest__Output>
    NumberResponse: MessageTypeDefinition<_pb_NumberResponse, _pb_NumberResponse__Output>
    PingRequest: MessageTypeDefinition<_pb_PingRequest, _pb_PingRequest__Output>
    PongResponse: MessageTypeDefinition<_pb_PongResponse, _pb_PongResponse__Output>
    Random: SubtypeConstructor<typeof grpc.Client, _pb_RandomClient> & { service: _pb_RandomDefinition }
    TodoRequest: MessageTypeDefinition<_pb_TodoRequest, _pb_TodoRequest__Output>
    TodoResponse: MessageTypeDefinition<_pb_TodoResponse, _pb_TodoResponse__Output>
  }
}

