import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingCart, Heart, Star, Truck, Shield, RefreshCw, Minus, Plus, ChevronLeft } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { useCart } from '../../contexts/CartContext';
import { shopProducts } from '../../lib/mockData';
import { ImageWithFallback } from '../../components/figma/ImageWithFallback';
import { cn } from '../../lib/utils';

interface ProductDetailProps {
  productId: string;
  onNavigate: (page: string) => void;
}

export function ProductDetail({ productId, onNavigate }: ProductDetailProps) {
  const product = shopProducts.find((p) => p.id === productId);
  const { addToCart, wishlist, toggleWishlist } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <p className="text-gray-500 dark:text-gray-400 mb-4">Product not found</p>
        <Button onClick={() => onNavigate('shop')}>Back to Shop</Button>
      </div>
    );
  }

  const isInWishlist = wishlist.includes(product.id);
  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  // Mock images (in real app, product would have multiple images)
  const images = [product.image, product.image, product.image];

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category
      });
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 mb-8">
        <button onClick={() => onNavigate('shop')} className="hover:text-gray-900 dark:hover:text-gray-100">
          <ChevronLeft className="w-4 h-4 inline mr-1" />
          Back to Shop
        </button>
        <span>/</span>
        <span>{product.category}</span>
        <span>/</span>
        <span className="text-gray-900 dark:text-gray-100">{product.name}</span>
      </div>

      <div className="grid lg:grid-cols-2 gap-12 mb-16">
        {/* Images */}
        <div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="aspect-square bg-gray-100 dark:bg-gray-800 rounded-2xl overflow-hidden mb-4"
          >
            <ImageWithFallback
              src={images[selectedImage]}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </motion.div>
          <div className="grid grid-cols-3 gap-4">
            {images.map((img, index) => (
              <button
                key={index}
                onClick={() => setSelectedImage(index)}
                className={cn(
                  'aspect-square bg-gray-100 dark:bg-gray-800 rounded-xl overflow-hidden border-2 transition-colors',
                  selectedImage === index
                    ? 'border-blue-600'
                    : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
                )}
              >
                <ImageWithFallback
                  src={img}
                  alt={`${product.name} ${index + 1}`}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <div className="flex items-start justify-between mb-4">
            <div>
              <Badge className="mb-2">{product.category}</Badge>
              {product.badge && (
                <Badge className="ml-2 bg-blue-600">{product.badge}</Badge>
              )}
            </div>
            <Button
              variant={isInWishlist ? 'default' : 'outline'}
              size="sm"
              onClick={() => toggleWishlist(product.id)}
            >
              <Heart className={cn('w-4 h-4 mr-2', isInWishlist && 'fill-current')} />
              {isInWishlist ? 'In Wishlist' : 'Add to Wishlist'}
            </Button>
          </div>

          <h1 className="text-gray-900 dark:text-gray-100 text-3xl mb-4">{product.name}</h1>

          {/* Rating */}
          {product.rating && (
            <div className="flex items-center gap-3 mb-6">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      'w-5 h-5',
                      i < Math.floor(product.rating!)
                        ? 'fill-yellow-400 text-yellow-400'
                        : 'text-gray-300 dark:text-gray-600'
                    )}
                  />
                ))}
              </div>
              <span className="text-gray-900 dark:text-gray-100">{product.rating}</span>
              <span className="text-gray-500 dark:text-gray-400">
                ({product.reviews} reviews)
              </span>
            </div>
          )}

          {/* Price */}
          <div className="flex items-center gap-3 mb-6">
            <span className="text-4xl text-gray-900 dark:text-gray-100">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <>
                <span className="text-xl text-gray-500 dark:text-gray-400 line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
                <Badge className="bg-red-600 text-white">Save {discount}%</Badge>
              </>
            )}
          </div>

          <p className="text-gray-700 dark:text-gray-300 mb-8">{product.description}</p>

          {/* Stock Status */}
          <div className="mb-6">
            <Badge variant={product.stock && product.stock > 0 ? 'default' : 'destructive'} className="bg-green-600">
              {product.stock && product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
            </Badge>
          </div>

          {/* Quantity */}
          <div className="flex items-center gap-4 mb-8">
            <span className="text-gray-900 dark:text-gray-100">Quantity:</span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="w-12 text-center text-gray-900 dark:text-gray-100">{quantity}</span>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setQuantity(Math.min(product.stock || 99, quantity + 1))}
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-4 mb-8">
            <Button
              className="flex-1"
              size="lg"
              onClick={handleAddToCart}
              disabled={!product.stock || product.stock === 0}
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Add to Cart
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => {
                handleAddToCart();
                onNavigate('checkout');
              }}
              disabled={!product.stock || product.stock === 0}
            >
              Buy Now
            </Button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <Truck className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm text-gray-900 dark:text-gray-100">Free Shipping</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">On orders $50+</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <Shield className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-sm text-gray-900 dark:text-gray-100">Secure Payment</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">100% protected</p>
              </div>
            </div>
            <div className="flex items-center gap-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
              <RefreshCw className="w-5 h-5 text-purple-600" />
              <div>
                <p className="text-sm text-gray-900 dark:text-gray-100">Easy Returns</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">30-day policy</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="description" className="mb-16">
        <TabsList>
          <TabsTrigger value="description">Description</TabsTrigger>
          <TabsTrigger value="reviews">Reviews ({product.reviews})</TabsTrigger>
          <TabsTrigger value="shipping">Shipping Info</TabsTrigger>
        </TabsList>
        <TabsContent value="description" className="mt-6">
          <div className="prose dark:prose-invert max-w-none">
            <p>{product.description}</p>
            <h3>Product Features</h3>
            <ul>
              <li>High-quality materials and construction</li>
              <li>Designed for durability and longevity</li>
              <li>Easy to use and maintain</li>
              <li>Backed by manufacturer warranty</li>
            </ul>
          </div>
        </TabsContent>
        <TabsContent value="reviews" className="mt-6">
          <div className="space-y-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="border-b border-gray-200 dark:border-gray-700 pb-6">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 dark:text-gray-400">by Customer {i}</span>
                </div>
                <p className="text-gray-700 dark:text-gray-300">
                  Great product! Exactly as described and works perfectly. Would definitely recommend.
                </p>
              </div>
            ))}
          </div>
        </TabsContent>
        <TabsContent value="shipping" className="mt-6">
          <div className="prose dark:prose-invert max-w-none">
            <h3>Shipping Information</h3>
            <p>We offer fast and reliable shipping options:</p>
            <ul>
              <li><strong>Standard Shipping:</strong> 5-7 business days - FREE on orders over $50</li>
              <li><strong>Express Shipping:</strong> 2-3 business days - $9.99</li>
              <li><strong>Overnight Shipping:</strong> 1 business day - $19.99</li>
            </ul>
            <p>All orders are processed within 1-2 business days.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
