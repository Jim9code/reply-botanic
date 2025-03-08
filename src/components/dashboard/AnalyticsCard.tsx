
import React from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import AnimatedCard from '@/components/ui/AnimatedCard';

interface AnalyticsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: {
    value: number;
    isPositive: boolean;
  };
  description?: string;
  className?: string;
}

const AnalyticsCard: React.FC<AnalyticsCardProps> = ({
  title,
  value,
  icon,
  change,
  description,
  className,
}) => {
  return (
    <AnimatedCard className={cn('overflow-hidden', className)}>
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-sm font-medium text-replyx-muted-foreground">{title}</h3>
        <div className="h-9 w-9 flex items-center justify-center rounded-lg bg-replyx-muted/50">
          {icon}
        </div>
      </div>
      
      <div className="flex flex-col">
        <span className="text-2xl sm:text-3xl font-bold">{value}</span>
        
        {change && (
          <div className="flex items-center mt-1.5">
            <div
              className={cn(
                'flex items-center text-xs font-medium px-2 py-0.5 rounded-full',
                change.isPositive
                  ? 'text-green-700 bg-green-100'
                  : 'text-red-700 bg-red-100'
              )}
            >
              {change.isPositive ? (
                <ArrowUp className="h-3 w-3 mr-1" />
              ) : (
                <ArrowDown className="h-3 w-3 mr-1" />
              )}
              <span>{Math.abs(change.value)}%</span>
            </div>
            {description && (
              <span className="text-xs text-replyx-muted-foreground ml-2">
                {description}
              </span>
            )}
          </div>
        )}
      </div>
    </AnimatedCard>
  );
};

export default AnalyticsCard;
