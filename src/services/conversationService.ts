
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

export type Platform = 'twitter' | 'reddit';

export type Conversation = {
  id: string;
  platform: Platform;
  author: string;
  content: string;
  url: string;
  timestamp: string;
  keyword_id: string;
  keywords?: string[];
  has_reply: boolean;
};

export const fetchConversations = async () => {
  try {
    const { data, error } = await supabase
      .from('conversations')
      .select(`
        *,
        keywords:keyword_id (text)
      `)
      .order('timestamp', { ascending: false });

    if (error) {
      throw error;
    }

    // Transform the data to match the expected format
    const conversations = data.map(item => ({
      ...item,
      keywords: item.keywords ? [item.keywords.text] : [],
      timestamp: new Date(item.timestamp).toLocaleString()
    }));

    return conversations as Conversation[];
  } catch (error: any) {
    console.error('Error fetching conversations:', error.message);
    toast.error('Failed to load conversations');
    return [];
  }
};

export const markConversationAsReplied = async (id: string) => {
  try {
    const { data, error } = await supabase
      .from('conversations')
      .update({ has_reply: true })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      throw error;
    }

    toast.success('Conversation marked as replied');
    return data as Conversation;
  } catch (error: any) {
    console.error('Error updating conversation:', error.message);
    toast.error('Failed to update conversation');
    throw error;
  }
};

export const subscribeToConversations = (callback: (conversation: Conversation) => void) => {
  const channel = supabase
    .channel('conversations-channel')
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'conversations'
      },
      async (payload) => {
        // Fetch the full conversation data with the keyword
        const { data } = await supabase
          .from('conversations')
          .select(`
            *,
            keywords:keyword_id (text)
          `)
          .eq('id', payload.new.id)
          .single();

        if (data) {
          const conversation = {
            ...data,
            keywords: data.keywords ? [data.keywords.text] : [],
            timestamp: new Date(data.timestamp).toLocaleString()
          };
          callback(conversation as Conversation);
        }
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
};
