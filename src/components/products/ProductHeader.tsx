
import React from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Product } from '@/hooks/useProduct';
import { Skeleton } from '@/components/ui/skeleton';

interface ProductHeaderProps {
  product: Product | null;
}

const ProductHeader: React.FC<ProductHeaderProps> = ({ product }) => {
  const navigate = useNavigate();
  
  return (
    <div className="mb-6">
      <Button 
        variant="outline" 
        onClick={() => navigate('/products')}
        className="mb-4"
      >
        Back to Products
      </Button>
      {product ? (
        <>
          <h1 className="text-2xl font-bold mb-1">{product.name}</h1>
          {product.website_url && (
            <a
              href={product.website_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 hover:underline mb-2 inline-block"
            >
              {product.website_url}
            </a>
          )}
          <p className="text-replyx-muted-foreground">
            Add keywords related to your product to monitor conversations
          </p>
        </>
      ) : (
        <>
          <Skeleton className="h-8 w-64 mb-1" />
          <Skeleton className="h-6 w-48 mb-2" />
          <Skeleton className="h-4 w-96" />
        </>
      )}
    </div>
  );
};

export default ProductHeader;
