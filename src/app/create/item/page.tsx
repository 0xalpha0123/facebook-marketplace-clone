"use client";
import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera, X, Plus, Badge } from "lucide-react";
import { createListing, uploadImage } from "@/lib/marketplace";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

const categories = [
  { value: "electronics", label: "Electronics" },
  { value: "furniture", label: "Furniture" },
  { value: "clothing", label: "Clothing" },
  { value: "vehicles", label: "Vehicles" },
  { value: "books", label: "Books" },
  { value: "sports", label: "Sports & Outdoors" },
  { value: "home", label: "Home & Garden" },
  { value: "other", label: "Other" },
];

export default function CreateItemPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    description: "",
    price: "",
    category: "",
    seller_email: "",
    image_url: null as File | null,
    photoPreview: "",
  });
  const [errors, setErrors] = useState<{ [k: string]: string }>({});
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Drag & drop handlers
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handlePhoto(file);
  };
  const handlePhoto = (file: File) => {
    setForm(f => ({ ...f, image_url: file }));
    const reader = new FileReader();
    reader.onload = e => setForm(f => ({ ...f, photoPreview: e.target?.result as string }));
    reader.readAsDataURL(file);
  };

  // Validation
  const validate = () => {
    const errs: { [k: string]: string } = {};
    if (!form.title) errs.title = "Title is required";
    if (!form.price || isNaN(Number(form.price))) errs.price = "Valid price required";
    if (!form.category) errs.category = "Category required";
    if (!form.seller_email || !/^[^@]+@[^@]+\.[^@]+$/.test(form.seller_email)) errs.seller_email = "Valid email required";
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  // Submit
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      let image_url;
      if (form.image_url) image_url = await uploadImage(form.image_url);
      const { title, description, price, category, seller_email } = form;
      await createListing({
        title,
        description,
        price: parseFloat(price),
        category,
        seller_email,
        image_url,
      });
      router.push("/");
    } catch (err) {
      setErrors({ submit: "Failed to create listing" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div className="max-w-6xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="mb-6">
          <Button variant="ghost" asChild>
            <Link href="/">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Marketplace
            </Link>
          </Button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6 md:col-span-1">
            {/* Drag & Drop Photo */}
            <div
              className="border-2 border-dashed rounded-lg p-8 text-center cursor-pointer"
              onDrop={handleDrop}
              onDragOver={e => e.preventDefault()}
              onClick={() => fileInputRef.current?.click()}
            >
              {form.photoPreview ? (
                <div className="relative">
                  <img 
                    src={form.photoPreview} 
                    alt="Preview" 
                    className="w-full max-w-full max-h-[400px] object-contain rounded-lg mb-4" 
                    style={{ height: 'auto' }}
                  />
                  <Button type="button" size="icon" variant="destructive" className="absolute top-2 right-2 cursor-pointer" onClick={() => setForm(f => ({ ...f, iamge_url: null, photoPreview: "" }))}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              ) : (
                <div className="flex flex-col items-center space-y-2">
                  <Camera className="w-8 h-8 text-gray-400" />
                  <p className="text-sm">Drag & drop or click to upload photo</p>
                </div>
              )}
              <Input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={e => e.target.files && handlePhoto(e.target.files[0])} />
            </div>
            {/* Title */}
            <div>
              <Label>Title</Label>
              <Input value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
              {errors.title && <div className="text-red-500 text-xs">{errors.title}</div>}
            </div>
            {/* Description */}
            <div>
              <Label>Description</Label>
              <Textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} />
            </div>
            {/* Price */}
            <div>
              <Label>Price</Label>
              <Input
                value={form.price}
                onChange={e => setForm(f => ({ ...f, price: e.target.value.replace(/[^0-9.]/g, "") }))}
                onBlur={e => setForm(f => ({ ...f, price: Number(f.price).toFixed(2) }))}
                type="number"
                min="0"
              />
              {errors.price && <div className="text-red-500 text-xs">{errors.price}</div>}
            </div>
            {/* Category */}
            <div>
              <Label>Category</Label>
              <Select value={form.category} onValueChange={v => setForm(f => ({ ...f, category: v }))}>
                <SelectTrigger>
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map(c => <SelectItem key={c.value} value={c.value}>{c.label}</SelectItem>)}
                </SelectContent>
              </Select>
              {errors.category && <div className="text-red-500 text-xs">{errors.category}</div>}
            </div>
            {/* Email */}
            <div>
              <Label>Email</Label>
              <Input
                value={form.seller_email}
                onChange={e => setForm(f => ({ ...f, seller_email: e.target.value }))}
                type="email"
              />
              {errors.seller_email && <div className="text-red-500 text-xs">{errors.seller_email}</div>}
            </div>
            {/* Submit */}
            <Button type="submit" className="w-full cursor-pointer" disabled={loading}>
              {loading ? "Creating..." : "Create Listing"}
            </Button>
            {errors.submit && <div className="text-red-500 text-xs">{errors.submit}</div>}
          </form>
          {/* Real-Time Preview */}
          <div className="md:col-span-2 flex">
            <Card className="w-full">
              <CardHeader>
                <CardTitle>{form.title || "Listing Preview"}</CardTitle>
              </CardHeader>
              <CardContent>
                {form.photoPreview && (
                  <img 
                    src={form.photoPreview} 
                    alt="Preview" 
                    className="w-full max-w-full max-h-[400px] object-contain rounded-lg mb-4" 
                    style={{ height: 'auto' }}
                  />
                )}
                <div className="text-2xl font-bold text-green-600 mb-2">{form.price && !isNaN(Number(form.price)) ? `$${Number(form.price).toFixed(2)}` : "$0.00"}</div>
                <div className="mb-2">{form.category && categories.find(c => c.value === form.category)?.label}</div>
                <div className="text-gray-700">{form.description}</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Responsive Feature Section */}
      <div className="max-w-6xl mx-auto mt-8 grid grid-cols-1 sm:grid-cols-3 gap-6 px-4">
        <div className="bg-blue-50 dark:bg-blue-950/20 rounded-xl p-6 flex flex-col items-center text-center">
          <Camera className="w-8 h-8 text-[#1877F2] mb-2" />
          <h4 className="font-semibold mb-1">Add Great Photos</h4>
          <p className="text-sm text-gray-600 dark:text-gray-300">Listings with clear, high-quality images get more attention and sell faster.</p>
        </div>
        <div className="bg-green-50 dark:bg-green-950/20 rounded-xl p-6 flex flex-col items-center text-center">
          <Plus className="w-8 h-8 text-green-600 mb-2" />
          <h4 className="font-semibold mb-1">Complete Details</h4>
          <p className="text-sm text-gray-600 dark:text-gray-300">Provide a detailed title, description, and price to help buyers find your item.</p>
        </div>
        <div className="bg-yellow-50 dark:bg-yellow-950/20 rounded-xl p-6 flex flex-col items-center text-center">
          <Badge className="w-8 h-8 text-yellow-500 mb-2" />
          <h4 className="font-semibold mb-1">Choose the Right Category</h4>
          <p className="text-sm text-gray-600 dark:text-gray-300">Selecting the best category ensures your item appears in relevant searches.</p>
        </div>
      </div>
    </>
  );
} 