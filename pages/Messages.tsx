
import React from 'react';
import { useParams } from 'react-router-dom';
import ConversationList from '../components/chat/ConversationList';
import ConversationView from '../components/chat/ConversationView';
import { MessageCircleIcon } from '../components/icons/MessageCircleIcon';

const Messages: React.FC = () => {
  const { conversationId } = useParams<{ conversationId?: string }>();

  return (
    <div className="flex h-full bg-card">
      <div className="w-full md:w-1/3 lg:w-1/4 border-r border-border flex flex-col">
        <ConversationList />
      </div>
      <div className="hidden md:flex flex-col w-2/3 lg:w-3/4">
        {conversationId ? (
          <ConversationView key={conversationId} conversationId={conversationId} />
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center text-text-secondary p-8">
            <MessageCircleIcon className="w-24 h-24 mb-4 opacity-50" />
            <h2 className="text-xl font-semibold text-text-primary">Select a conversation</h2>
            <p>Choose from your existing conversations or start a new one.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Messages;