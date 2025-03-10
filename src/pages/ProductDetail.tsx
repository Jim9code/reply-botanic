
import React from 'react';
import { useParams } from 'react-router-dom';
import Header from '@/components/layout/Header';
import { useAuth } from '@/contexts/AuthContext';
import { useProduct } from '@/hooks/useProduct';
import ProductHeader from '@/components/products/ProductHeader';
import KeywordManager from '@/components/products/KeywordManager';

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  
  // Fetch product data
  const { data: product, isLoading: isLoadingProduct } = useProduct(id, user?.id);

  if (!id || !user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1 p-6">
        <ProductHeader product={product} />
        <KeywordManager productId={id} userId={user.id} />
      </div>
    </div>
  );
};

export default ProductDetail;
