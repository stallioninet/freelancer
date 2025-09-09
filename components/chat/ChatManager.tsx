
import React, { useContext } from 'react';
import { ChatContext } from '../../contexts/ChatContext';
import ChatWindow from './ChatWindow';

const ChatManager: React.FC = () => {
  const chatContext = useContext(ChatContext);

  if (!chatContext) return null;

  const { openChats } = chatContext;
  
  // Display a maximum of 3-4 windows to avoid clutter.
  // The first chat in the array is the most recently focused one.
  const MAX_CHAT_WINDOWS = 3;
  const visibleChats = openChats.slice(0, MAX_CHAT_WINDOWS);

  return (
    <div className="fixed bottom-0 right-0 flex items-end z-40 p-4 space-x-4 pointer-events-none">
      {visibleChats.map((userId, index) => (
        <div 
          key={userId} 
          className="pointer-events-auto"
          style={{ transform: `translateX(-${index * 0}px)` }} // Adjust stacking if needed
        >
          <ChatWindow userId={userId} />
        </div>
      ))}
    </div>
  );
};

export default ChatManager;