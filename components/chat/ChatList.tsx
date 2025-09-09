
import React, { useContext, useState } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import { ChatContext } from '../../contexts/ChatContext';
import { UsersIcon } from '../icons/UsersIcon';
import { MessageCircleIcon } from '../icons/MessageCircleIcon';

interface ChatListProps {
  onClose: () => void;
}

const ChatList: React.FC<ChatListProps> = ({ onClose }) => {
  const { currentUser } = useContext(AuthContext) || {};
  const chatContext = useContext(ChatContext);
  const [activeTab, setActiveTab] = useState<'conversations' | 'requests'>('conversations');

  if (!currentUser || !chatContext) return null;
  const { conversations, openChat } = chatContext;

  const activeConversations = conversations.filter(c => c.status === 'active' && !c.archived);
  const pendingRequests = conversations.filter(c => c.status === 'pending' && !c.archived && c.otherParticipant.role === 'client');

  const handleConversationClick = (userId: number) => {
    openChat(userId);
    onClose();
  };

  const renderList = (list: typeof activeConversations) => {
    if (list.length === 0) {
      return <p className="text-center text-text-secondary text-sm p-4">No conversations here.</p>
    }
    return list.map(convo => (
      <li key={convo.id}>
        <button onClick={() => handleConversationClick(convo.otherParticipant.id)} className="w-full text-left flex items-center gap-3 p-3 hover:bg-gray-700 transition-colors">
          <img src={convo.otherParticipant.avatarUrl} alt={convo.otherParticipant.name} className="w-10 h-10 rounded-full" />
          <div className="flex-grow overflow-hidden">
            <p className="font-semibold text-text-primary truncate">{convo.otherParticipant.name}</p>
            <p className="text-sm text-text-secondary truncate">{convo.messages[convo.messages.length - 1]?.text}</p>
          </div>
        </button>
      </li>
    ));
  };

  return (
    <div className="flex flex-col h-[450px]">
        <div className="p-3 border-b border-border">
            <h3 className="text-lg font-bold text-text-primary">Messages</h3>
        </div>
        {currentUser.role === 'freelancer' && (
             <div className="flex p-1 bg-background">
                <button 
                    onClick={() => setActiveTab('conversations')} 
                    className={`flex-1 p-2 text-sm font-semibold rounded-md ${activeTab === 'conversations' ? 'bg-secondary text-white' : 'text-text-secondary'}`}
                >
                    Conversations
                </button>
                <button 
                    onClick={() => setActiveTab('requests')} 
                    className={`flex-1 p-2 text-sm font-semibold rounded-md ${activeTab === 'requests' ? 'bg-secondary text-white' : 'text-text-secondary'}`}
                >
                    Requests ({pendingRequests.length})
                </button>
             </div>
        )}
       
        <ul className="flex-grow overflow-y-auto">
           {activeTab === 'conversations' || currentUser.role === 'client' ? 
             renderList(activeConversations) : 
             renderList(pendingRequests)
           }
        </ul>

        <div className="border-t border-border">
            <Link to="/messages" onClick={onClose} className="block text-center p-3 text-secondary text-sm font-semibold hover:bg-gray-700 transition-colors">
                View all in Inbox
            </Link>
        </div>
    </div>
  );
};

export default ChatList;