import type { Conversation, Message } from '../types/domain';
import {
  MOCK_CONVERSATIONS_PRODUCER,
  MOCK_CONVERSATIONS_CONSUMER,
} from '../mocks/messages';

const delay = (ms: number) => new Promise((r) => setTimeout(r, ms));

let producerConversations = [...MOCK_CONVERSATIONS_PRODUCER];
let consumerConversations = [...MOCK_CONVERSATIONS_CONSUMER];

const findConversation = (id: string) =>
  producerConversations.find((c) => c.id === id) ??
  consumerConversations.find((c) => c.id === id) ??
  null;

export const messagesService = {
  async getProducerConversations(): Promise<Conversation[]> {
    await delay(500);
    return [...producerConversations].sort(
      (a, b) =>
        new Date(b.lastMessageTime).getTime() -
        new Date(a.lastMessageTime).getTime()
    );
  },

  async getConsumerConversations(): Promise<Conversation[]> {
    await delay(500);
    return [...consumerConversations].sort(
      (a, b) =>
        new Date(b.lastMessageTime).getTime() -
        new Date(a.lastMessageTime).getTime()
    );
  },

  async getMessages(conversationId: string): Promise<Message[]> {
    await delay(200);
    return findConversation(conversationId)?.messages ?? [];
  },

  async sendMessage(
    conversationId: string,
    content: string,
    senderId: string,
    senderName = 'Yo'
  ): Promise<Message> {
    await delay(300);
    const message: Message = {
      id: `m-${Date.now()}`,
      senderId,
      senderName,
      content,
      timestamp: new Date().toISOString(),
      read: false,
    };
    const conv = findConversation(conversationId);
    if (conv) {
      conv.messages.push(message);
      conv.lastMessage = content;
      conv.lastMessageTime = message.timestamp;
    }
    return message;
  },

  async markAsRead(conversationId: string): Promise<void> {
    await delay(200);
    const conv = findConversation(conversationId);
    if (conv) {
      conv.unreadCount = 0;
      conv.messages.forEach((m) => (m.read = true));
    }
  },

  async startConversation(
    producerId: string,
    producerName: string,
    producerAvatar: string,
    productId?: string,
    productName?: string
  ): Promise<Conversation> {
    await delay(400);
    const existing = consumerConversations.find(
      (c) => c.participantId === producerId
    );
    if (existing) return existing;

    const newConv: Conversation = {
      id: `conv-${Date.now()}`,
      participantId: producerId,
      participantName: producerName,
      participantAvatar: producerAvatar,
      participantRole: 'producer',
      productId,
      productName,
      messages: [],
      lastMessage: '',
      lastMessageTime: new Date().toISOString(),
      unreadCount: 0,
    };
    consumerConversations.push(newConv);
    return newConv;
  },
};
