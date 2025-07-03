"use client";
import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { getListings, getListingsByCategory, searchListings } from "@/lib/marketplace";
import { Listing } from "@/lib/supabase";
import { Sidebar } from "@/components/layout/sidebar";
import { ItemGrid } from "@/components/marketplace/item-grid";
import { ListingGridSkeleton } from "@/components/ui/listing-skeleton";
import { useRouter, usePathname } from "next/navigation";

export default function Home() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();
  // Parse category from URL
  const categoryFromUrl = pathname.startsWith("/category/")
    ? pathname.replace("/category/", "")
    : "all";
  const [selectedCategory, setSelectedCategory] = useState(categoryFromUrl);
  const [priceRange, setPriceRange] = useState({ min: "", max: "" });
  const [location, setLocation] = useState("");

  useEffect(() => {
    setLoading(true);
    setError(null);
    const fetchListings = async () => {
      try {
        let data;
        if (searchQuery.trim()) {
          data = await searchListings(searchQuery.trim());
        } else if (selectedCategory === "all") {
          data = await getListings();
        } else {
          data = await getListingsByCategory(selectedCategory);
        }
        // Apply price filter
        if (priceRange.min) data = data.filter((item: Listing) => item.price >= Number(priceRange.min));
        if (priceRange.max) data = data.filter((item: Listing) => item.price <= Number(priceRange.max));
        // Apply location filter
        if (location) data = data.filter((item: Listing) => item.location?.toLowerCase().includes(location.toLowerCase()));
        setListings(data);
      } catch (err: any) {
        setError(err.message || "Failed to load listings");
      } finally {
        setLoading(false);
      }
    };
    fetchListings();
  }, [selectedCategory, searchQuery, priceRange, location]);

  useEffect(() => {
    setSelectedCategory(categoryFromUrl);
  }, [categoryFromUrl]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950">
      <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6">
        {/* Responsive Main Layout */}
        <div className="flex flex-col lg:flex-row gap-4 md:gap-6">
          {/* Sidebar: collapsible on mobile */}
          <div className="w-full lg:w-80 mb-4 lg:mb-0">
            <Sidebar 
              selectedCategory={selectedCategory}
              onCategoryChange={(categoryId) => {
                if (categoryId === "all") {
                  router.push("/");
                } else {
                  router.push(`/category/${categoryId}`);
                }
                setSelectedCategory(categoryId);
              }}
              priceRange={priceRange}
              setPriceRange={setPriceRange}
              location={location}
              setLocation={setLocation}
            />
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search and Results Header */}
            <div className="mb-4 sm:mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                  {selectedCategory === "all" ? "All Listings" : `${selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}`}
                </h1>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {listings.length} {listings.length === 1 ? 'item' : 'items'}
                </div>
              </div>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <Input
                  type="text"
                  placeholder="Search listings..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 text-sm"
                />
              </div>
            </div>

            {/* Listings Grid */}
            {loading ? (
              <ListingGridSkeleton count={8} />
            ) : error ? (
              <div className="text-center py-12 text-red-500">{error}</div>
            ) : (
              <ItemGrid items={listings} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
