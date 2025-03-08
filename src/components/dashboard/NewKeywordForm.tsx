
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';

interface NewKeywordFormProps {
  newKeyword: string;
  setNewKeyword: (value: string) => void;
  handleAddKeyword: () => void;
  isAddPending: boolean;
}

const NewKeywordForm: React.FC<NewKeywordFormProps> = ({
  newKeyword,
  setNewKeyword,
  handleAddKeyword,
  isAddPending
}) => {
  return (
    <div className="flex gap-2 mb-4">
      <Input
        value={newKeyword}
        onChange={(e) => setNewKeyword(e.target.value)}
        placeholder="Add a new keyword"
        className="flex-1"
        onKeyDown={(e) => {
          if (e.key === 'Enter') handleAddKeyword();
        }}
        disabled={isAddPending}
      />
      <Button 
        onClick={handleAddKeyword} 
        disabled={isAddPending || newKeyword.trim() === ''}
      >
        <Plus className="h-4 w-4 mr-1" />
        Add
      </Button>
    </div>
  );
};

export default NewKeywordForm;
