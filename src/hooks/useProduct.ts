
import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';

export interface Product {
  id: string;
  name: string;
  website_url: string | null;
  user_id: string;
  created_at: string;
}

export const useProduct = (id: string | undefined, userId: string | undefined) => {
  const { toast } = useToast();
  const navigate = useNavigate();

  return useQuery({
    queryKey: ['product', id],
    queryFn: async (): Promise<Product | null> => {
      try {
        if (!id) return null;
        
        const { data, error } = await supabase
          .from('products')
          .select('*')
          .eq('id', id)
          .maybeSingle();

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
        return null;
      }
    },
    enabled: Boolean(id) && Boolean(userId),
  });
};
