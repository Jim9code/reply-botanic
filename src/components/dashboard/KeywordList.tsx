
import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, X, Edit, Check } from 'lucide-react';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { Keyword, fetchKeywords, addKeyword, updateKeyword, deleteKeyword } from '@/services/keywordService';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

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

      <div className="flex gap-2 mb-4">
        <Input
          value={newKeyword}
          onChange={(e) => setNewKeyword(e.target.value)}
          placeholder="Add a new keyword"
          className="flex-1"
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleAddKeyword();
          }}
          disabled={addKeywordMutation.isPending}
        />
        <Button 
          onClick={handleAddKeyword} 
          disabled={addKeywordMutation.isPending || newKeyword.trim() === ''}
        >
          <Plus className="h-4 w-4 mr-1" />
          Add
        </Button>
      </div>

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
            <div
              key={keyword.id}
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
                    disabled={updateKeywordMutation.isPending}
                  />
                  <Button 
                    size="icon" 
                    variant="ghost" 
                    onClick={handleSaveEdit}
                    disabled={updateKeywordMutation.isPending}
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
                      disabled={Boolean(editingId) || deleteKeywordMutation.isPending}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50"
                      onClick={() => handleDeleteKeyword(keyword.id)}
                      disabled={Boolean(editingId) || deleteKeywordMutation.isPending}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </>
              )}
            </div>
          ))
        )}
      </div>
    </AnimatedCard>
  );
};

export default KeywordList;
