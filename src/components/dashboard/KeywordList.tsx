
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, X, Edit, Check } from 'lucide-react';
import AnimatedCard from '@/components/ui/AnimatedCard';

type Keyword = {
  id: string;
  text: string;
  count: number;
};

interface KeywordListProps {
  initialKeywords?: Keyword[];
}

const KeywordList: React.FC<KeywordListProps> = ({ initialKeywords = [] }) => {
  const [keywords, setKeywords] = useState<Keyword[]>(initialKeywords);
  const [newKeyword, setNewKeyword] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState('');

  const handleAddKeyword = () => {
    if (newKeyword.trim()) {
      setKeywords([
        ...keywords,
        {
          id: Math.random().toString(36).substring(7),
          text: newKeyword.trim(),
          count: 0,
        },
      ]);
      setNewKeyword('');
    }
  };

  const handleDeleteKeyword = (id: string) => {
    setKeywords(keywords.filter((keyword) => keyword.id !== id));
  };

  const handleEditClick = (keyword: Keyword) => {
    setEditingId(keyword.id);
    setEditText(keyword.text);
  };

  const handleSaveEdit = () => {
    if (editingId && editText.trim()) {
      setKeywords(
        keywords.map((keyword) =>
          keyword.id === editingId
            ? { ...keyword, text: editText.trim() }
            : keyword
        )
      );
      setEditingId(null);
      setEditText('');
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
        />
        <Button onClick={handleAddKeyword}>
          <Plus className="h-4 w-4 mr-1" />
          Add
        </Button>
      </div>

      <div className="space-y-2 max-h-[320px] overflow-y-auto hide-scrollbar">
        {keywords.length === 0 ? (
          <div className="text-center py-8 text-replyx-muted-foreground">
            <p>No keywords added yet</p>
            <p className="text-sm mt-1">Add keywords to monitor conversations</p>
          </div>
        ) : (
          keywords.map((keyword) => (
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
                  />
                  <Button size="icon" variant="ghost" onClick={handleSaveEdit}>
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
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 text-red-500 hover:text-red-600 hover:bg-red-50"
                      onClick={() => handleDeleteKeyword(keyword.id)}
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
