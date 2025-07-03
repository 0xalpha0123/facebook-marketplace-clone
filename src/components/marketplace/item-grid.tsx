import Link from "next/link";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Search } from "lucide-react";

export interface Item {
  id: string;
  title: string;
  price: number;
  image_url?: string;
  location?: string;
  created_at?: string;
}

interface ItemGridProps {
  items: Item[];
}

function formatPrice(price: number) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(price);
}

function formatDate(dateString?: string) {
  if (!dateString) return '';
  return new Date(dateString).toLocaleDateString();
}

export function ItemGrid({ items }: ItemGridProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {items.length === 0 ? (
        <div className="col-span-full text-center py-12">
          <div className="w-16 h-16 bg-gray-200 dark:bg-zinc-800 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-8 h-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-2">
            No listings found
          </h3>
        </div>
      ) : (
        items.map((item) => (
          <Link key={item.id} href={`/item/${item.id}`}>
            <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group border-0 bg-white dark:bg-zinc-900">
              <div className="aspect-square bg-gray-200 dark:bg-zinc-800 rounded-t-lg overflow-hidden">
                {item.image_url ? (
                  <img 
                    src={item.image_url} 
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-gray-500 dark:text-gray-400">No Image</span>
                  </div>
                )}
              </div>
              <CardHeader className="pb-2">
                <CardTitle className="text-lg line-clamp-2 group-hover:text-[#1877F2] transition-colors">
                  {item.title}
                </CardTitle>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {formatPrice(item.price)}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {item.location || "Unknown location"}
                </p>
                <p className="text-xs text-gray-400 mt-1">
                  Created: {formatDate(item.created_at)}
                </p>
              </CardHeader>
            </Card>
          </Link>
        ))
      )}
    </div>
  );
} 