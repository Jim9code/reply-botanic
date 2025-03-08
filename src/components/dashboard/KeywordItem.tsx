
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Edit, X, Check } from 'lucide-react';
import { Keyword } from '@/services/keywordService';

interface KeywordItemProps {
  keyword: Keyword;
  editingId: string | null;
  editText: string;
  setEditText: (text: string) => void;
  handleEditClick: (keyword: Keyword) => void;
  handleSaveEdit: () => void;
  handleDeleteKeyword: (id: string) => void;
  updateMutationPending: boolean;
  deleteMutationPending: boolean;
}

const KeywordItem: React.FC<KeywordItemProps> = ({
  keyword,
  editingId,
  editText,
  setEditText,
  handleEditClick,
  handleSaveEdit,
  handleDeleteKeyword,
  updateMutationPending,
  deleteMutationPending
}) => {
  return (
    <div
      className="flex items-center justify-between p-3 bg-replyx-muted/20 rounded-lg group"
    >
      {editingId === keyword.id ? (
        <div className="flex items-center flex-1 gap-2">
          <Input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            autoFocus
            className="flex-1"
            onKeyDown={(e) => {
              if (e.key === 'Enter') handleSaveEdit();
            }}
            disabled={updateMutationPending}
          />
          <Button 
            size="icon" 
            variant="ghost" 
            onClick={handleSaveEdit}
            disabled={updateMutationPending}
          >
            <Check className="h-4 w-4" />
          </Button>
        </div>
      ) : (
        <>
          <div className="flex items-center gap-3">
            <span className="font-medium">{keyword.text}</span>
            <span className="text-xs py-0.5 px-2 bg-replyx-muted rounded-full text-replyx-muted-foreground">
              {keyword.count} mentions
            </span>
          </div>
          <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8"
              onClick={() => handleEditClick(keyword)}
              disabled={Boolean(editingId) || deleteMutationPending}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50"
              onClick={() => handleDeleteKeyword(keyword.id)}
              disabled={Boolean(editingId) || deleteMutationPending}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
};

export default KeywordItem;
