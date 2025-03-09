
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { Conversation } from '@/services/conversationService';
import DashboardConversationItem from './DashboardConversationItem';
import DashboardEmptyState from './DashboardEmptyState';

interface ConversationListProps {
  conversations: Conversation[];
}

const ConversationList: React.FC<ConversationListProps> = ({
  conversations,
}) => {
  return (
    <AnimatedCard>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <h3 className="text-lg font-semibold">Recent Conversations</h3>
          <Badge className="bg-replyx-primary/10 text-replyx-primary hover:bg-replyx-primary/20 rounded-full">
            {conversations.length}
          </Badge>
        </div>
        <Button variant="outline" size="sm" asChild>
          <a href="/conversations">View All</a>
        </Button>
      </div>

      <div className="space-y-3 max-h-[500px] overflow-y-auto hide-scrollbar pr-1">
        {conversations.length === 0 ? (
          <DashboardEmptyState />
        ) : (
          conversations.map((conversation) => (
            <DashboardConversationItem
              key={conversation.id}
              conversation={conversation}
            />
          ))
        )}
      </div>
    </AnimatedCard>
  );
};

export default ConversationList;
