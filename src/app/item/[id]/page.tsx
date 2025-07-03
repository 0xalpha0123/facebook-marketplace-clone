"use client";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, MessageCircle, Mail, Calendar, MapPin } from "lucide-react";
import Link from "next/link";
import { getListingById, sendMessage } from "@/lib/marketplace";

interface Listing {
  id: string;
  title: string;
  description: string;
  price: number;
  category: string;
  seller_email: string;
  image_url?: string;
  created_at: string;
  location?: string;
}

export default function ItemDetailPage() {
  const params = useParams();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [messageForm, setMessageForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [sendingMessage, setSendingMessage] = useState(false);
  const [messageSent, setMessageSent] = useState(false);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const id = params.id as string;
        const data = await getListingById(id);
        setListing(data);
      } catch (err: any) {
        setError(err.message || "Failed to load listing");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchListing();
    }
  }, [params.id]);

  const handleMessageSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendingMessage(true);
    
    try {
      await sendMessage({
        listing_id: listing!.id,
        buyer_email: messageForm.email,
        message: messageForm.message,
        seller_email: listing!.seller_email,
      });
      
      setMessageSent(true);
      setMessageForm({ name: "", email: "", message: "" });
    } catch (err: any) {
      setError(err.message || "Failed to send message");
    } finally {
      setSendingMessage(false);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
    }).format(price);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1877F2] mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading listing...</p>
        </div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-zinc-950">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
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
                  Listing Not Found
                </h2>
                <p className="text-gray-600 dark:text-gray-400">
                  {error || "This listing may have been removed or doesn't exist."}
                </p>
                <Button asChild className="mt-4">
                  <Link href="/">Browse Other Listings</Link>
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
      <div className="max-w-6xl mx-auto px-2 sm:px-4 md:px-6 lg:px-8 py-4 sm:py-6">
        {/* Header */}
        <div className="mb-4 sm:mb-6">
          <Button variant="ghost" asChild className="mb-4">
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Marketplace
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-4 md:space-y-6">
            {/* Image */}
            {listing.image_url && (
              <Card>
                <CardContent className="p-0">
                  <img
                    src={listing.image_url}
                    alt={listing.title}
                    className="w-full max-w-full object-contain rounded-lg"
                    style={{ maxHeight: 400, height: 'auto' }}
                  />
                </CardContent>
              </Card>
            )}

            {/* Listing Details */}
            <Card>
              <CardHeader>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div className="w-full">
                    <CardTitle className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2 flex items-center justify-between w-full">
                      {listing.title}
                      <div className="text-right mt-4">
                        <div className="text-2xl sm:text-3xl font-bold text-[#1877F2]">
                          {formatPrice(listing.price)}
                        </div>
                      </div>
                    </CardTitle>
                    <Badge variant="secondary" className="mb-2 inline-block">
                      {listing.category}
                    </Badge>
                    <div className="flex flex-wrap items-center space-x-4 mt-2">
                      <div className="flex items-center text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                        <Calendar className="w-4 h-4 mr-1" />
                        Listed {formatDate(listing.created_at)}
                      </div>
                      <div className="text-xs text-gray-400 ml-2">
                        Created: {formatDate(listing.created_at)}
                      </div>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap text-sm sm:text-base">
                    {listing.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-4 md:space-y-6 mt-8 lg:mt-0">
            {/* Contact Seller */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center text-base sm:text-lg">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Contact Seller
                </CardTitle>
              </CardHeader>
              <CardContent>
                {messageSent ? (
                  <div className="text-center py-4">
                    <div className="text-green-600 dark:text-green-400 mb-2">
                      ✓ Message sent successfully!
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      The seller will get back to you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleMessageSubmit} className="space-y-4">
                    <div>
                      <Label htmlFor="name">Your Name</Label>
                      <Input
                        id="name"
                        value={messageForm.name}
                        onChange={(e) => setMessageForm({ ...messageForm, name: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="email">Your Email</Label>
                      <Input
                        id="email"
                        type="email"
                        value={messageForm.email}
                        onChange={(e) => setMessageForm({ ...messageForm, email: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        placeholder="Hi! I'm interested in your item..."
                        value={messageForm.message}
                        onChange={(e) => setMessageForm({ ...messageForm, message: e.target.value })}
                        required
                      />
                    </div>
                    <Button 
                      type="submit" 
                      className="w-full bg-[#1877F2] hover:bg-[#166FE5] cursor-pointer"
                      disabled={sendingMessage}
                    >
                      {sendingMessage ? "Sending..." : "Send Message"}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Seller Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-base sm:text-lg">Seller Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 sm:space-y-3">
                <div className="flex items-center text-xs sm:text-sm">
                  <Mail className="w-4 h-4 mr-2 text-gray-500" />
                  <span className="text-gray-700 dark:text-gray-300">
                    {listing.seller_email}
                  </span>
                </div>
                {listing.location && (
                  <div className="flex items-center text-xs sm:text-sm">
                    <MapPin className="w-4 h-4 mr-2 text-gray-500" />
                    <span className="text-gray-700 dark:text-gray-300">
                      {listing.location}
                    </span>
                  </div>
                )}
                <div className="flex items-center text-xs sm:text-sm">
                  <Calendar className="w-4 h-4 mr-2 text-gray-500" />
                  <span className="text-gray-700 dark:text-gray-300">
                    Member since {formatDate(listing.created_at)}
                  </span>
                </div>
              </CardContent>
            </Card>

            {/* Safety Tips */}
            <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="text-blue-900 dark:text-blue-100 text-base sm:text-lg">
                  Safety Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-xs sm:text-sm text-blue-700 dark:text-blue-300 space-y-2">
                  <li>• Meet in a public place</li>
                  <li>• Bring a friend if possible</li>
                  <li>• Inspect the item before buying</li>
                  <li>• Use cash or secure payment methods</li>
                  <li>• Trust your instincts</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
} 