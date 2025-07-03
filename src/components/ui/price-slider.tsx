"use client";
import { useState, useEffect } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, X } from "lucide-react";

interface PriceSliderProps {
  minPrice: number;
  maxPrice: number;
  currentMin: number;
  currentMax: number;
  onPriceChange: (min: number, max: number) => void;
  className?: string;
}

export function PriceSlider({
  minPrice,
  maxPrice,
  currentMin,
  currentMax,
  onPriceChange,
  className
}: PriceSliderProps) {
  const [localMin, setLocalMin] = useState(currentMin);
  const [localMax, setLocalMax] = useState(currentMax);

  useEffect(() => {
    setLocalMin(currentMin);
    setLocalMax(currentMax);
  }, [currentMin, currentMax]);

  const handleSliderChange = (values: number[]) => {
    const [min, max] = values;
    setLocalMin(min);
    setLocalMax(max);
  };

  const handleSliderCommit = (values: number[]) => {
    const [min, max] = values;
    onPriceChange(min, max);
  };

  const handleInputChange = (type: 'min' | 'max', value: string) => {
    const numValue = parseFloat(value) || 0;
    if (type === 'min') {
      setLocalMin(Math.max(minPrice, Math.min(numValue, localMax - 1)));
    } else {
      setLocalMax(Math.min(maxPrice, Math.max(numValue, localMin + 1)));
    }
  };

  const handleInputBlur = () => {
    onPriceChange(localMin, localMax);
  };

  const handleReset = () => {
    setLocalMin(minPrice);
    setLocalMax(maxPrice);
    onPriceChange(minPrice, maxPrice);
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card className={className}>
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-sm font-medium">Price Range</CardTitle>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleReset}
            className="h-6 w-6 p-0 text-gray-500 hover:text-gray-700"
          >
            <X className="w-3 h-3" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Price Inputs */}
        <div className="flex items-center space-x-2">
          <div className="flex-1">
            <Label htmlFor="min-price" className="text-xs text-gray-500">
              Min
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-3 h-3" />
              <Input
                id="min-price"
                type="number"
                value={localMin}
                onChange={(e) => handleInputChange('min', e.target.value)}
                onBlur={handleInputBlur}
                className="pl-6 text-sm"
                min={minPrice}
                max={localMax - 1}
              />
            </div>
          </div>
          <div className="text-gray-400">-</div>
          <div className="flex-1">
            <Label htmlFor="max-price" className="text-xs text-gray-500">
              Max
            </Label>
            <div className="relative">
              <DollarSign className="absolute left-2 top-1/2 transform -translate-y-1/2 text-gray-400 w-3 h-3" />
              <Input
                id="max-price"
                type="number"
                value={localMax}
                onChange={(e) => handleInputChange('max', e.target.value)}
                onBlur={handleInputBlur}
                className="pl-6 text-sm"
                min={localMin + 1}
                max={maxPrice}
              />
            </div>
          </div>
        </div>

        {/* Slider */}
        <div className="px-2">
          <Slider
            value={[localMin, localMax]}
            onValueChange={handleSliderChange}
            onValueCommit={handleSliderCommit}
            min={minPrice}
            max={maxPrice}
            step={1}
            className="w-full"
          />
        </div>

        {/* Price Display */}
        <div className="text-center text-sm text-gray-600 dark:text-gray-400">
          {formatPrice(localMin)} - {formatPrice(localMax)}
        </div>
      </CardContent>
    </Card>
  );
} 