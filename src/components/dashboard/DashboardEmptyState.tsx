
import React from 'react';
import { MessageCircle } from 'lucide-react';

const DashboardEmptyState: React.FC = () => {
  return (
    <div className="text-center py-12 text-replyx-muted-foreground">
      <MessageCircle className="h-8 w-8 mx-auto mb-2 opacity-50" />
      <p>No conversations found</p>
      <p className="text-sm mt-1">Conversations matching your keywords will appear here</p>
    </div>
  );
};

export default DashboardEmptyState;
