
import React from 'react';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';
import { Product } from '@/hooks/useProduct';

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
      {product && (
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
      )}
    </div>
  );
};

export default ProductHeader;
