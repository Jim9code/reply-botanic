
import React from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Check } from 'lucide-react';

interface EditableKeywordProps {
  editText: string;
  setEditText: (value: string) => void;
  onSaveEdit: () => void;
  isUpdatePending: boolean;
}

const EditableKeyword = ({
  editText,
  setEditText,
  onSaveEdit,
  isUpdatePending
}: EditableKeywordProps) => {
  return (
    <div className="flex items-center gap-2">
      <Input
        value={editText}
        onChange={(e) => setEditText(e.target.value)}
        autoFocus
        className="w-full"
        onKeyDown={(e) => {
          if (e.key === 'Enter') onSaveEdit();
        }}
        disabled={isUpdatePending}
      />
      <Button 
        size="sm" 
        onClick={onSaveEdit}
        disabled={isUpdatePending || editText.trim() === ''}
      >
        <Check className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default EditableKeyword;
