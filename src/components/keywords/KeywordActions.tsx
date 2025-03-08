
import React from 'react';
import { Button } from '@/components/ui/button';
import { Edit, X } from 'lucide-react';
import { Keyword } from '@/services/keywordService';

interface KeywordActionsProps {
  keyword: Keyword;
  editingId: string | null;
  onEditClick: (keyword: Keyword) => void;
  onDeleteClick: (id: string) => void;
  isDeletePending: boolean;
  isTogglePending: boolean;
}

const KeywordActions = ({
  keyword,
  editingId,
  onEditClick,
  onDeleteClick,
  isDeletePending,
  isTogglePending
}: KeywordActionsProps) => {
  return (
    <div className="flex items-center justify-end gap-1">
      <Button
        size="sm"
        variant="ghost"
        className="h-8 w-8 p-0"
        onClick={() => keyword.status === 'active' ? 
          onDeleteClick(keyword.id) : onEditClick(keyword)}
        disabled={isTogglePending}
      >
        {keyword.status === 'active' ? (
          <span className="text-yellow-600">□</span>
        ) : (
          <span className="text-green-600">▶</span>
        )}
      </Button>
      <Button
        size="sm"
        variant="ghost"
        className="h-8 w-8 p-0"
        onClick={() => onEditClick(keyword)}
        disabled={Boolean(editingId) || isDeletePending}
      >
        <Edit className="h-4 w-4" />
      </Button>
      <Button
        size="sm"
        variant="ghost"
        className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
        onClick={() => onDeleteClick(keyword.id)}
        disabled={Boolean(editingId) || isDeletePending}
      >
        <X className="h-4 w-4" />
      </Button>
    </div>
  );
};

export default KeywordActions;
