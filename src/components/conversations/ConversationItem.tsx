
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowUpRight, Bot, Twitter, MessagesSquare } from 'lucide-react';
import { Conversation, Platform } from '@/services/conversationService';

interface ConversationItemProps {
  conversation: Conversation;
  onMarkAsReplied: (id: string) => Promise<void>;
}

const PlatformIcon = ({ platform }: { platform: Platform }) => {
  if (platform === 'twitter') {
    return <Twitter className="h-4 w-4 text-[#1DA1F2]" />;
  }
  return <MessagesSquare className="h-4 w-4 text-[#FF4500]" />;
};

const ConversationItem = ({ conversation, onMarkAsReplied }: ConversationItemProps) => {
  return (
    <div
      className="border rounded-lg p-4 hover:border-replyx-primary/40 transition-colors"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          <PlatformIcon platform={conversation.platform} />
          <span className="font-medium">{conversation.author}</span>
          {conversation.has_reply && (
            <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
              Replied
            </Badge>
          )}
        </div>
        <span className="text-sm text-replyx-muted-foreground">
          {conversation.timestamp}
        </span>
      </div>
      <p className="mb-4">{conversation.content}</p>
      <div className="flex flex-wrap gap-1 mb-4">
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
      <div className="flex items-center justify-between mt-2">
        <Button variant="outline" size="sm" asChild>
          <a href={conversation.url} target="_blank" rel="noopener noreferrer">
            <ArrowUpRight className="h-4 w-4 mr-1" />
            View Original
          </a>
        </Button>
        {conversation.has_reply ? (
          <Button variant="default" size="sm">
            <Bot className="h-4 w-4 mr-1" />
            View Reply
          </Button>
        ) : (
          <Button 
            variant="default" 
            size="sm"
            onClick={() => onMarkAsReplied(conversation.id)}
          >
            <Bot className="h-4 w-4 mr-1" />
            Generate Reply
          </Button>
        )}
      </div>
    </div>
  );
};

export default ConversationItem;
