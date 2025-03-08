
import React from 'react';
import { Input } from '@/components/ui/input';

interface KeywordSearchProps {
  searchTerm: string;
  setSearchTerm: (value: string) => void;
}

const KeywordSearch = ({ searchTerm, setSearchTerm }: KeywordSearchProps) => {
  return (
    <div className="flex-1 max-w-md">
      <Input
        placeholder="Search keywords..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="w-full"
      />
    </div>
  );
};

export default KeywordSearch;
