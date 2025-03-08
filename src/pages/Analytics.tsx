
import React from 'react';
import Header from '@/components/layout/Header';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { Button } from '@/components/ui/button';
import { 
  BarChart2, 
  Calendar, 
  Download, 
  TrendingUp, 
  MessageCircle, 
  Zap, 
  ArrowRight 
} from 'lucide-react';

const AnalyticsPage = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1 p-6">
        <div className="mb-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold mb-1">Analytics</h1>
            <p className="text-replyx-muted-foreground">
              Track the performance of your social media engagement
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              <span>Last 30 days</span>
            </Button>
            <Button variant="outline" className="flex items-center gap-2">
              <Download className="h-4 w-4" />
              <span>Export</span>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <AnimatedCard className="p-5">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-sm font-medium text-replyx-muted-foreground">Active Keywords</h3>
              <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-replyx-muted/50">
                <TrendingUp className="h-5 w-5 text-replyx-primary" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-bold">5</span>
              <div className="flex items-center mt-1.5">
                <div className="flex items-center text-xs font-medium px-2 py-0.5 rounded-full text-green-700 bg-green-100">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  <span>10%</span>
                </div>
                <span className="text-xs text-replyx-muted-foreground ml-2">
                  vs. last month
                </span>
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard className="p-5">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-sm font-medium text-replyx-muted-foreground">Conversations</h3>
              <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-replyx-muted/50">
                <MessageCircle className="h-5 w-5 text-replyx-primary" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-bold">42</span>
              <div className="flex items-center mt-1.5">
                <div className="flex items-center text-xs font-medium px-2 py-0.5 rounded-full text-green-700 bg-green-100">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  <span>23%</span>
                </div>
                <span className="text-xs text-replyx-muted-foreground ml-2">
                  vs. last month
                </span>
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard className="p-5">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-sm font-medium text-replyx-muted-foreground">Replies Sent</h3>
              <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-replyx-muted/50">
                <Zap className="h-5 w-5 text-replyx-primary" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-bold">18</span>
              <div className="flex items-center mt-1.5">
                <div className="flex items-center text-xs font-medium px-2 py-0.5 rounded-full text-red-700 bg-red-100">
                  <TrendingUp className="h-3 w-3 mr-1" style={{ transform: 'rotate(180deg)' }} />
                  <span>5%</span>
                </div>
                <span className="text-xs text-replyx-muted-foreground ml-2">
                  vs. last month
                </span>
              </div>
            </div>
          </AnimatedCard>

          <AnimatedCard className="p-5">
            <div className="flex items-start justify-between mb-4">
              <h3 className="text-sm font-medium text-replyx-muted-foreground">Engagement Rate</h3>
              <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-replyx-muted/50">
                <BarChart2 className="h-5 w-5 text-replyx-primary" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-bold">24%</span>
              <div className="flex items-center mt-1.5">
                <div className="flex items-center text-xs font-medium px-2 py-0.5 rounded-full text-green-700 bg-green-100">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  <span>12%</span>
                </div>
                <span className="text-xs text-replyx-muted-foreground ml-2">
                  vs. last month
                </span>
              </div>
            </div>
          </AnimatedCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <AnimatedCard className="col-span-2">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Engagement Trends</h2>
              <Button variant="outline" size="sm">
                Monthly
              </Button>
            </div>
            
            <div className="h-72 flex items-center justify-center border border-dashed rounded-lg">
              <p className="text-replyx-muted-foreground">
                Engagement trend chart will be displayed here
              </p>
            </div>
          </AnimatedCard>

          <AnimatedCard>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Top Keywords</h2>
              <Button variant="link" size="sm" className="text-replyx-primary p-0 h-auto">
                View All
                <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </div>
            
            <div className="space-y-3">
              {['react.js', 'software development', 'web design', 'digital marketing', 'project management'].map((keyword, index) => (
                <div key={keyword} className="flex items-center justify-between p-3 bg-replyx-muted/20 rounded-lg">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm w-6">{index + 1}.</span>
                    <span className="font-medium">{keyword}</span>
                  </div>
                  <div className="text-replyx-muted-foreground text-sm">
                    {Math.floor(Math.random() * 30) + 5} mentions
                  </div>
                </div>
              ))}
            </div>
          </AnimatedCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <AnimatedCard>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Platform Distribution</h2>
              <Button variant="outline" size="sm">
                Last 30 Days
              </Button>
            </div>
            
            <div className="h-64 flex items-center justify-center border border-dashed rounded-lg">
              <p className="text-replyx-muted-foreground">
                Platform distribution chart will be displayed here
              </p>
            </div>
          </AnimatedCard>

          <AnimatedCard>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold">Reply Performance</h2>
              <Button variant="outline" size="sm">
                Last 30 Days
              </Button>
            </div>
            
            <div className="h-64 flex items-center justify-center border border-dashed rounded-lg">
              <p className="text-replyx-muted-foreground">
                Reply performance metrics will be displayed here
              </p>
            </div>
          </AnimatedCard>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsPage;
