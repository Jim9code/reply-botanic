
import React from 'react';
import { Package } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

const DashboardEmptyState: React.FC = () => {
  const navigate = useNavigate();
  
  return (
    <div className="text-center py-12 text-replyx-muted-foreground">
      <Package className="h-12 w-12 mx-auto mb-4 opacity-50" />
      <h3 className="text-lg font-medium mb-2">No products found</h3>
      <p className="mb-4">Add your product to start monitoring conversations about it</p>
      <Button onClick={() => navigate('/products')} className="mx-auto">
        Add Your Product
      </Button>
    </div>
  );
};

export default DashboardEmptyState;
