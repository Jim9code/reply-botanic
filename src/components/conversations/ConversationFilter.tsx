
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, Twitter, MessagesSquare } from 'lucide-react';

interface ConversationFilterProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
  filter: 'all' | 'twitter' | 'reddit';
  setFilter: (value: 'all' | 'twitter' | 'reddit') => void;
  replyFilter: 'all' | 'replied' | 'unreplied';
  setReplyFilter: (value: 'all' | 'replied' | 'unreplied') => void;
}

const ConversationFilter = ({
  searchTerm,
  setSearchTerm,
  filter,
  setFilter,
  replyFilter,
  setReplyFilter,
}: ConversationFilterProps) => {
  return (
    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
      <div className="relative w-full md:w-96">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-replyx-muted-foreground h-4 w-4" />
        <Input
          placeholder="Search conversations..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>
      <div className="flex flex-wrap gap-2">
        <div className="flex items-center border rounded-md p-1 bg-replyx-muted/20">
          <Button
            variant={filter === 'all' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setFilter('all')}
            className="rounded-sm"
          >
            All
          </Button>
          <Button
            variant={filter === 'twitter' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setFilter('twitter')}
            className="rounded-sm"
          >
            <Twitter className="h-4 w-4 mr-1" />
            Twitter
          </Button>
          <Button
            variant={filter === 'reddit' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setFilter('reddit')}
            className="rounded-sm"
          >
            <MessagesSquare className="h-4 w-4 mr-1" />
            Reddit
          </Button>
        </div>
        <div className="flex items-center border rounded-md p-1 bg-replyx-muted/20">
          <Button
            variant={replyFilter === 'all' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setReplyFilter('all')}
            className="rounded-sm"
          >
            All
          </Button>
          <Button
            variant={replyFilter === 'replied' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setReplyFilter('replied')}
            className="rounded-sm"
          >
            Replied
          </Button>
          <Button
            variant={replyFilter === 'unreplied' ? 'default' : 'ghost'}
            size="sm"
            onClick={() => setReplyFilter('unreplied')}
            className="rounded-sm"
          >
            Unreplied
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ConversationFilter;
