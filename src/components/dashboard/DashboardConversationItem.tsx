
import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import PlatformIcon from './PlatformIcon';
import { Conversation } from '@/services/conversationService';

interface DashboardConversationItemProps {
  conversation: Conversation;
}

const DashboardConversationItem: React.FC<DashboardConversationItemProps> = ({
  conversation,
}) => {
  return (
    <div className="border border-gray-200 rounded-lg p-4 hover:border-replyx-primary/50 transition-colors">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <PlatformIcon platform={conversation.platform} />
          <span className="font-medium">{conversation.author}</span>
        </div>
        <span className="text-xs text-replyx-muted-foreground">
          {conversation.timestamp}
        </span>
      </div>
      <p className="text-sm mb-3 line-clamp-2">{conversation.content}</p>
      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-1">
          {conversation.keywords?.map((keyword) => (
            <Badge
              key={keyword}
              variant="outline"
              className="bg-replyx-muted/30 hover:bg-replyx-muted"
            >
              {keyword}
            </Badge>
          ))}
        </div>
        <Button variant="ghost" size="sm" className="text-replyx-primary hover:bg-replyx-muted/50" asChild>
          <a href={conversation.url} target="_blank" rel="noopener noreferrer">
            <ArrowUpRight className="h-4 w-4 mr-1" />
            View
          </a>
        </Button>
      </div>
    </div>
  );
};

export default DashboardConversationItem;
