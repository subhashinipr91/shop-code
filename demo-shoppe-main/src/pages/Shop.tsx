import { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, ChevronDown } from 'lucide-react';
import { Layout } from '@/components/layout/Layout';
import { ProductGrid } from '@/components/products/ProductGrid';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { products, getProductsByCategory } from '@/data/products';

const categories = [
  { label: 'All Products', value: '' },
  { label: 'Food & Pantry', value: 'food-pantry' },
  { label: 'Skincare', value: 'skincare' },
  { label: 'Wellness', value: 'wellness' },
];

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Name: A-Z', value: 'name-asc' },
];

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const currentCategory = searchParams.get('category') || '';
  const currentSort = searchParams.get('sort') || 'newest';

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = getProductsByCategory(currentCategory);

    switch (currentSort) {
      case 'price-asc':
        filtered = [...filtered].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered = [...filtered].sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        filtered = [...filtered].sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // newest - keep original order
        break;
    }

    return filtered;
  }, [currentCategory, currentSort]);

  const handleCategoryChange = (value: string) => {
    const params = new URLSearchParams(searchParams);
    if (value) {
      params.set('category', value);
    } else {
      params.delete('category');
    }
    setSearchParams(params);
  };

  const handleSortChange = (value: string) => {
    const params = new URLSearchParams(searchParams);
    params.set('sort', value);
    setSearchParams(params);
  };

  const currentCategoryLabel = categories.find(c => c.value === currentCategory)?.label || 'All Products';
  const currentSortLabel = sortOptions.find(s => s.value === currentSort)?.label || 'Newest';

  return (
    <Layout>
      {/* Header */}
      <section className="py-16 bg-secondary/20">
        <div className="luxury-container text-center">
          <h1 className="luxury-heading mb-4">Our Collection</h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Discover our carefully curated selection of premium organic products
          </p>
        </div>
      </section>

      {/* Filters & Products */}
      <section className="py-12">
        <div className="luxury-container">
          {/* Filter Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 pb-6 border-b border-border">
            <div className="flex items-center gap-4">
              <Filter className="h-4 w-4 text-muted-foreground" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.value}
                    onClick={() => handleCategoryChange(category.value)}
                    className={`px-4 py-2 text-sm transition-colors ${
                      currentCategory === category.value
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary/50 text-foreground hover:bg-secondary'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" className="min-w-[180px] justify-between">
                  {currentSortLabel}
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-[180px]">
                {sortOptions.map((option) => (
                  <DropdownMenuItem
                    key={option.value}
                    onClick={() => handleSortChange(option.value)}
                    className={currentSort === option.value ? 'bg-secondary' : ''}
                  >
                    {option.label}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Results count */}
          <p className="text-sm text-muted-foreground mb-6">
            {filteredAndSortedProducts.length} products
          </p>

          {/* Product Grid */}
          <ProductGrid products={filteredAndSortedProducts} loading={false} />
        </div>
      </section>
    </Layout>
  );
}
