
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { 
  Keyword, 
  addKeyword, 
  updateKeyword, 
  deleteKeyword, 
  toggleKeywordStatus 
} from '@/services/keywordService';

export const useProductKeywords = (productId: string | undefined, userId: string | undefined) => {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  // Fix the type instantiation issue by providing explicit return types and avoiding complex inference
  const keywordsQuery = useQuery({
    queryKey: ['product-keywords', productId || ''],
    queryFn: async () => {
      if (!productId) {
        return [] as Keyword[];
      }
      
      try {
        const { data, error } = await supabase
          .from('keywords')
          .select('*')
          .eq('product_id', productId)
          .order('created_at', { ascending: false });

        if (error) {
          throw error;
        }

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
    enabled: Boolean(productId) && Boolean(userId),
  });

  // Add keyword mutation
  const addKeywordMutation = useMutation({
    mutationFn: async (text: string) => {
      try {
        if (!userId || !productId) throw new Error("User or product ID is missing");
        
        const { data, error } = await supabase
          .from('keywords')
          .insert([{ 
            text, 
            user_id: userId, 
            product_id: productId 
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
      queryClient.invalidateQueries({ queryKey: ['product-keywords', productId] });
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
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
      queryClient.invalidateQueries({ queryKey: ['product-keywords', productId] });
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
    },
  });

  // Delete keyword mutation
  const deleteKeywordMutation = useMutation({
    mutationFn: deleteKeyword,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product-keywords', productId] });
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
    },
  });

  // Toggle keyword status mutation
  const toggleStatusMutation = useMutation({
    mutationFn: ({ keywordId, status }: { keywordId: string; status: 'active' | 'paused' }) => 
      toggleKeywordStatus(keywordId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['product-keywords', productId] });
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
    },
  });

  return {
    keywords: keywordsQuery.data || [],
    isLoading: keywordsQuery.isLoading,
    isError: keywordsQuery.isError,
    error: keywordsQuery.error,
    addKeywordMutation,
    updateKeywordMutation,
    deleteKeywordMutation,
    toggleStatusMutation
  };
};
