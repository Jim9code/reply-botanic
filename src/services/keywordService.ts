
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export type Keyword = {
  id: string;
  text: string;
  count: number;
  status: 'active' | 'paused';
  performance: number;
};

export const fetchKeywords = async () => {
  try {
    const { data, error } = await supabase
      .from('keywords')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      throw error;
    }

    return data as Keyword[];
  } catch (error: any) {
    console.error('Error fetching keywords:', error.message);
    toast.error('Failed to load keywords');
    return [];
  }
};

export const addKeyword = async (text: string) => {
  try {
    // Get current user
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      throw new Error('User not authenticated');
    }

    const { data, error } = await supabase
      .from('keywords')
      .insert([{ text, user_id: user.id }])
      .select()
      .single();

    if (error) {
      throw error;
    }

    toast.success(`Keyword "${text}" added successfully`);
    return data as Keyword;
  } catch (error: any) {
    console.error('Error adding keyword:', error.message);
    
    if (error.code === '23505') {
      toast.error('This keyword already exists');
    } else {
      toast.error('Failed to add keyword');
    }
    
    throw error;
  }
};

export const updateKeyword = async (id: string, updates: Partial<Keyword>) => {
  try {
    const { data, error } = await supabase
      .from('keywords')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw error;
    }

    toast.success(`Keyword updated successfully`);
    return data as Keyword;
  } catch (error: any) {
    console.error('Error updating keyword:', error.message);
    toast.error('Failed to update keyword');
    throw error;
  }
};

export const deleteKeyword = async (id: string) => {
  try {
    const { error } = await supabase
      .from('keywords')
      .delete()
      .eq('id', id);

    if (error) {
      throw error;
    }

    toast.success('Keyword deleted successfully');
    return true;
  } catch (error: any) {
    console.error('Error deleting keyword:', error.message);
    toast.error('Failed to delete keyword');
    throw error;
  }
};

export const toggleKeywordStatus = async (id: string, currentStatus: 'active' | 'paused') => {
  const newStatus = currentStatus === 'active' ? 'paused' : 'active';
  
  try {
    const { data, error } = await supabase
      .from('keywords')
      .update({ status: newStatus })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw error;
    }

    toast.success(`Keyword ${newStatus === 'active' ? 'activated' : 'paused'}`);
    return data as Keyword;
  } catch (error: any) {
    console.error('Error toggling keyword status:', error.message);
    toast.error('Failed to update keyword status');
    throw error;
  }
};
