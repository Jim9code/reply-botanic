
import React from 'react';
import { MessageCircle, Twitter, MessagesSquare, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import AnimatedCard from '@/components/ui/AnimatedCard';

type Platform = 'twitter' | 'reddit';

type Conversation = {
  id: string;
  platform: Platform;
  author: string;
  content: string;
  keywords: string[];
  timestamp: string;
  url: string;
};

interface ConversationListProps {
  conversations: Conversation[];
}

const PlatformIcon = ({ platform }: { platform: Platform }) => {
  if (platform === 'twitter') {
    return <Twitter className="h-4 w-4 text-[#1DA1F2]" />;
  }
  return <MessagesSquare className="h-4 w-4 text-[#FF4500]" />;
};

const ConversationItem: React.FC<{ conversation: Conversation }> = ({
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
          {conversation.keywords.map((keyword) => (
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
          <div className="text-center py-12 text-replyx-muted-foreground">
            <MessageCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p>No conversations found</p>
            <p className="text-sm mt-1">Conversations matching your keywords will appear here</p>
          </div>
        ) : (
          conversations.map((conversation) => (
            <ConversationItem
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
