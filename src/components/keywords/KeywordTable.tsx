
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { AlertCircle } from 'lucide-react';
import { Keyword } from '@/services/keywordService';
import KeywordActions from './KeywordActions';
import EditableKeyword from './EditableKeyword';
import { Alert, AlertDescription } from '@/components/ui/alert';

interface KeywordTableProps {
  keywords: Keyword[];
  filteredKeywords: Keyword[];
  isLoading: boolean;
  searchTerm: string;
  editingId: string | null;
  editText: string;
  setEditText: (value: string) => void;
  handleEditClick: (keyword: Keyword) => void;
  handleSaveEdit: () => void;
  handleToggleStatus: (id: string, status: 'active' | 'paused') => void;
  handleDeleteKeyword: (id: string) => void;
  updateKeywordMutation: {
    isPending: boolean;
  };
  toggleStatusMutation: {
    isPending: boolean;
  };
  deleteKeywordMutation: {
    isPending: boolean;
  };
}

const KeywordTable = ({
  keywords,
  filteredKeywords,
  isLoading,
  searchTerm,
  editingId,
  editText,
  setEditText,
  handleEditClick,
  handleSaveEdit,
  handleToggleStatus,
  handleDeleteKeyword,
  updateKeywordMutation,
  toggleStatusMutation,
  deleteKeywordMutation
}: KeywordTableProps) => {
  return (
    <div className="overflow-x-auto">
      {keywords.length === 0 && !isLoading ? (
        <Alert variant="default" className="bg-muted/50">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            No keywords have been added yet. Add your first keyword above.
          </AlertDescription>
        </Alert>
      ) : (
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
            {filteredKeywords.length === 0 ? (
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
                      <EditableKeyword
                        editText={editText}
                        setEditText={setEditText}
                        onSaveEdit={handleSaveEdit}
                        isUpdatePending={updateKeywordMutation.isPending}
                      />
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
                    <KeywordActions
                      keyword={keyword}
                      editingId={editingId}
                      onEditClick={handleEditClick}
                      onDeleteClick={handleDeleteKeyword}
                      isDeletePending={deleteKeywordMutation.isPending}
                      isTogglePending={toggleStatusMutation.isPending}
                    />
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default KeywordTable;
