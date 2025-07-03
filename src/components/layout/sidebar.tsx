"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  Home, 
  Smartphone, 
  Car, 
  Shirt, 
  BookOpen, 
  Sofa, 
  Gamepad2, 
  Heart,
  MapPin,
  Filter,
  ChevronDown,
  ChevronUp,
  Plus
} from "lucide-react";
import Link from "next/link";

interface SidebarProps {
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
  priceRange: { min: string; max: string };
  setPriceRange: (range: { min: string; max: string }) => void;
  location: string;
  setLocation: (loc: string) => void;
}

const categories = [
  { id: "all", name: "All", icon: Home },
  { id: "electronics", name: "Electronics", icon: Smartphone },
  { id: "vehicles", name: "Vehicles", icon: Car },
  { id: "clothing", name: "Clothing", icon: Shirt },
  { id: "books", name: "Books", icon: BookOpen },
  { id: "furniture", name: "Furniture", icon: Sofa },
  { id: "sports", name: "Sports & Outdoors", icon: Gamepad2 },
  { id: "home", name: "Home & Garden", icon: Heart },
];

export function Sidebar({ selectedCategory = "all", onCategoryChange, priceRange, setPriceRange, location, setLocation }: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="w-full lg:w-80 lg:pr-6">
      {/* Mobile Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-full justify-between"
        >
          <span>Filters & Categories</span>
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </Button>
      </div>

      {/* Sidebar Content */}
      <div className={`${isExpanded ? 'block' : 'hidden'} lg:block space-y-3`}>
        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            <Button 
            variant="outline" 
            className="w-full justify-start"
            asChild
            >
            <Link href="/create">
                <Plus className="w-4 h-4 mr-2" />
                Create Listing
            </Link>
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start cursor-pointer"
              asChild
            >
              <div >
                <Home className="w-4 h-4 mr-2" />
                Your Listings
              </div>
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start cursor-pointer"
              asChild
            >
              <div>
                <BookOpen className="w-4 h-4 mr-2" />
                Seller Help
              </div>
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start cursor-pointer"
            >
            <Heart className="w-4 h-4 mr-2" />
            Saved Items
            </Button>
          </CardContent>
        </Card>
        {/* Filters */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold flex items-center">
              <Filter className="w-4 h-4 mr-2" />
              Filters
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Price Range */}
            <div className="space-y-2">
              <Label className="text-sm font-medium">Price Range</Label>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  placeholder="Min"
                  type="number"
                  value={priceRange.min}
                  onChange={(e) => setPriceRange({ ...priceRange, min: e.target.value })}
                  className="text-sm"
                />
                <Input
                  placeholder="Max"
                  type="number"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange({ ...priceRange, max: e.target.value })}
                  className="text-sm"
                />
              </div>
            </div>

            {/* Location */}
            <div className="space-y-2">
              <Label className="text-sm font-medium flex items-center">
                <MapPin className="w-3 h-3 mr-1" />
                Location
              </Label>
              <Input
                placeholder="Enter location"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="text-sm"
              />
            </div>

            {/* Apply Filters */}
            <Button 
              className="w-full bg-[#1877F2] hover:bg-[#166FE5] cursor-pointer"
              size="sm"
            >
              Apply Filters
            </Button>
          </CardContent>
        </Card>
        {/* Categories */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Categories</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {categories.map((category) => {
              const Icon = category.icon;
              return category.id === "all" ? (
                <Button
                  key={category.id}
                  asChild
                  variant={selectedCategory === category.id ? "default" : "ghost"}
                  className={`w-full justify-start ${
                    selectedCategory === category.id 
                      ? "bg-[#1877F2] hover:bg-[#166FE5]" 
                      : "hover:bg-gray-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  <Link href="/">
                    <Icon className="w-4 h-4 mr-3" />
                    {category.name}
                  </Link>
                </Button>
              ) : (
                <Button
                  key={category.id}
                  asChild
                  variant={selectedCategory === category.id ? "default" : "ghost"}
                  className={`w-full justify-start ${
                    selectedCategory === category.id 
                      ? "bg-[#1877F2] hover:bg-[#166FE5]" 
                      : "hover:bg-gray-100 dark:hover:bg-zinc-800"
                  }`}
                >
                  <Link href={`/category/${category.id}`}>
                    <Icon className="w-4 h-4 mr-3" />
                    {category.name}
                  </Link>
                </Button>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
} 