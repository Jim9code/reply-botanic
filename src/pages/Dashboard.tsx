
import React, { useEffect, useState } from 'react';
import { BarChart2, MessageCircle, TrendingUp, Zap } from 'lucide-react';
import Header from '@/components/layout/Header';
import AnalyticsCard from '@/components/dashboard/AnalyticsCard';
import KeywordList from '@/components/dashboard/KeywordList';
import ConversationList from '@/components/dashboard/ConversationList';
import { fetchConversations, Conversation, subscribeToConversations } from '@/services/conversationService';
import { useAuth } from '@/contexts/AuthContext';
import { useToast } from '@/hooks/use-toast';

const Dashboard = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(true);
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

  // Subscribe to real-time updates
  useEffect(() => {
    if (!user) return;

    const unsubscribe = subscribeToConversations((newConversation) => {
      setConversations(prev => [newConversation, ...prev]);
      toast({
        title: 'New Conversation',
        description: `New conversation found with keyword: ${newConversation.keywords?.[0]}`,
      });
    });

    return () => {
      unsubscribe();
    };
  }, [user]);

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1">Dashboard</h1>
          <p className="text-replyx-muted-foreground">
            Monitor your social media engagement and conversations
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <AnalyticsCard
            title="Active Keywords"
            value={0} // This should be updated with actual data
            icon={<TrendingUp className="h-5 w-5 text-replyx-primary" />}
            change={{ value: 10, isPositive: true }}
            description="vs. last week"
          />
          <AnalyticsCard
            title="Conversations"
            value={conversations.length}
            icon={<MessageCircle className="h-5 w-5 text-replyx-primary" />}
            change={{ value: 23, isPositive: true }}
            description="vs. last week"
          />
          <AnalyticsCard
            title="Replies Sent"
            value={conversations.filter(c => c.has_reply).length}
            icon={<Zap className="h-5 w-5 text-replyx-primary" />}
            change={{ value: 5, isPositive: false }}
            description="vs. last week"
          />
          <AnalyticsCard
            title="Engagement Rate"
            value={conversations.length > 0 ? `${Math.round((conversations.filter(c => c.has_reply).length / conversations.length) * 100)}%` : "0%"}
            icon={<BarChart2 className="h-5 w-5 text-replyx-primary" />}
            change={{ value: 12, isPositive: true }}
            description="vs. last week"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <KeywordList />
          </div>
          <div className="lg:col-span-2">
            <ConversationList conversations={conversations} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
