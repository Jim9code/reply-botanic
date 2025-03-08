
import React from 'react';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { Button } from '@/components/ui/button';
import { BarChart2 } from 'lucide-react';

const KeywordPerformance = () => {
  return (
    <AnimatedCard className="mt-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Keyword Performance</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <BarChart2 className="h-4 w-4 mr-1" />
            Export Report
          </Button>
        </div>
      </div>
      
      <div className="h-64 flex items-center justify-center border border-dashed rounded-lg">
        <p className="text-replyx-muted-foreground">
          Keyword performance analytics will be displayed here
        </p>
      </div>
    </AnimatedCard>
  );
};

export default KeywordPerformance;
