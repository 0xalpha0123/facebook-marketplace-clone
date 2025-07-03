"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Package, Wrench, Car, Home, BookOpen } from "lucide-react";
import Link from "next/link";

const listingTypes = [
  {
    id: "item",
    title: "Sell an Item",
    description: "List physical items like electronics, furniture, clothing, etc.",
    icon: Package,
    href: "/create/item",
    color: "bg-blue-500",
  },
  {
    id: "service",
    title: "Offer a Service",
    description: "Provide services like tutoring, cleaning, repairs, etc.",
    icon: Wrench,
    href: "/",
    color: "bg-green-500",
  },
  {
    id: "vehicle",
    title: "Sell a Vehicle",
    description: "List cars, motorcycles, boats, or other vehicles.",
    icon: Car,
    href: "/",
    color: "bg-purple-500",
  },
  {
    id: "property",
    title: "Rent Property",
    description: "List apartments, houses, or commercial spaces for rent.",
    icon: Home,
    href: "/",
    color: "bg-orange-500",
  },
  {
    id: "book",
    title: "Sell Books",
    description: "List textbooks, novels, or other reading materials.",
    icon: BookOpen,
    href: "/",
    color: "bg-red-500",
  },
];

export default function CreateListingPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Marketplace
            </Link>
          </Button>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            What would you like to list?
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Choose the type of listing that best describes what you're selling
          </p>
        </div>

        {/* Listing Type Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listingTypes.map((type) => {
            const Icon = type.icon;
            return (
              <Link key={type.id} href={type.href}>
                <Card className="hover:shadow-lg transition-all duration-200 cursor-pointer group border-0 bg-white dark:bg-zinc-900">
                  <CardHeader className="pb-4">
                    <div className={`w-12 h-12 ${type.color} rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <CardTitle className="text-xl group-hover:text-[#1877F2] transition-colors">
                      {type.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {type.description}
                    </p>
                    <Button 
                      className="w-full bg-[#1877F2] hover:bg-[#166FE5] cursor-pointer"
                      size="sm"
                    >
                      Get Started
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>

        {/* Help Section */}
        <div className="mt-12">
          <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
            <CardContent className="pt-6">
              <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-100 mb-2">
                Need help choosing?
              </h3>
              <p className="text-blue-700 dark:text-blue-300">
                Most sellers choose "Sell an Item" for physical products. If you're offering a service like tutoring or cleaning, choose "Offer a Service".
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
} 