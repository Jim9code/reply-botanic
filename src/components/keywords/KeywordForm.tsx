
import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

interface KeywordFormProps {
  newKeyword: string;
  setNewKeyword: (value: string) => void;
  onAddKeyword: () => void;
  isAddPending: boolean;
}

const KeywordForm = ({
  newKeyword,
  setNewKeyword,
  onAddKeyword,
  isAddPending
}: KeywordFormProps) => {
  return (
    <div className="flex gap-2">
      <Input
        placeholder="Add a new keyword"
        value={newKeyword}
        onChange={(e) => setNewKeyword(e.target.value)}
        className="w-full md:w-64"
        onKeyDown={(e) => {
          if (e.key === 'Enter') onAddKeyword();
        }}
        disabled={isAddPending}
      />
      <Button 
        onClick={onAddKeyword}
        disabled={isAddPending || newKeyword.trim() === ''}
      >
        <Plus className="h-4 w-4 mr-1" />
        Add Keyword
      </Button>
    </div>
  );
};

export default KeywordForm;
