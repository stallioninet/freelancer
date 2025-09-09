import React, { useContext, useState, useRef, useEffect } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { ChatContext } from '../../contexts/ChatContext';
import { PaperclipIcon } from '../icons/PaperclipIcon';
import { PhoneIcon } from '../icons/PhoneIcon';
import { VideoIcon } from '../icons/VideoIcon';
import { MoreVerticalIcon } from '../icons/MoreVerticalIcon';
import { ArchiveIcon } from '../icons/ArchiveIcon';
import { BellOffIcon } from '../icons/BellOffIcon';
import { XCircleIcon } from '../icons/XCircleIcon';

interface ConversationViewProps {
  conversationId: string;
}

const ConversationView: React.FC<ConversationViewProps> = ({ conversationId }) => {
  const { currentUser } = useContext(AuthContext) || {};
  const chatContext = useContext(ChatContext);
  const [message, setMessage] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  
  const menuRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const conversation = chatContext?.getConversationById(conversationId);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'auto' });
  }, [conversation?.messages]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (!currentUser || !chatContext || !conversation) {
    return <div className="flex items-center justify-center h-full"><p>Conversation not found.</p></div>;
  }

  const { sendMessage, acceptRequest, declineRequest, blockUser, archiveConversation, muteConversation } = chatContext;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      sendMessage(conversation.id, message.trim());
      setMessage('');
    }
  };

  const isPendingRequestForMe = conversation.status === 'pending' && currentUser.role === 'freelancer';

  return (
    <div className="h-full bg-background flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-border bg-card flex-shrink-0">
        <div className="flex items-center gap-3">
          <img src={conversation.otherParticipant.avatarUrl} alt={conversation.otherParticipant.name} className="w-10 h-10 rounded-full" />
          <div>
            <p className="font-bold text-text-primary">{conversation.otherParticipant.name}</p>
            <p className="text-xs text-text-secondary">{conversation.otherParticipant.title || 'Client'}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <button className="p-2 rounded-full hover:bg-border"><PhoneIcon className="w-5 h-5"/></button>
            <button className="p-2 rounded-full hover:bg-border"><VideoIcon className="w-5 h-5"/></button>
            <div className="relative" ref={menuRef}>
                <button onClick={() => setMenuOpen(!menuOpen)} className="p-2 rounded-full hover:bg-border"><MoreVerticalIcon className="w-5 h-5"/></button>
                {menuOpen && (
                    <div className="absolute right-0 mt-2 w-48 bg-card border border-border rounded-lg shadow-lg z-10">
                        <ul className="py-1 text-sm">
                            <li><button onClick={() => { muteConversation(conversation.id, !conversation.muted); setMenuOpen(false); }} className="w-full text-left flex items-center gap-2 px-4 py-2 hover:bg-border"><BellOffIcon className="w-4 h-4"/> {conversation.muted ? 'Unmute' : 'Mute'}</button></li>
                            <li><button onClick={() => { archiveConversation(conversation.id, !conversation.archived); setMenuOpen(false); }} className="w-full text-left flex items-center gap-2 px-4 py-2 hover:bg-border"><ArchiveIcon className="w-4 h-4"/> {conversation.archived ? 'Unarchive' : 'Archive'}</button></li>
                            <li><button onClick={() => { blockUser(conversation.otherParticipant.id); setMenuOpen(false); }} className="w-full text-left flex items-center gap-2 px-4 py-2 hover:bg-border text-red-400"><XCircleIcon className="w-4 h-4"/> Block</button></li>
                        </ul>
                    </div>
                )}
            </div>
        </div>
      </header>
      
      {/* Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4">
        {isPendingRequestForMe && (
          <div className="p-3 bg-blue-100 dark:bg-blue-900/50 text-center text-sm rounded-lg border border-blue-200 dark:border-blue-700">
              <p className="text-blue-800 dark:text-blue-200 mb-2">This is a new chat request.</p>
              <div className="flex justify-center gap-2">
                  <button onClick={() => acceptRequest(conversation.id)} className="bg-green-600 hover:bg-green-700 px-3 py-1 text-xs rounded font-semibold">Accept</button>
                  <button onClick={() => declineRequest(conversation.id)} className="bg-red-600 hover:bg-red-700 px-3 py-1 text-xs rounded font-semibold">Decline</button>
              </div>
          </div>
        )}
        {conversation.messages.map(msg => {
          const isMine = msg.senderId === currentUser.id;
          return (
            <div key={msg.id} className={`flex items-end gap-2 ${isMine ? 'justify-end' : 'justify-start'}`}>
              {!isMine && <img src={conversation.otherParticipant.avatarUrl} alt="" className="w-6 h-6 rounded-full"/>}
              <div className={`max-w-[70%] p-3 rounded-lg ${isMine ? 'bg-secondary text-white rounded-br-none' : 'bg-card text-text-primary rounded-bl-none'}`}>
                <p className="text-sm">{msg.text}</p>
                <p className={`text-xs mt-1.5 ${isMine ? 'text-blue-200' : 'text-text-secondary'} text-right`}>{msg.timestamp}</p>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      {conversation.status === 'active' && !conversation.archived && (
        <div className="p-4 border-t border-border bg-card flex-shrink-0">
          <form onSubmit={handleSend} className="flex items-center gap-2">
            <button type="button" className="p-2 rounded-full hover:bg-border"><PaperclipIcon className="w-5 h-5"/></button>
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 bg-background border border-border rounded-lg py-2.5 px-4 focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
              aria-label="Chat message input"
            />
            <button type="submit" className="bg-secondary p-2.5 rounded-lg hover:bg-primary" aria-label="Send message">
              <SendIcon className="w-5 h-5 text-white"/>
            </button>
          </form>
        </div>
      )}
      {conversation.archived && (
        <div className="p-4 text-center text-sm text-text-secondary border-t border-border bg-card">This conversation is archived.</div>
      )}
    </div>
  );
};

const SendIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
);

export default ConversationView;