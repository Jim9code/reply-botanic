import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.10.1'

// Get environment variables
const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
const supabaseServiceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';

// Initialize Supabase client
const supabase = createClient(supabaseUrl, supabaseServiceKey);

// Mock function for fetching Twitter data (to be replaced with actual Twitter API integration)
async function fetchTwitterData(keyword: string) {
  // In a real implementation, you would use the Twitter API
  console.log(`Fetching Twitter data for keyword: ${keyword}`);
  
  // Return mock data for demonstration
  return [
    {
      platform: 'twitter',
      author: `@twitter_user_${Math.floor(Math.random() * 1000)}`,
      content: `This is a tweet about ${keyword} with some additional context.`,
      url: `https://twitter.com/user/status/${Date.now()}`,
      timestamp: new Date(),
    }
  ];
}

// Mock function for fetching Reddit data (to be replaced with actual Reddit API integration)
async function fetchRedditData(keyword: string) {
  // In a real implementation, you would use the Reddit API
  console.log(`Fetching Reddit data for keyword: ${keyword}`);
  
  // Return mock data for demonstration
  return [
    {
      platform: 'reddit',
      author: `u/reddit_user_${Math.floor(Math.random() * 1000)}`,
      content: `This is a Reddit post discussing ${keyword} and related topics.`,
      url: `https://reddit.com/r/subreddit/comments/${Date.now()}`,
      timestamp: new Date(),
    }
  ];
}

// Function to process conversations and store them in the database
async function processConversations(conversations: any[], keyword_id: string, user_id: string) {
  for (const conversation of conversations) {
    // Check if the conversation already exists
    const { data: existingConversation } = await supabase
      .from('conversations')
      .select('id')
      .eq('url', conversation.url)
      .single();

    if (existingConversation) {
      console.log('Conversation already exists:', conversation.url);
      continue;
    }

    // Insert the new conversation
    const { error } = await supabase
      .from('conversations')
      .insert({
        platform: conversation.platform,
        author: conversation.author,
        content: conversation.content,
        url: conversation.url,
        timestamp: conversation.timestamp,
        keyword_id,
        user_id,
      });

    if (error) {
      console.error('Error inserting conversation:', error);
    } else {
      console.log('Inserted new conversation:', conversation.url);
    }
  }
}

// Main function to fetch conversations for all keywords
async function fetchAllKeywordConversations() {
  // Get all active keywords
  const { data: keywords, error: keywordsError } = await supabase
    .from('keywords')
    .select('id, text, user_id')
    .eq('status', 'active');

  if (keywordsError) {
    console.error('Error fetching keywords:', keywordsError);
    return;
  }

  console.log(`Found ${keywords?.length || 0} active keywords`);

  for (const keyword of keywords || []) {
    console.log(`Processing keyword: ${keyword.text}`);

    try {
      // Fetch data from Twitter
      const twitterData = await fetchTwitterData(keyword.text);
      await processConversations(twitterData, keyword.id, keyword.user_id);

      // Fetch data from Reddit
      const redditData = await fetchRedditData(keyword.text);
      await processConversations(redditData, keyword.id, keyword.user_id);
    } catch (error) {
      console.error(`Error processing keyword ${keyword.text}:`, error);
    }
  }
}

// Handle HTTP requests
Deno.serve(async (req) => {
  try {
    // Parse the request body
    const body = await req.json();
    
    // If a specific keyword_id is provided, only fetch conversations for that keyword
    if (body.keyword_id) {
      const { data: keyword, error: keywordError } = await supabase
        .from('keywords')
        .select('id, text, user_id')
        .eq('id', body.keyword_id)
        .single();

      if (keywordError) {
        throw new Error(`Keyword not found: ${body.keyword_id}`);
      }

      console.log(`Fetching conversations for keyword: ${keyword.text}`);
      
      const twitterData = await fetchTwitterData(keyword.text);
      await processConversations(twitterData, keyword.id, keyword.user_id);
      
      const redditData = await fetchRedditData(keyword.text);
      await processConversations(redditData, keyword.id, keyword.user_id);
      
      return new Response(JSON.stringify({ 
        success: true, 
        message: `Fetched conversations for keyword: ${keyword.text}` 
      }), {
        headers: { "Content-Type": "application/json" },
      });
    } else {
      // Otherwise, fetch conversations for all keywords
      await fetchAllKeywordConversations();
      
      return new Response(JSON.stringify({ 
        success: true, 
        message: "Fetched conversations for all keywords" 
      }), {
        headers: { "Content-Type": "application/json" },
      });
    }
  } catch (error) {
    console.error("Error:", error.message);
    return new Response(JSON.stringify({ 
      success: false, 
      error: error.message 
    }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }
});
