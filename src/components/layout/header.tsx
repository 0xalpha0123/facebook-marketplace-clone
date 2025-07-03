"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Plus, Bell, MessageCircle, User } from "lucide-react";
import Link from "next/link";
import { Sun, Moon } from "lucide-react";
import { useSearch } from "@/contexts/search-context";

export function Header() {
  const [theme, setTheme] = useState("light");
  const { filters, updateFilters, addToHistory } = useSearch();

  // Initialize theme from localStorage on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme") || "light";
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    if (typeof window !== "undefined") {
      localStorage.setItem("theme", newTheme);
      document.documentElement.classList.toggle("dark", newTheme === "dark");
    }
  };

  return (
    <header className="bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-700 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left Section - Logo and Search */}
          <div className="flex items-center space-x-4 flex-1">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-[#1877F2] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">M</span>
              </div>
              <span className="text-xl font-bold text-[#1877F2] hidden sm:block">Marketplace</span>
            </Link>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search Marketplace"
                value={filters.query}
                onChange={(e) => updateFilters({ query: e.target.value })}
                className="pl-10 bg-gray-100 dark:bg-zinc-800 border-0 rounded-full focus:bg-white dark:focus:bg-zinc-700 focus:ring-2 focus:ring-[#1877F2] focus:ring-opacity-50"
              />
            </div>
          </div>

          {/* Center Section - Navigation (Desktop) */}
          <div className="hidden md:flex items-center space-x-2">
            {/* Create Listing Button */}
            <Button 
              className="bg-[#1877F2] hover:bg-[#166FE5] text-white"
              size="sm"
              asChild
            >
              <Link href="/create">
                <Plus className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Create listing</span>
                <span className="sm:hidden">Create</span>
              </Link>
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-600 dark:text-gray-300 hover:text-[#1877F2] dark:hover:text-[#1877F2] cursor-pointer">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-gray-600 dark:text-gray-300 hover:text-[#1877F2] dark:hover:text-[#1877F2] cursor-pointer">
              <MessageCircle className="w-5 h-5" />
            </Button>

            {/* Theme Toggle */}
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleTheme}
              className="text-gray-600 dark:text-gray-300 cursor-pointer mr-2"
            >
              {theme === "dark" ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </Button>
          </div>

          {/* Right Section - Actions */}
          <div className="flex items-center space-x-2 md:space-x-3">
            {/* Mobile Create Button */}
            <Button 
              className="md:hidden bg-[#1877F2] hover:bg-[#166FE5] text-white"
              size="sm"
              asChild
            >
              <Link href="/create">
                <Plus className="w-4 h-4" />
              </Link>
            </Button>

            {/* User Avatar */}
            <Avatar className="w-8 h-8 cursor-pointer">
              <AvatarImage src="" />
              <AvatarFallback className="bg-[#1877F2] text-white text-sm">
                <User className="w-4 h-4" />
              </AvatarFallback>
            </Avatar>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden pb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <Input
              placeholder="Search Marketplace"
              value={filters.query}
              onChange={(e) => updateFilters({ query: e.target.value })}
              className="pl-10 bg-gray-100 dark:bg-zinc-800 border-0 rounded-full focus:bg-white dark:focus:bg-zinc-700 focus:ring-2 focus:ring-[#1877F2] focus:ring-opacity-50"
            />
          </div>
        </div>
      </div>
    </header>
  );
} 