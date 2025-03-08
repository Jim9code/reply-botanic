
import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import AnimatedCard from '@/components/ui/AnimatedCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, X, Edit, Check, BarChart2, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { 
  Keyword, 
  fetchKeywords, 
  addKeyword, 
  updateKeyword, 
  deleteKeyword, 
  toggleKeywordStatus 
} from '@/services/keywordService';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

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
            <div className="flex-1 max-w-md">
              <Input
                placeholder="Search keywords..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full"
              />
            </div>
            <div className="flex gap-2">
              <Input
                placeholder="Add a new keyword"
                value={newKeyword}
                onChange={(e) => setNewKeyword(e.target.value)}
                className="w-full md:w-64"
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
                Add Keyword
              </Button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium">Keyword</th>
                  <th className="text-left py-3 px-4 font-medium">Mentions</th>
                  <th className="text-left py-3 px-4 font-medium">Status</th>
                  <th className="text-left py-3 px-4 font-medium">Performance</th>
                  <th className="text-right py-3 px-4 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="text-center py-8">
                      <p className="text-replyx-muted-foreground">Loading keywords...</p>
                    </td>
                  </tr>
                ) : filteredKeywords.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="text-center py-8">
                      <AlertCircle className="h-8 w-8 mx-auto mb-2 text-replyx-muted-foreground" />
                      <p className="text-replyx-muted-foreground">No keywords found</p>
                      {searchTerm ? (
                        <p className="text-sm mt-1 text-replyx-muted-foreground">
                          Try adjusting your search term
                        </p>
                      ) : (
                        <p className="text-sm mt-1 text-replyx-muted-foreground">
                          Add keywords to start tracking conversations
                        </p>
                      )}
                    </td>
                  </tr>
                ) : (
                  filteredKeywords.map((keyword) => (
                    <tr key={keyword.id} className="border-b hover:bg-replyx-muted/10">
                      <td className="py-4 px-4">
                        {editingId === keyword.id ? (
                          <div className="flex items-center gap-2">
                            <Input
                              value={editText}
                              onChange={(e) => setEditText(e.target.value)}
                              autoFocus
                              className="w-full"
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') handleSaveEdit();
                              }}
                              disabled={updateKeywordMutation.isPending}
                            />
                            <Button 
                              size="sm" 
                              onClick={handleSaveEdit}
                              disabled={updateKeywordMutation.isPending || editText.trim() === ''}
                            >
                              <Check className="h-4 w-4" />
                            </Button>
                          </div>
                        ) : (
                          <span className="font-medium">{keyword.text}</span>
                        )}
                      </td>
                      <td className="py-4 px-4">
                        <span className="font-medium">{keyword.count}</span>
                      </td>
                      <td className="py-4 px-4">
                        <Badge
                          className={`${
                            keyword.status === 'active'
                              ? 'bg-green-100 text-green-800 hover:bg-green-200 cursor-pointer'
                              : 'bg-yellow-100 text-yellow-800 hover:bg-yellow-200 cursor-pointer'
                          }`}
                          onClick={() => handleToggleStatus(keyword.id, keyword.status)}
                        >
                          {keyword.status === 'active' ? 'Active' : 'Paused'}
                        </Badge>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-full max-w-[150px] h-2 bg-gray-200 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                keyword.performance > 70
                                  ? 'bg-green-500'
                                  : keyword.performance > 40
                                  ? 'bg-yellow-500'
                                  : 'bg-red-500'
                              }`}
                              style={{ width: `${keyword.performance}%` }}
                            ></div>
                          </div>
                          <span className="text-sm text-replyx-muted-foreground">
                            {keyword.performance}%
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <div className="flex items-center justify-end gap-1">
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0"
                            onClick={() => handleToggleStatus(keyword.id, keyword.status)}
                            disabled={toggleStatusMutation.isPending}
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
                            onClick={() => handleEditClick(keyword)}
                            disabled={Boolean(editingId) || deleteKeywordMutation.isPending}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0 text-red-500 hover:text-red-600 hover:bg-red-50"
                            onClick={() => handleDeleteKeyword(keyword.id)}
                            disabled={Boolean(editingId) || deleteKeywordMutation.isPending}
                          >
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </AnimatedCard>

        <AnimatedCard className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold">Keyword Performance</h2>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <BarChart2 className="h-4 w-4 mr-1" />
                Export Report
              </Button>
            </div>
          </div>
          
          <div className="h-64 flex items-center justify-center border border-dashed rounded-lg">
            <p className="text-replyx-muted-foreground">
              Keyword performance analytics will be displayed here
            </p>
          </div>
        </AnimatedCard>
      </div>
    </div>
  );
};

export default KeywordsPage;
