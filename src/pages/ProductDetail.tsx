
import React from 'react';
import { useParams } from 'react-router-dom';
import Header from '@/components/layout/Header';
import { useAuth } from '@/contexts/AuthContext';
import { useProduct } from '@/hooks/useProduct';
import ProductHeader from '@/components/products/ProductHeader';
import KeywordManager from '@/components/products/KeywordManager';
import { Skeleton } from '@/components/ui/skeleton';
import { AlertCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  
  // Fetch product data
  const { data: product, isLoading: isLoadingProduct, isError: isErrorProduct } = useProduct(id, user?.id);

  if (!id || !user) {
    return (
      <div className="flex flex-col min-h-screen">
        <Header />
        <div className="flex-1 p-6 flex items-center justify-center">
          <Alert variant="destructive" className="max-w-md">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              Unable to load the product. Please try again later.
            </AlertDescription>
          </Alert>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1 p-6">
        {isErrorProduct ? (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertTitle>Error</AlertTitle>
            <AlertDescription>
              Failed to load product information. Please try again later.
            </AlertDescription>
          </Alert>
        ) : isLoadingProduct ? (
          <ProductLoadingSkeleton />
        ) : (
          <>
            <ProductHeader product={product} />
            <KeywordManager productId={id} userId={user.id} />
          </>
        )}
      </div>
    </div>
  );
};

const ProductLoadingSkeleton = () => {
  return (
    <div>
      <div className="mb-6">
        <Skeleton className="h-10 w-32 mb-4" />
        <Skeleton className="h-8 w-64 mb-1" />
        <Skeleton className="h-6 w-48 mb-2" />
        <Skeleton className="h-4 w-96" />
      </div>
      <Skeleton className="h-96 w-full rounded-lg" />
    </div>
  );
};

export default ProductDetail;
