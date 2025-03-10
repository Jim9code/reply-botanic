import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Header from '@/components/layout/Header';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/contexts/AuthContext';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { 
  Keyword, 
  fetchKeywords, 
  addKeyword, 
  updateKeyword, 
  deleteKeyword, 
  toggleKeywordStatus 
} from '@/services/keywordService';
import KeywordForm from '@/components/keywords/KeywordForm';
import KeywordTable from '@/components/keywords/KeywordTable';

interface Product {
  id: string;
  name: string;
  website_url: string | null;
  user_id: string;
  created_at: string;
}

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const [newKeyword, setNewKeyword] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  
  // Fetch product
  const { data: product, isLoading: isLoadingProduct } = useQuery({
    queryKey: ['product', id],
    queryFn: async () => {
      try {
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .single();

        if (error) {
          throw error;
        }

        return data as Product;
      } catch (error: any) {
        console.error('Error fetching product:', error.message);
        toast({
          title: 'Error',
          description: 'Failed to load product',
          variant: 'destructive',
        });
        navigate('/products');
        return null;
      }
    },
    enabled: !!id && !!user,
  });

  // Fetch keywords for this product with explicit type casting to avoid deep type instantiation
  const keywordsQuery = useQuery({
    queryKey: ['product-keywords', id] as const,
    queryFn: async () => {
      if (!id) return [] as Keyword[];
      
      try {
        const { data, error } = await supabase
          .from('keywords')
          .select('*')
          .eq('product_id', id)
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

        // Use a simplified type assertion
        return (data || []) as Keyword[];
      } catch (error: any) {
        console.error('Error fetching keywords:', error.message);
        toast({
          title: 'Error',
          description: 'Failed to load keywords',
          variant: 'destructive',
        });
        return [] as Keyword[];
      }
    },
    enabled: Boolean(id) && Boolean(user),
  });
  
  // Destructure the query results with defaults to avoid type issues
  const keywords = keywordsQuery.data || [];
  const isLoadingKeywords = keywordsQuery.isLoading;

  // Add keyword mutation
  const addKeywordMutation = useMutation({
    mutationFn: async (text: string) => {
      try {
        const { data, error } = await supabase
          .from('keywords')
          .insert([{ 
            text, 
            user_id: user?.id as string, 
            product_id: id as string 
          }])
          .select()
          .single();

        if (error) {
          throw error;
        }

        return data as Keyword;
      } catch (error: any) {
        console.error('Error adding keyword:', error.message);
        throw error;
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product-keywords', id] });
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
      setNewKeyword('');
      toast({
        title: 'Success',
        description: 'Keyword added successfully',
      });
    },
    onError: (error: any) => {
      toast({
        title: 'Error',
        description: error.message || 'Failed to add keyword',
        variant: 'destructive',
      });
    },
  });

  // Update keyword mutation
  const updateKeywordMutation = useMutation({
    mutationFn: ({ keywordId, text }: { keywordId: string; text: string }) => 
      updateKeyword(keywordId, { text }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product-keywords', id] });
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
      setEditingId(null);
      setEditText('');
    },
  });

  // Delete keyword mutation
  const deleteKeywordMutation = useMutation({
    mutationFn: deleteKeyword,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product-keywords', id] });
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
    },
  });

  // Toggle keyword status mutation
  const toggleStatusMutation = useMutation({
    mutationFn: ({ keywordId, status }: { keywordId: string; status: 'active' | 'paused' }) => 
      toggleKeywordStatus(keywordId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product-keywords', id] });
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
    },
  });

  const handleAddKeyword = () => {
    if (newKeyword.trim()) {
      addKeywordMutation.mutate(newKeyword.trim());
    }
  };

  const handleDeleteKeyword = (keywordId: string) => {
    deleteKeywordMutation.mutate(keywordId);
  };

  const handleEditClick = (keyword: Keyword) => {
    setEditingId(keyword.id);
    setEditText(keyword.text);
  };

  const handleSaveEdit = () => {
    if (editingId && editText.trim()) {
      updateKeywordMutation.mutate({ keywordId: editingId, text: editText.trim() });
    }
  };

  const handleToggleStatus = (keywordId: string, status: 'active' | 'paused') => {
    toggleStatusMutation.mutate({ keywordId, status });
  };

  const isLoading = isLoadingProduct || isLoadingKeywords;

  if (!id || !user) {
    return <div>Loading...</div>;
  }

  const filteredKeywords = keywords.filter((keyword) =>
    keyword.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1 p-6">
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

        <AnimatedCard>
          <div className="mb-6">
            <h2 className="text-lg font-semibold mb-4">Add Keywords for Your Product</h2>
            <KeywordForm
              newKeyword={newKeyword}
              setNewKeyword={setNewKeyword}
              onAddKeyword={handleAddKeyword}
              isAddPending={addKeywordMutation.isPending}
            />
          </div>

          <div>
            <h2 className="text-lg font-semibold mb-4">Product Keywords</h2>
            <Input
              type="text"
              placeholder="Search keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="mb-4 w-full"
            />

            <KeywordTable
              keywords={keywords}
              filteredKeywords={filteredKeywords}
              isLoading={isLoading}
              searchTerm={searchTerm}
              editingId={editingId}
              editText={editText}
              setEditText={setEditText}
              handleEditClick={handleEditClick}
              handleSaveEdit={handleSaveEdit}
              handleToggleStatus={handleToggleStatus}
              handleDeleteKeyword={handleDeleteKeyword}
              updateKeywordMutation={updateKeywordMutation}
              toggleStatusMutation={toggleStatusMutation}
              deleteKeywordMutation={deleteKeywordMutation}
            />
          </div>
        </AnimatedCard>
      </div>
    </div>
  );
};

export default ProductDetail;
