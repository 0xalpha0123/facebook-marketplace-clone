"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ArrowLeft, Search, Filter, Grid, List } from "lucide-react";
import Link from "next/link";
import { getListingsByCategory } from "@/lib/marketplace";

interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  seller_email: string;
  image_url?: string;
  created_at: string;
}

const categoryNames: { [key: string]: string } = {
  electronics: "Electronics",
  furniture: "Furniture",
  clothing: "Clothing",
  vehicles: "Vehicles",
  books: "Books",
  sports: "Sports & Outdoors",
  home: "Home & Garden",
  other: "Other",
};

const PAGE_SIZE = 12;

export default function CategoryPage() {
  const params = useParams();
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("newest");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [page, setPage] = useState(1);

  const categorySlug = params.slug as string;
  const categoryName = categoryNames[categorySlug] || categorySlug;

  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(null);
    const fetchListings = async () => {
      try {
        let data = await getListingsByCategory(categorySlug);
        // Filter by search
        if (searchTerm) {
          data = data.filter((item: Listing) =>
            item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            item.description.toLowerCase().includes(searchTerm.toLowerCase())
          );
        }
        // Sort
        if (sortBy === "price-low") data = [...data].sort((a, b) => a.price - b.price);
        else if (sortBy === "price-high") data = [...data].sort((a, b) => b.price - a.price);
        else if (sortBy === "newest") data = [...data].sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());
        else if (sortBy === "oldest") data = [...data].sort((a, b) => new Date(a.created_at).getTime() - new Date(b.created_at).getTime());
        // Pagination
        const paged = data.slice(0, PAGE_SIZE * page);
        setListings(paged);
        setHasMore(data.length > PAGE_SIZE * page);
      } catch (err: any) {
        setError(err.message || "Failed to load listings");
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, [categorySlug, searchTerm, sortBy, page]);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1877F2] mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading {categoryName}...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-zinc-950">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Marketplace
            </Link>
          </Button>
          <Card>
            <CardContent className="pt-6">
              <div className="text-center">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Error Loading Category
                </h2>
                <p className="text-gray-600 dark:text-gray-400">{error || "Failed to load listings"}</p>
                <Button asChild className="mt-4">
                  <Link href="/">Back to Home</Link>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-4">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Marketplace
            </Link>
          </Button>
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
                {categoryName}
              </h1>
              <p className="text-gray-600 dark:text-gray-400 mt-2">
                {listings.length} items available
              </p>
            </div>
            <Badge variant="secondary" className="text-lg px-4 py-2">
              {categoryName}
            </Badge>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="flex flex-col sm:flex-row gap-4 mb-4">
          {/* Search */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search in this category..."
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setPage(1); }}
                className="pl-10"
              />
            </div>
          </div>

          {/* Sort */}
          <div className="flex items-center space-x-2 ">
            <Filter className="w-4 h-4 text-gray-500" />
            <Select value={sortBy} onValueChange={(v) => { setSortBy(v); setPage(1); }}>
              <SelectTrigger className="w-40 cursor-pointer">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
            {/* View Mode */}
            <div className="flex items-center space-x-1 border rounded-lg p-1 mr-0">
              <Button
                variant={viewMode === "grid" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("grid")}
                className="h-8 w-8 p-0 cursor-pointer"
              >
                <Grid className="w-4 h-4" />
              </Button>
              <Button
                variant={viewMode === "list" ? "default" : "ghost"}
                size="sm"
                onClick={() => setViewMode("list")}
                className="h-8 w-8 p-0 cursor-pointer"
              >
                <List className="w-4 h-4" />
              </Button>
            </div>
          </div>

        </div>

        {/* Listings */}
        {listings.length === 0 ? (
          <Card>
            <CardContent className="pt-6">
              <div className="text-center py-12">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  No items found
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {searchTerm 
                    ? `No items match "${searchTerm}" in ${categoryName}`
                    : `No items available in ${categoryName} yet`
                  }
                </p>
                {searchTerm && (
                  <Button 
                    variant="outline" 
                    onClick={() => { setSearchTerm(""); setPage(1); }}
                  >
                    Clear Search
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className={
            viewMode === "grid" 
              ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              : "space-y-4"
          }>
            {listings.map((listing) => (
              <Link key={listing.id} href={`/item/${listing.id}`}>
                <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group border-0 bg-white dark:bg-zinc-900">
                  <CardContent className="p-0">
                    {listing.image_url && (
                      <div className="relative">
                        <img
                          src={listing.image_url}
                          alt={listing.title}
                          className={`w-full object-cover rounded-t-lg ${
                            viewMode === "grid" ? "h-48" : "h-32"
                          }`}
                        />
                        <div className="absolute top-2 right-2">
                          <Badge variant="secondary" className="text-xs">
                            {formatDate(listing.created_at)}
                          </Badge>
                        </div>
                      </div>
                    )}
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-900 dark:text-gray-100 group-hover:text-[#1877F2] transition-colors line-clamp-2">
                        {listing.title}
                      </h3>
                      <p className="text-2xl font-bold text-[#1877F2] mt-2">
                        {formatPrice(listing.price)}
                      </p>
                      {viewMode === "list" && (
                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-2">
                          {listing.description}
                        </p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
        {/* Infinite Scroll / Load More */}
        {hasMore && (
          <div className="flex justify-center mt-8">
            <Button onClick={() => setPage(page + 1)} variant="outline">
              Load More
            </Button>
          </div>
        )}
      </div>
    </div>
  );
} 