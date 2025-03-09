
import React, { useState, useEffect } from 'react';
import Header from '@/components/layout/Header';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { MessageCircle, Twitter, MessagesSquare, ArrowUpRight, Bot } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { fetchConversations, Conversation, Platform, markConversationAsReplied } from '@/services/conversationService';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

const PlatformIcon = ({ platform }: { platform: Platform }) => {
  if (platform === 'twitter') {
    return <Twitter className="h-4 w-4 text-[#1DA1F2]" />;
  }
  return <MessagesSquare className="h-4 w-4 text-[#FF4500]" />;
};

const ConversationsPage = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<'all' | 'twitter' | 'reddit'>('all');
  const [replyFilter, setReplyFilter] = useState<'all' | 'replied' | 'unreplied'>('all');
  
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    const loadConversations = async () => {
      try {
        setIsLoading(true);
        const data = await fetchConversations();
        setConversations(data);
      } catch (error) {
        console.error('Error loading conversations:', error);
        toast({
          title: 'Error',
          description: 'Failed to load conversations',
          variant: 'destructive',
        });
      } finally {
        setIsLoading(false);
      }
    };

    if (user) {
      loadConversations();
    }
  }, [user]);

  const handleMarkAsReplied = async (id: string) => {
    try {
      await markConversationAsReplied(id);
      
      // Update the local state
      setConversations(prevConversations => 
        prevConversations.map(conv => 
          conv.id === id ? { ...conv, has_reply: true } : conv
        )
      );
      
      toast({
        title: 'Success',
        description: 'Conversation marked as replied',
      });
    } catch (error) {
      console.error('Error marking conversation as replied:', error);
      toast({
        title: 'Error',
        description: 'Failed to mark conversation as replied',
        variant: 'destructive',
      });
    }
  };

  const filteredConversations = conversations.filter((conversation) => {
    const matchesSearch = 
      conversation.content.toLowerCase().includes(searchTerm.toLowerCase()) || 
      conversation.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (conversation.keywords && conversation.keywords.some(k => 
        k.toLowerCase().includes(searchTerm.toLowerCase())
      ));
      
    const matchesPlatform = filter === 'all' || conversation.platform === filter;
    const matchesReply =
      replyFilter === 'all' ||
      (replyFilter === 'replied' && conversation.has_reply) ||
      (replyFilter === 'unreplied' && !conversation.has_reply);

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
            {isLoading ? (
              <div className="text-center py-12">
                <p className="text-replyx-muted-foreground">Loading conversations...</p>
              </div>
            ) : filteredConversations.length === 0 ? (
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
                        onClick={() => handleMarkAsReplied(conversation.id)}
                      >
                        <Bot className="h-4 w-4 mr-1" />
                        Generate Reply
                      </Button>
                    )}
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

// Fix missing import
import { Search } from 'lucide-react';

export default ConversationsPage;
