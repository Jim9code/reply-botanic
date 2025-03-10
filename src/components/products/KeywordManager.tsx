
import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import AnimatedCard from '@/components/ui/AnimatedCard';
import KeywordForm from '@/components/keywords/KeywordForm';
import KeywordTable from '@/components/keywords/KeywordTable';
import { Keyword } from '@/services/keywordService';
import { useProductKeywords } from '@/hooks/useProductKeywords';

interface KeywordManagerProps {
  productId: string | undefined;
  userId: string | undefined;
}

const KeywordManager: React.FC<KeywordManagerProps> = ({ productId, userId }) => {
  const [newKeyword, setNewKeyword] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const {
    keywords,
    isLoading,
    addKeywordMutation,
    updateKeywordMutation,
    deleteKeywordMutation,
    toggleStatusMutation
  } = useProductKeywords(productId, userId);

  const handleAddKeyword = () => {
    if (newKeyword.trim()) {
      addKeywordMutation.mutate(newKeyword.trim(), {
        onSuccess: () => setNewKeyword('')
      });
    }
  };

  const handleDeleteKeyword = (keywordId: string) => {
    deleteKeywordMutation.mutate(keywordId);
  };

  const handleEditClick = (keyword: Keyword) => {
    setEditingId(keyword.id);
    setEditText(keyword.text);
  };

  const handleSaveEdit = () => {
    if (editingId && editText.trim()) {
      updateKeywordMutation.mutate(
        { keywordId: editingId, text: editText.trim() },
        {
          onSuccess: () => {
            setEditingId(null);
            setEditText('');
          }
        }
      );
    }
  };

  const handleToggleStatus = (keywordId: string, status: 'active' | 'paused') => {
    toggleStatusMutation.mutate({ keywordId, status });
  };

  const filteredKeywords = keywords.filter((keyword) =>
    keyword.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <AnimatedCard>
      <div className="mb-6">
        <h2 className="text-lg font-semibold mb-4">Add Keywords for Your Product</h2>
        <KeywordForm
          newKeyword={newKeyword}
          setNewKeyword={setNewKeyword}
          onAddKeyword={handleAddKeyword}
          isAddPending={addKeywordMutation.isPending}
        />
      </div>

      <div>
        <h2 className="text-lg font-semibold mb-4">Product Keywords</h2>
        <Input
          type="text"
          placeholder="Search keywords..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="mb-4 w-full"
        />

        <KeywordTable
          keywords={keywords}
          filteredKeywords={filteredKeywords}
          isLoading={isLoading}
          searchTerm={searchTerm}
          editingId={editingId}
          editText={editText}
          setEditText={setEditText}
          handleEditClick={handleEditClick}
          handleSaveEdit={handleSaveEdit}
          handleToggleStatus={handleToggleStatus}
          handleDeleteKeyword={handleDeleteKeyword}
          updateKeywordMutation={updateKeywordMutation}
          toggleStatusMutation={toggleStatusMutation}
          deleteKeywordMutation={deleteKeywordMutation}
        />
      </div>
    </AnimatedCard>
  );
};

export default KeywordManager;
