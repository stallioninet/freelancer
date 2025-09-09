import React, { useContext, useState } from 'react';
import { NavLink, useParams } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import { ChatContext } from '../../contexts/ChatContext';
import { EnrichedConversation } from '../../types';

const ConversationList: React.FC = () => {
  const { currentUser } = useContext(AuthContext) || {};
  const chatContext = useContext(ChatContext);
  const { conversationId: activeConversationId } = useParams<{ conversationId?: string }>();
  const [activeTab, setActiveTab] = useState<'inbox' | 'requests' | 'archived'>('inbox');

  if (!currentUser || !chatContext) return null;

  const { conversations } = chatContext;

  const inboxConversations = conversations.filter(c => !c.archived);
  const requestConversations = conversations.filter(c => c.status === 'pending' && !c.archived && c.otherParticipant.role === 'client');
  const archivedConversations = conversations.filter(c => c.archived);

  const tabs = {
    inbox: { label: 'Inbox', data: inboxConversations },
    requests: { label: 'Requests', data: requestConversations },
    archived: { label: 'Archived', data: archivedConversations },
  };

  const ConversationItem: React.FC<{ convo: EnrichedConversation }> = ({ convo }) => {
    const lastMessage = convo.messages[convo.messages.length - 1];
    return (
      <NavLink
        to={`/messages/${convo.id}`}
        className={({ isActive }) => `w-full text-left flex items-start gap-3 p-3 transition-colors ${isActive ? 'bg-secondary/20' : 'hover:bg-border/50'}`}
      >
        <img src={convo.otherParticipant.avatarUrl} alt={convo.otherParticipant.name} className="w-12 h-12 rounded-full flex-shrink-0" />
        <div className="flex-grow overflow-hidden">
          <div className="flex justify-between items-center">
            <p className="font-bold text-text-primary truncate">{convo.otherParticipant.name}</p>
            <p className="text-xs text-text-secondary flex-shrink-0 ml-2">{lastMessage?.timestamp}</p>
          </div>
          <p className="text-sm text-text-secondary truncate mt-1">{lastMessage?.text}</p>
        </div>
      </NavLink>
    );
  };
  
  const currentList = tabs[activeTab].data;

  return (
    <div className="bg-card h-full flex flex-col">
      <div className="p-4 border-b border-border">
        <h2 className="text-xl font-bold">Messages</h2>
        {/* Search bar can be added here later */}
      </div>
      <div className="flex p-1 bg-background border-b border-border">
        {Object.entries(tabs).map(([key, { label, data }]) => {
          if (currentUser.role !== 'freelancer' && key === 'requests') return null;
          return (
            <button
              key={key}
              onClick={() => setActiveTab(key as any)}
              className={`flex-1 p-2 text-sm font-semibold rounded-md transition-colors ${activeTab === key ? 'bg-secondary text-white' : 'text-text-secondary hover:bg-border'}`}
            >
              {label} {key !== 'inbox' && `(${data.length})`}
            </button>
          );
        })}
      </div>
      <ul className="flex-grow overflow-y-auto">
        {currentList.length > 0 ? (
          currentList.map(convo => <ConversationItem key={convo.id} convo={convo} />)
        ) : (
          <p className="text-center text-text-secondary text-sm p-8">No conversations in this tab.</p>
        )}
      </ul>
    </div>
  );
};

export default ConversationList;