"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Search, Trash2, X } from "lucide-react";
import { useSearch } from "@/contexts/search-context";

interface SearchHistoryProps {
  onSelectSearch: (query: string) => void;
  className?: string;
}

export function SearchHistory({ onSelectSearch, className }: SearchHistoryProps) {
  const { searchHistory, clearHistory, removeFromHistory } = useSearch();
  const [isExpanded, setIsExpanded] = useState(false);

  const formatTime = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return "Just now";
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  if (searchHistory.length === 0) {
    return null;
  }

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium flex items-center">
            <Clock className="w-4 h-4 mr-2" />
            Recent Searches
          </CardTitle>
          <div className="flex items-center space-x-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-gray-500 hover:text-gray-700 text-xs"
            >
              {isExpanded ? "Hide" : "Show"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={clearHistory}
              className="text-gray-500 hover:text-red-600 text-xs"
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </CardHeader>

      {isExpanded && (
        <CardContent className="pt-0">
          <div className="space-y-2">
            {searchHistory.map((item) => (
              <div
                key={item.timestamp}
                className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors"
              >
                <Button
                  variant="ghost"
                  className="flex-1 justify-start p-0 h-auto text-left"
                  onClick={() => onSelectSearch(item.query)}
                >
                  <Search className="w-3 h-3 mr-2 text-gray-400" />
                  <span className="text-sm">{item.query}</span>
                </Button>
                <div className="flex items-center space-x-2">
                  <Badge variant="outline" className="text-xs text-gray-500">
                    {formatTime(item.timestamp)}
                  </Badge>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeFromHistory(item.timestamp)}
                    className="h-6 w-6 p-0 text-gray-400 hover:text-red-600"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  );
} 