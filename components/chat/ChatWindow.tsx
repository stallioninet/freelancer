import React, { useContext, useState, useRef, useEffect } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { ChatContext } from '../../contexts/ChatContext';
import { XIcon } from '../icons/XIcon';
import { MinusIcon } from '../icons/MinusIcon';
import { ChevronUpIcon } from '../icons/ChevronUpIcon';

interface ChatWindowProps {
  userId: number;
}

const ChatWindow: React.FC<ChatWindowProps> = ({ userId }) => {
  const { currentUser } = useContext(AuthContext) || {};
  const chatContext = useContext(ChatContext);
  const [message, setMessage] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [isMinimized, setIsMinimized] = useState(false);

  const conversation = chatContext?.getConversationByUserId(userId);

  useEffect(() => {
    if (!isMinimized) {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [conversation?.messages, isMinimized]);

  if (!currentUser || !chatContext || !conversation) {
    // This can happen briefly when a new chat is created. A loading state could go here.
    return null;
  }

  const { closeChat, sendMessage, acceptRequest, declineRequest, blockUser } = chatContext;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      sendMessage(conversation.id, message.trim());
      setMessage('');
    }
  };

  const toggleMinimize = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsMinimized(!isMinimized);
  };

  const isPendingRequestForMe = conversation.status === 'pending' && !conversation.archived && currentUser.role === 'freelancer';

  return (
    <div className={`w-80 bg-card border border-border rounded-t-lg shadow-2xl flex flex-col transition-all duration-300 ${isMinimized ? 'h-12 overflow-hidden' : 'h-[450px]'}`}>
      {/* Header */}
      <header 
        className={`flex items-center justify-between p-3 border-b border-border bg-background rounded-t-lg ${isMinimized ? 'cursor-pointer' : ''}`}
        onClick={isMinimized ? () => setIsMinimized(false) : undefined}
      >
        <div className="flex items-center gap-2 overflow-hidden">
          <img src={conversation.otherParticipant.avatarUrl} alt={conversation.otherParticipant.name} className="w-8 h-8 rounded-full" />
          <span className="font-semibold text-text-primary truncate">{conversation.otherParticipant.name}</span>
        </div>
        <div className="flex items-center">
            <button onClick={toggleMinimize} className="p-1 rounded-full hover:bg-border">
                {isMinimized ? <ChevronUpIcon className="w-5 h-5" /> : <MinusIcon className="w-5 h-5" />}
            </button>
            <button onClick={(e) => { e.stopPropagation(); closeChat(userId); }} className="p-1 rounded-full hover:bg-border">
              <XIcon className="w-5 h-5" />
            </button>
        </div>
      </header>
      
      {/* The rest of the component is hidden via parent's `overflow-hidden` when minimized */}
      <>
        {/* Pending Request Banner */}
        {isPendingRequestForMe && (
            <div className="p-3 bg-blue-100 dark:bg-blue-900/50 text-center text-sm">
                <p className="text-blue-800 dark:text-blue-200 mb-2">This is a new chat request.</p>
                <div className="flex justify-center gap-2">
                    <button onClick={() => acceptRequest(conversation.id)} className="bg-green-600 hover:bg-green-700 px-3 py-1 text-xs rounded">Accept</button>
                    <button onClick={() => declineRequest(conversation.id)} className="bg-red-600 hover:bg-red-700 px-3 py-1 text-xs rounded">Decline</button>
                </div>
            </div>
        )}

        {/* Messages */}
        <div className="flex-1 p-3 overflow-y-auto space-y-4">
            {conversation.messages.map(msg => {
            const isMine = msg.senderId === currentUser.id;
            return (
                <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-2 rounded-lg ${isMine ? 'bg-secondary text-white' : 'bg-background'}`}>
                    <p className="text-sm">{msg.text}</p>
                    <p className={`text-xs mt-1 ${isMine ? 'text-blue-200' : 'text-text-secondary'} text-right`}>{msg.timestamp}</p>
                </div>
                </div>
            );
            })}
            <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        {conversation.status === 'active' && (
            <div className="p-3 border-t border-border">
            <div className="flex gap-2 mb-2">
                {currentUser.role === 'freelancer' && (
                    <button onClick={() => console.log('Creating quote for convo:', conversation.id)} className="flex-1 text-sm bg-green-600 hover:bg-green-700 text-white font-semibold py-1.5 px-3 rounded-md">Create Quote</button>
                )}
                <button onClick={() => blockUser(userId)} className="flex-1 text-sm bg-red-600 hover:bg-red-700 text-white font-semibold py-1.5 px-3 rounded-md">Block</button>
            </div>
            <form onSubmit={handleSend} className="flex items-center gap-2">
                <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Type a message..."
                className="flex-1 bg-background border border-border rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                aria-label="Chat message input"
                />
                <button type="submit" className="bg-secondary p-2 rounded-full hover:bg-primary" aria-label="Send message">
                <SendIcon className="w-5 h-5 text-white"/>
                </button>
            </form>
            </div>
        )}
        {conversation.status === 'pending' && conversation.archived && (
            <div className="p-4 text-center text-sm text-text-secondary border-t border-border">You have declined this chat.</div>
        )}
      </>
    </div>
  );
};

// Create a SendIcon component or import it
const SendIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
);

export default ChatWindow;