
import React from 'react';
import { MessageCircle } from 'lucide-react';
import ConversationItem from './ConversationItem';
import { Conversation } from '@/services/conversationService';

interface ConversationListProps {
  conversations: Conversation[];
  isLoading: boolean;
  onMarkAsReplied: (id: string) => Promise<void>;
}

const ConversationList = ({ 
  conversations, 
  isLoading, 
  onMarkAsReplied 
}: ConversationListProps) => {
  if (isLoading) {
    return (
      <div className="text-center py-12">
        <p className="text-replyx-muted-foreground">Loading conversations...</p>
      </div>
    );
  }

  if (conversations.length === 0) {
    return (
      <div className="text-center py-12">
        <MessageCircle className="h-12 w-12 mx-auto mb-3 text-replyx-muted-foreground opacity-50" />
        <p className="text-lg font-medium">No conversations found</p>
        <p className="text-replyx-muted-foreground mt-1">
          Try adjusting your search filters
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4">
      {conversations.map((conversation) => (
        <ConversationItem
          key={conversation.id}
          conversation={conversation}
          onMarkAsReplied={onMarkAsReplied}
        />
      ))}
    </div>
  );
};

export default ConversationList;
