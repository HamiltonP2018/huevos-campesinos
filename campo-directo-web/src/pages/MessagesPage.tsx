import { useState, useEffect, useRef } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useSearchParams } from 'react-router-dom';
import { Send, ArrowLeft, Package } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { messagesService } from '../services/messagesService';

export default function MessagesPage() {
  const { user } = useAuthStore();
  const [searchParams] = useSearchParams();
  const initialConv = searchParams.get('conv');
  const isProducer = user?.role === 'producer';

  const queryClient = useQueryClient();
  const [selectedId, setSelectedId] = useState<string | null>(initialConv);
  const [draft, setDraft] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: conversations } = useQuery({
    queryKey: ['conversations', user?.role],
    queryFn: () =>
      isProducer
        ? messagesService.getProducerConversations()
        : messagesService.getConsumerConversations(),
  });

  const selected = conversations?.find((c) => c.id === selectedId) ?? null;

  const { data: messages } = useQuery({
    queryKey: ['messages', selectedId],
    queryFn: () => (selectedId ? messagesService.getMessages(selectedId) : Promise.resolve([])),
    enabled: !!selectedId,
    refetchInterval: 3000,
  });

  const sendMutation = useMutation({
    mutationFn: ({ convId, text }: { convId: string; text: string }) =>
      messagesService.sendMessage(convId, text, user?.id ?? 'me'),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['messages', selectedId] });
      queryClient.invalidateQueries({ queryKey: ['conversations', user?.role] });
      setDraft('');
    },
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (selectedId) {
      messagesService.markAsRead(selectedId);
      inputRef.current?.focus();
    }
  }, [selectedId]);

  const handleSend = () => {
    if (!draft.trim() || !selectedId) return;
    sendMutation.mutate({ convId: selectedId, text: draft.trim() });
  };

  const handleKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatTime = (iso: string) =>
    new Date(iso).toLocaleTimeString('es-CO', { hour: '2-digit', minute: '2-digit' });

  const formatDate = (iso: string) => {
    const d = new Date(iso);
    const today = new Date();
    if (d.toDateString() === today.toDateString()) return 'Hoy';
    return d.toLocaleDateString('es-CO', { day: 'numeric', month: 'short' });
  };

  return (
    <div className="h-[calc(100vh-128px)] md:h-[calc(100vh-64px)] flex page-enter">
      {/* Conversation list */}
      <div
        className={`${selectedId ? 'hidden md:flex' : 'flex'} flex-col w-full md:w-80 border-r border-[#e5e2df] bg-white`}
      >
        <div className="p-4 border-b border-[#e5e2df]">
          <h1 className="font-display font-bold text-xl text-[#1b1c1a]">Mensajes</h1>
          {conversations && (
            <p className="text-xs text-[#717a6b] mt-0.5">{conversations.length} conversaciones</p>
          )}
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-[#f0edea]">
          {conversations?.map((conv) => (
            <button
              key={conv.id}
              onClick={() => setSelectedId(conv.id)}
              className={`w-full flex items-start gap-3 p-4 text-left transition-colors hover:bg-[#f6f3f0] ${
                selectedId === conv.id ? 'bg-[#f0edea]' : ''
              }`}
            >
              <div className="relative shrink-0">
                {conv.participantAvatar ? (
                  <img src={conv.participantAvatar} alt={conv.participantName} className="w-11 h-11 rounded-full object-cover" />
                ) : (
                  <div className="w-11 h-11 rounded-full bg-[#3b7a2e] flex items-center justify-center text-white font-bold">
                    {conv.participantName[0]}
                  </div>
                )}
                {conv.unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 min-w-[18px] bg-[#D85A30] text-white text-[9px] font-bold rounded-full flex items-center justify-center px-0.5">
                    {conv.unreadCount}
                  </span>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between">
                  <p className={`text-sm truncate ${conv.unreadCount > 0 ? 'font-bold text-[#1b1c1a]' : 'font-semibold text-[#1b1c1a]'}`}>
                    {conv.participantName}
                  </p>
                  <span className="text-[10px] text-[#717a6b] shrink-0 ml-2">
                    {formatTime(conv.lastMessageTime)}
                  </span>
                </div>
                {conv.productName && (
                  <p className="text-[10px] text-[#845325] font-medium truncate flex items-center gap-1 mt-0.5">
                    <Package size={9} /> {conv.productName}
                  </p>
                )}
                <p className={`text-xs truncate mt-0.5 ${conv.unreadCount > 0 ? 'text-[#1b1c1a]' : 'text-[#717a6b]'}`}>
                  {conv.lastMessage}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Chat area */}
      <div className={`${selectedId ? 'flex' : 'hidden md:flex'} flex-1 flex-col bg-[#f6f3f0]`}>
        {selected ? (
          <>
            {/* Chat header */}
            <div className="bg-white border-b border-[#e5e2df] px-4 py-3 flex items-center gap-3">
              <button
                onClick={() => setSelectedId(null)}
                className="md:hidden text-[#717a6b] hover:text-[#1b1c1a] transition-colors"
              >
                <ArrowLeft size={20} />
              </button>
              {selected.participantAvatar ? (
                <img src={selected.participantAvatar} alt={selected.participantName} className="w-10 h-10 rounded-full object-cover" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-[#3b7a2e] flex items-center justify-center text-white font-bold">
                  {selected.participantName[0]}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-[#1b1c1a] truncate">{selected.participantName}</p>
                {selected.productName && (
                  <p className="text-xs text-[#845325] flex items-center gap-1 truncate">
                    <Package size={10} />
                    {selected.productName}
                  </p>
                )}
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages?.map((msg, i) => {
                const isMe = msg.senderId === user?.id || msg.senderId === 'me';
                const prevMsg = messages[i - 1];
                const showDate = !prevMsg || formatDate(msg.timestamp) !== formatDate(prevMsg.timestamp);

                return (
                  <div key={msg.id}>
                    {showDate && (
                      <div className="text-center my-2">
                        <span className="text-[10px] font-semibold text-[#717a6b] bg-[#e5e2df] px-3 py-1 rounded-full">
                          {formatDate(msg.timestamp)}
                        </span>
                      </div>
                    )}
                    <div className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[72%] px-4 py-2.5 rounded-2xl text-sm shadow-sm ${
                          isMe
                            ? 'bg-[#3b7a2e] text-white rounded-br-sm'
                            : 'bg-white text-[#1b1c1a] rounded-bl-sm'
                        }`}
                      >
                        <p className="leading-relaxed">{msg.content}</p>
                        <p className={`text-[10px] mt-1 ${isMe ? 'text-[#c3ffae]' : 'text-[#717a6b]'} text-right`}>
                          {formatTime(msg.timestamp)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="bg-white border-t border-[#e5e2df] p-3 flex items-center gap-2">
              <input
                ref={inputRef}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={handleKey}
                placeholder="Escribe un mensaje..."
                className="flex-1 px-4 py-2.5 bg-[#f6f3f0] rounded-full text-sm text-[#1b1c1a] placeholder-[#717a6b] outline-none focus:ring-2 focus:ring-[#3b7a2e]/30 transition-all"
              />
              <button
                onClick={handleSend}
                disabled={!draft.trim() || sendMutation.isPending}
                className="w-10 h-10 flex items-center justify-center bg-[#3b7a2e] hover:bg-[#226117] disabled:opacity-40 text-white rounded-full transition-all"
              >
                {sendMutation.isPending ? (
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <Send size={16} />
                )}
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 bg-[#3b7a2e]/10 rounded-full flex items-center justify-center mb-4">
              <span className="text-4xl">💬</span>
            </div>
            <h2 className="font-display font-semibold text-xl text-[#1b1c1a] mb-2">Tus mensajes</h2>
            <p className="text-[#717a6b] text-sm max-w-xs">
              Selecciona una conversación para leer y responder mensajes de {isProducer ? 'consumidores' : 'productores'}.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
