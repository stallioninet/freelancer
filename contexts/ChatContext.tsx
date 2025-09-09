
import React, { createContext, useState, useCallback, useContext, useMemo } from 'react';
import { MOCK_CONVERSATIONS, MOCK_USERS } from '../constants';
import type { User, Conversation, EnrichedConversation, Message } from '../types';
import { AuthContext } from './AuthContext';


/**
 * @typedef {object} ChatContextType
 * @property {EnrichedConversation[]} conversations - Array of all active conversations for the current user.
 * @property {number[]} openChats - Array of user IDs for currently open chat windows.
 * @property {(userId: number) => void} openChat - Opens a chat window with a specific user.
 * @property {(userId: number) => void} closeChat - Closes a chat window.
 * @property {(conversationId: string, text: string) => void} sendMessage - Sends a message in a conversation.
 * @property {(conversationId: string) => void} acceptRequest - Accepts a pending chat request.
 * @property {(conversationId: string) => void} declineRequest - Declines a pending chat request.
 * @property {(userId: number) => void} blockUser - Blocks a user, hiding the conversation.
 * @property {(conversationId: string, archiveStatus: boolean) => void} archiveConversation - Toggles the archive status of a conversation.
 * @property {(conversationId: string, muteStatus: boolean) => void} muteConversation - Toggles the mute status of a conversation.
 * @property {(userId: number) => EnrichedConversation | undefined} getConversationByUserId - Retrieves a conversation by the other participant's ID.
 * @property {(conversationId: string) => EnrichedConversation | undefined} getConversationById - Retrieves a conversation by its unique ID.
 */
interface ChatContextType {
  conversations: EnrichedConversation[];
  openChats: number[]; // List of other user IDs
  openChat: (userId: number) => void;
  closeChat: (userId: number) => void;
  sendMessage: (conversationId: string, text: string) => void;
  acceptRequest: (conversationId: string) => void;
  declineRequest: (conversationId: string) => void;
  blockUser: (userId: number) => void;
  archiveConversation: (conversationId: string, archiveStatus: boolean) => void;
  muteConversation: (conversationId: string, muteStatus: boolean) => void;
  getConversationByUserId: (userId: number) => EnrichedConversation | undefined;
  getConversationById: (conversationId: string) => EnrichedConversation | undefined;
}
/**
 * @type {React.Context<ChatContextType | null>}
 * @description Context for managing the real-time chat state and actions.
 */
export const ChatContext = createContext<ChatContextType | null>(null);

const getConversationId = (userId1: number, userId2: number) => {
    return [userId1, userId2].sort().join('-');
};

/**
 * @component ChatProvider
 * @description Provides chat state and methods to its children. It manages all conversations,
 * open chat windows, and actions like sending messages or blocking users.
 * @param {object} props
 * @param {React.ReactNode} props.children - The child components that need access to the chat context.
 * @returns {React.ReactElement} The provider component.
 */
export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { currentUser } = useContext(AuthContext) || {};
    const [conversations, setConversations] = useState<Conversation[]>(MOCK_CONVERSATIONS);
    const [openChats, setOpenChats] = useState<number[]>([]);

    // REFACTORED: Derive enriched conversations directly instead of using a separate state and effect.
    // This ensures data is always synchronized in a single render pass.
    const enrichedConversations = useMemo(() => {
        if (!currentUser) {
            return [];
        }

        return conversations
            .filter(c => c.status !== 'blocked')
            .map(convo => {
                const otherParticipantId = convo.participantIds.find(id => id !== currentUser.id);
                const otherParticipant = MOCK_USERS.find(u => u.id === otherParticipantId);
                if (!otherParticipant) return null; // Should not happen with mock data
                
                const { participantIds, ...rest } = convo;
                return {
                    ...rest,
                    otherParticipant,
                };
            }).filter((c): c is EnrichedConversation => c !== null);
    }, [conversations, currentUser]);


    const getConversationByUserId = useCallback((userId: number): EnrichedConversation | undefined => {
        return enrichedConversations.find(c => c.otherParticipant.id === userId);
    }, [enrichedConversations]);
    
    const getConversationById = useCallback((conversationId: string): EnrichedConversation | undefined => {
        return enrichedConversations.find(c => c.id === conversationId);
    }, [enrichedConversations]);

    const openChat = useCallback((userId: number) => {
        if (!currentUser) return;
        
        const conversationId = getConversationId(currentUser.id, userId);

        setConversations(prevConvos => {
            const convoExists = prevConvos.some(c => c.id === conversationId);
            if (!convoExists) {
                 const newConversation: Conversation = {
                    id: conversationId,
                    participantIds: [currentUser.id, userId],
                    messages: [{
                        id: Date.now(),
                        senderId: currentUser.id,
                        text: `Hi! I'd like to discuss a project.`,
                        timestamp: 'Just now'
                    }],
                    status: 'pending',
                    archived: false,
                    muted: false,
                };
                return [...prevConvos, newConversation];
            }
            return prevConvos;
        });
        
        setOpenChats(prev => {
            if (prev.includes(userId)) {
                return [userId, ...prev.filter(id => id !== userId)];
            }
            return [userId, ...prev];
        });
    }, [currentUser]);

    const closeChat = useCallback((userId: number) => {
        setOpenChats(prev => prev.filter(id => id !== userId));
    }, []);

    const sendMessage = useCallback((conversationId: string, text: string) => {
        if (!currentUser) return;

        const newMessage: Message = {
            id: Date.now(),
            senderId: currentUser.id,
            text,
            timestamp: "Just now"
        };
        
        setConversations(prev => prev.map(c => {
            if (c.id === conversationId) {
                // Also unarchive on new message
                return { ...c, messages: [...c.messages, newMessage], archived: false };
            }
            return c;
        }));
    }, [currentUser]);

    const acceptRequest = useCallback((conversationId: string) => {
        setConversations(prev => prev.map(c => 
            c.id === conversationId ? { ...c, status: 'active' } : c
        ));
    }, []);

    const declineRequest = useCallback((conversationId: string) => {
        setConversations(prev => prev.map(c => 
            c.id === conversationId ? { ...c, status: 'pending', archived: true, muted: true } : c
        ));
    }, []);
    
    const blockUser = useCallback((userId: number) => {
       if (!currentUser) return;
       const conversationId = getConversationId(currentUser.id, userId);
       setConversations(prev => prev.map(c => 
            c.id === conversationId ? { ...c, status: 'blocked' } : c
       ));
       closeChat(userId);
    }, [currentUser, closeChat]);

    const archiveConversation = useCallback((conversationId: string, archiveStatus: boolean) => {
        setConversations(prev => prev.map(c => 
            c.id === conversationId ? { ...c, archived: archiveStatus } : c
        ));
    }, []);

    const muteConversation = useCallback((conversationId: string, muteStatus: boolean) => {
        setConversations(prev => prev.map(c => 
            c.id === conversationId ? { ...c, muted: muteStatus } : c
        ));
    }, []);


    const value = useMemo(() => ({
        conversations: enrichedConversations,
        openChats,
        openChat,
        closeChat,
        sendMessage,
        acceptRequest,
        declineRequest,
        blockUser,
        archiveConversation,
        muteConversation,
        getConversationByUserId,
        getConversationById,
    }), [
        enrichedConversations,
        openChats,
        openChat,
        closeChat,
        sendMessage,
        acceptRequest,
        declineRequest,
        blockUser,
        archiveConversation,
        muteConversation,
        getConversationByUserId,
        getConversationById
    ]);

    return (
        <ChatContext.Provider value={value}>
            {children}
        </ChatContext.Provider>
    );
};
