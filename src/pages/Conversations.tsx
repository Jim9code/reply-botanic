
import React, { useState, useEffect } from 'react';
import Header from '@/components/layout/Header';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { fetchConversations, markConversationAsReplied, Conversation, Platform } from '@/services/conversationService';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';
import ConversationFilter from '@/components/conversations/ConversationFilter';
import ConversationList from '@/components/conversations/ConversationList';

type FilterType = 'all' | 'twitter' | 'reddit';
type ReplyFilterType = 'all' | 'replied' | 'unreplied';

const ConversationsPage = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState<FilterType>('all');
  const [replyFilter, setReplyFilter] = useState<ReplyFilterType>('all');
  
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
  }, [user, toast]);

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
          <ConversationFilter
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filter={filter}
            setFilter={setFilter}
            replyFilter={replyFilter}
            setReplyFilter={setReplyFilter}
          />

          <ConversationList 
            conversations={filteredConversations}
            isLoading={isLoading}
            onMarkAsReplied={handleMarkAsReplied}
          />
        </AnimatedCard>
      </div>
    </div>
  );
};

export default ConversationsPage;
