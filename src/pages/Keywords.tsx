
import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { 
  Keyword, 
  fetchKeywords, 
  addKeyword, 
  updateKeyword, 
  deleteKeyword, 
  toggleKeywordStatus 
} from '@/services/keywordService';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import KeywordSearch from '@/components/keywords/KeywordSearch';
import KeywordForm from '@/components/keywords/KeywordForm';
import KeywordTable from '@/components/keywords/KeywordTable';
import KeywordPerformance from '@/components/keywords/KeywordPerformance';

const KeywordsPage = () => {
  const [newKeyword, setNewKeyword] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const queryClient = useQueryClient();

  // Fetch keywords
  const { data: keywords = [], isLoading } = useQuery({
    queryKey: ['keywords-full'],
    queryFn: fetchKeywords,
  });

  // Add keyword mutation
  const addKeywordMutation = useMutation({
    mutationFn: addKeyword,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['keywords-full'] });
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
      setNewKeyword('');
    },
  });

  // Update keyword mutation
  const updateKeywordMutation = useMutation({
    mutationFn: ({ id, text }: { id: string; text: string }) => updateKeyword(id, { text }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['keywords-full'] });
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
      setEditingId(null);
      setEditText('');
    },
  });

  // Delete keyword mutation
  const deleteKeywordMutation = useMutation({
    mutationFn: deleteKeyword,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['keywords-full'] });
      queryClient.invalidateQueries({ queryKey: ['keywords'] });
    },
  });

  // Toggle keyword status mutation
  const toggleStatusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: 'active' | 'paused' }) => 
      toggleKeywordStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['keywords-full'] });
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

  const handleToggleStatus = (id: string, status: 'active' | 'paused') => {
    toggleStatusMutation.mutate({ id, status });
  };

  const filteredKeywords = keywords.filter((keyword) =>
    keyword.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1 p-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-1">Keywords</h1>
          <p className="text-replyx-muted-foreground">
            Manage the keywords you want to track across social media platforms
          </p>
        </div>

        <AnimatedCard>
          <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
            <KeywordSearch searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <KeywordForm
              newKeyword={newKeyword}
              setNewKeyword={setNewKeyword}
              onAddKeyword={handleAddKeyword}
              isAddPending={addKeywordMutation.isPending}
            />
          </div>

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
        </AnimatedCard>

        <KeywordPerformance />
      </div>
    </div>
  );
};

export default KeywordsPage;
