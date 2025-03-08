
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, X, Edit, Check } from 'lucide-react';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { Keyword, fetchKeywords, addKeyword, updateKeyword, deleteKeyword } from '@/services/keywordService';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import KeywordItem from './KeywordItem';
import NewKeywordForm from './NewKeywordForm';

const KeywordList: React.FC = () => {
  const [newKeyword, setNewKeyword] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const queryClient = useQueryClient();

  // Fetch keywords
  const { data: keywords = [], isLoading } = useQuery({
    queryKey: ['keywords'],
    queryFn: fetchKeywords,
  });

  // Add keyword mutation
  const addKeywordMutation = useMutation({
    mutationFn: addKeyword,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
      setNewKeyword('');
    },
  });

  // Update keyword mutation
  const updateKeywordMutation = useMutation({
    mutationFn: ({ id, text }: { id: string; text: string }) => updateKeyword(id, { text }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
      setEditingId(null);
      setEditText('');
    },
  });

  // Delete keyword mutation
  const deleteKeywordMutation = useMutation({
    mutationFn: deleteKeyword,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
    },
  });

  const handleAddKeyword = () => {
    if (newKeyword.trim()) {
      addKeywordMutation.mutate(newKeyword.trim());
    }
  };

  const handleDeleteKeyword = (id: string) => {
    deleteKeywordMutation.mutate(id);
  };

  const handleEditClick = (keyword: Keyword) => {
    setEditingId(keyword.id);
    setEditText(keyword.text);
  };

  const handleSaveEdit = () => {
    if (editingId && editText.trim()) {
      updateKeywordMutation.mutate({ id: editingId, text: editText.trim() });
    }
  };

  return (
    <AnimatedCard className="w-full">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">Keywords</h3>
        <Button variant="outline" size="sm" asChild>
          <a href="/keywords">View All</a>
        </Button>
      </div>

      <NewKeywordForm 
        newKeyword={newKeyword}
        setNewKeyword={setNewKeyword}
        handleAddKeyword={handleAddKeyword}
        isAddPending={addKeywordMutation.isPending}
      />

      <div className="space-y-2 max-h-[320px] overflow-y-auto hide-scrollbar">
        {isLoading ? (
          <div className="text-center py-8 text-replyx-muted-foreground">
            <p>Loading keywords...</p>
          </div>
        ) : keywords.length === 0 ? (
          <div className="text-center py-8 text-replyx-muted-foreground">
            <p>No keywords added yet</p>
            <p className="text-sm mt-1">Add keywords to monitor conversations</p>
          </div>
        ) : (
          keywords.slice(0, 5).map((keyword) => (
            <KeywordItem
              key={keyword.id}
              keyword={keyword}
              editingId={editingId}
              editText={editText}
              setEditText={setEditText}
              handleEditClick={handleEditClick}
              handleSaveEdit={handleSaveEdit}
              handleDeleteKeyword={handleDeleteKeyword}
              updateMutationPending={updateKeywordMutation.isPending}
              deleteMutationPending={deleteKeywordMutation.isPending}
            />
          ))
        )}
      </div>
    </AnimatedCard>
  );
};

export default KeywordList;
