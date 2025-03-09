
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/layout/Header';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';

interface Product {
  id: string;
  name: string;
  website_url: string | null;
  user_id: string;
  created_at: string;
}

const ProductsPage = () => {
  const [productName, setProductName] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const { toast } = useToast();
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  
  // Fetch products
  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      try {
        // Since Supabase types don't have a products table yet, we'll use a more generic approach
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        return data as Product[];
      } catch (error: any) {
        console.error('Error fetching products:', error.message);
        toast({
          title: 'Error',
          description: 'Failed to load products',
          variant: 'destructive',
        });
        return [];
      }
    },
    enabled: !!user,
  });

  // Add product mutation
  const addProductMutation = useMutation({
    mutationFn: async (newProduct: { name: string; website_url: string | null }) => {
      try {
        // Since Supabase types don't have a products table yet, we'll use a more generic approach
        const { data, error } = await supabase
          .from('products')
          .insert([{ ...newProduct, user_id: user?.id }])
          .select('*')
          .single();

        if (error) {
          throw error;
        }

        return data as Product;
      } catch (error: any) {
        console.error('Error adding product:', error.message);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
      setProductName('');
      setWebsiteUrl('');
      toast({
        title: 'Success',
        description: 'Product added successfully',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to add product',
        variant: 'destructive',
      });
    },
  });

  const handleAddProduct = () => {
    if (!productName.trim()) {
      toast({
        title: 'Error',
        description: 'Product name is required',
        variant: 'destructive',
      });
      return;
    }

    addProductMutation.mutate({
      name: productName.trim(),
      website_url: websiteUrl.trim() || null,
    });
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1">Products</h1>
          <p className="text-replyx-muted-foreground">
            Add your products and keywords to monitor conversations about them
          </p>
        </div>

        <AnimatedCard className="mb-6">
          <h2 className="text-lg font-semibold mb-4">Add New Product</h2>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="productName">Product Name</Label>
              <Input
                id="productName"
                placeholder="Enter your product name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                className="mt-1"
              />
            </div>
            
            <div>
              <Label htmlFor="websiteUrl">Website URL (optional)</Label>
              <Input
                id="websiteUrl"
                placeholder="https://example.com"
                value={websiteUrl}
                onChange={(e) => setWebsiteUrl(e.target.value)}
                className="mt-1"
              />
            </div>
            
            <Button 
              onClick={handleAddProduct}
              disabled={!productName.trim() || addProductMutation.isPending}
            >
              {addProductMutation.isPending ? 'Adding...' : 'Add Product'}
            </Button>
          </div>
        </AnimatedCard>

        <AnimatedCard>
          <h2 className="text-lg font-semibold mb-4">Your Products</h2>
          
          {isLoading ? (
            <div className="text-center py-8 text-replyx-muted-foreground">
              <p>Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-8 text-replyx-muted-foreground">
              <p>No products added yet</p>
              <p className="text-sm mt-1">Add your first product above</p>
            </div>
          ) : (
            <div className="space-y-4">
              {products.map((product) => (
                <ProductItem key={product.id} product={product} />
              ))}
            </div>
          )}
        </AnimatedCard>
      </div>
    </div>
  );
};

interface ProductItemProps {
  product: Product;
}

const ProductItem: React.FC<ProductItemProps> = ({ product }) => {
  const navigate = useNavigate();
  
  return (
    <div className="p-4 border rounded-lg hover:bg-replyx-muted/10 transition-colors">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-medium">{product.name}</h3>
          {product.website_url && (
            <a 
              href={product.website_url} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-blue-500 hover:underline"
            >
              {product.website_url}
            </a>
          )}
        </div>
        <Button onClick={() => navigate(`/products/${product.id}`)}>
          Manage Keywords
        </Button>
      </div>
    </div>
  );
};

export default ProductsPage;
