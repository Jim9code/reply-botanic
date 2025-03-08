
import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MessageCircle, Twitter, MessagesSquare, Filter, Search, Bot, ArrowUpRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

type Platform = 'twitter' | 'reddit';

type Conversation = {
  id: string;
  platform: Platform;
  author: string;
  content: string;
  keywords: string[];
  timestamp: string;
  url: string;
  hasReply: boolean;
};

const PlatformIcon = ({ platform }: { platform: Platform }) => {
  if (platform === 'twitter') {
    return <Twitter className="h-4 w-4 text-[#1DA1F2]" />;
  }
  return <MessagesSquare className="h-4 w-4 text-[#FF4500]" />;
};

const sampleConversations: Conversation[] = [
  {
    id: '1',
    platform: 'twitter',
    author: '@dev_enthusiast',
    content: 'Looking for recommendations on the best software development courses online. Any suggestions?',
    keywords: ['software development'],
    timestamp: '2 hours ago',
    url: '#',
    hasReply: false,
  },
  {
    id: '2',
    platform: 'reddit',
    author: 'u/webdev_pro',
    content: 'Just finished building my first React.js project. The component-based architecture is amazing for organizing code!',
    keywords: ['react.js'],
    timestamp: '5 hours ago',
    url: '#',
    hasReply: true,
  },
  {
    id: '3',
    platform: 'twitter',
    author: '@designmatters',
    content: 'What web design trends are you all following in 2023? Seeing a lot of glassmorphism and 3D elements lately.',
    keywords: ['web design'],
    timestamp: '1 day ago',
    url: '#',
    hasReply: true,
  },
  {
    id: '4',
    platform: 'reddit',
    author: 'u/project_lead',
    content: 'Our team is looking for a good project management tool that integrates well with GitHub. Any recommendations?',
    keywords: ['project management'],
    timestamp: '2 days ago',
    url: '#',
    hasReply: false,
  },
  {
    id: '5',
    platform: 'twitter',
    author: '@marketing_guru',
    content: 'Just published a comprehensive guide on digital marketing strategies for 2023. Check it out!',
    keywords: ['digital marketing'],
    timestamp: '3 days ago',
    url: '#',
    hasReply: false,
  },
];

const ConversationsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'twitter' | 'reddit'>('all');
  const [replyFilter, setReplyFilter] = useState<'all' | 'replied' | 'unreplied'>('all');

  const filteredConversations = sampleConversations.filter((conversation) => {
    const matchesSearch = conversation.content
      .toLowerCase()
      .includes(searchTerm.toLowerCase()) || conversation.author
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesPlatform = filter === 'all' || conversation.platform === filter;
    const matchesReply =
      replyFilter === 'all' ||
      (replyFilter === 'replied' && conversation.hasReply) ||
      (replyFilter === 'unreplied' && !conversation.hasReply);

    return matchesSearch && matchesPlatform && matchesReply;
  });

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1">Conversations</h1>
          <p className="text-replyx-muted-foreground">
            Track and respond to conversations that mention your keywords
          </p>
        </div>

        <AnimatedCard>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-replyx-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search conversations..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <div className="flex items-center border rounded-md p-1 bg-replyx-muted/20">
                <Button
                  variant={filter === 'all' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setFilter('all')}
                  className="rounded-sm"
                >
                  All
                </Button>
                <Button
                  variant={filter === 'twitter' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setFilter('twitter')}
                  className="rounded-sm"
                >
                  <Twitter className="h-4 w-4 mr-1" />
                  Twitter
                </Button>
                <Button
                  variant={filter === 'reddit' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setFilter('reddit')}
                  className="rounded-sm"
                >
                  <MessagesSquare className="h-4 w-4 mr-1" />
                  Reddit
                </Button>
              </div>
              <div className="flex items-center border rounded-md p-1 bg-replyx-muted/20">
                <Button
                  variant={replyFilter === 'all' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setReplyFilter('all')}
                  className="rounded-sm"
                >
                  All
                </Button>
                <Button
                  variant={replyFilter === 'replied' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setReplyFilter('replied')}
                  className="rounded-sm"
                >
                  Replied
                </Button>
                <Button
                  variant={replyFilter === 'unreplied' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setReplyFilter('unreplied')}
                  className="rounded-sm"
                >
                  Unreplied
                </Button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4">
            {filteredConversations.length === 0 ? (
              <div className="text-center py-12">
                <MessageCircle className="h-12 w-12 mx-auto mb-3 text-replyx-muted-foreground opacity-50" />
                <p className="text-lg font-medium">No conversations found</p>
                <p className="text-replyx-muted-foreground mt-1">
                  Try adjusting your search filters
                </p>
              </div>
            ) : (
              filteredConversations.map((conversation) => (
                <div
                  key={conversation.id}
                  className="border rounded-lg p-4 hover:border-replyx-primary/40 transition-colors"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <PlatformIcon platform={conversation.platform} />
                      <span className="font-medium">{conversation.author}</span>
                      {conversation.hasReply && (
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
                  <div className="flex items-center justify-between mt-2">
                    <Button variant="outline" size="sm" asChild>
                      <a href={conversation.url} target="_blank" rel="noopener noreferrer">
                        <ArrowUpRight className="h-4 w-4 mr-1" />
                        View Original
                      </a>
                    </Button>
                    <Button variant="default" size="sm">
                      <Bot className="h-4 w-4 mr-1" />
                      {conversation.hasReply ? 'View Reply' : 'Generate Reply'}
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </AnimatedCard>
      </div>
    </div>
  );
};

export default ConversationsPage;
