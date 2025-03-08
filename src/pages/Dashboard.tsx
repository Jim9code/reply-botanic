
import React from 'react';
import { BarChart2, MessageCircle, TrendingUp, Zap } from 'lucide-react';
import Header from '@/components/layout/Header';
import AnalyticsCard from '@/components/dashboard/AnalyticsCard';
import KeywordList from '@/components/dashboard/KeywordList';
import ConversationList from '@/components/dashboard/ConversationList';
import AnimatedCard from '@/components/ui/AnimatedCard';

// Sample data
const sampleKeywords = [
  { id: '1', text: 'software development', count: 24 },
  { id: '2', text: 'react.js', count: 18 },
  { id: '3', text: 'web design', count: 12 },
];

const sampleConversations = [
  {
    id: '1',
    platform: 'twitter' as const,
    author: '@dev_enthusiast',
    content: 'Looking for recommendations on the best software development courses online. Any suggestions?',
    keywords: ['software development'],
    timestamp: '2 hours ago',
    url: '#',
  },
  {
    id: '2',
    platform: 'reddit' as const,
    author: 'u/webdev_pro',
    content: 'Just finished building my first React.js project. The component-based architecture is amazing for organizing code!',
    keywords: ['react.js'],
    timestamp: '5 hours ago',
    url: '#',
  },
  {
    id: '3',
    platform: 'twitter' as const,
    author: '@designmatters',
    content: 'What web design trends are you all following in 2023? Seeing a lot of glassmorphism and 3D elements lately.',
    keywords: ['web design'],
    timestamp: '1 day ago',
    url: '#',
  },
];

const Dashboard = () => {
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
            value={sampleKeywords.length}
            icon={<TrendingUp className="h-5 w-5 text-replyx-primary" />}
            change={{ value: 10, isPositive: true }}
            description="vs. last week"
          />
          <AnalyticsCard
            title="Conversations"
            value={42}
            icon={<MessageCircle className="h-5 w-5 text-replyx-primary" />}
            change={{ value: 23, isPositive: true }}
            description="vs. last week"
          />
          <AnalyticsCard
            title="Replies Sent"
            value={18}
            icon={<Zap className="h-5 w-5 text-replyx-primary" />}
            change={{ value: 5, isPositive: false }}
            description="vs. last week"
          />
          <AnalyticsCard
            title="Engagement Rate"
            value="24%"
            icon={<BarChart2 className="h-5 w-5 text-replyx-primary" />}
            change={{ value: 12, isPositive: true }}
            description="vs. last week"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <KeywordList initialKeywords={sampleKeywords} />
          </div>
          <div className="lg:col-span-2">
            <ConversationList conversations={sampleConversations} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
