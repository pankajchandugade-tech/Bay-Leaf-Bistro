import React, { useState, useMemo } from 'react';
import { MENU_ITEMS, RESTAURANT_INFO } from '../data/restaurantData';
import { MenuItemCategory, MenuItem } from '../types';
import { Search, Sparkles, Filter, MessageSquare, Check, Flame } from 'lucide-react';

export const MenuSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<MenuItemCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);

  const categories: { id: MenuItemCategory; label: string; count: number }[] = [
    { id: 'ALL', label: 'All Items', count: MENU_ITEMS.length },
    { id: 'COFFEE', label: 'Artisanal Coffee', count: MENU_ITEMS.filter(m => m.category === 'COFFEE').length },
    { id: 'BREAKFAST', label: 'All-Day Breakfast', count: MENU_ITEMS.filter(m => m.category === 'BREAKFAST').length },
    { id: 'MAINS', label: 'Gourmet Mains', count: MENU_ITEMS.filter(m => m.category === 'MAINS').length },
    { id: 'DESSERTS', label: 'House Desserts', count: MENU_ITEMS.filter(m => m.category === 'DESSERTS').length },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'ALL' || item.category === activeCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesVeg = vegOnly ? item.isVeg : true;
      return matchesCategory && matchesSearch && matchesVeg;
    });
  }, [activeCategory, searchQuery, vegOnly]);

  // Group items by category if ALL is selected, or display selected category directly
  const groupedCategories: Record<string, MenuItem[]> = useMemo(() => {
    if (activeCategory !== 'ALL') {
      return { [activeCategory]: filteredItems };
    }
    const groups: Record<string, MenuItem[]> = {
      COFFEE: [],
      BREAKFAST: [],
      MAINS: [],
      DESSERTS: [],
    };
    filteredItems.forEach((item) => {
      if (groups[item.category]) {
        groups[item.category].push(item);
      }
    });
    return groups;
  }, [activeCategory, filteredItems]);

  const categoryTitles: Record<string, { title: string; subtitle: string }> = {
    COFFEE: {
      title: 'Slow Brew & Specialty Coffee',
      subtitle: 'Single-estate Chikmagalur Arabica beans, roasted for nuanced clarity.',
    },
    BREAKFAST: {
      title: 'Morning Plates & Sourdough',
      subtitle: '36-hour slow-fermented breads, farm eggs, and nourishing morning classics.',
    },
    MAINS: {
      title: 'Bistro Mains & Handcrafted Pasta',
      subtitle: 'Fresh pastas rolled daily, slow risottos, and generous continental plates.',
    },
    DESSERTS: {
      title: 'Artisanal Bakery & Desserts',
      subtitle: 'Handmade daily in small batches with European chocolate and fresh cream.',
    },
  };

  const handleWhatsAppDishInquiry = (dishName: string) => {
    const text = encodeURIComponent(
      `Hello Bay Leaf Bistro! 🌿 I would like to inquire about ordering / reserving the "${dishName}".`
    );
    window.open(`https://wa.me/919689243051?text=${text}`, '_blank');
  };

  return (
    <section id="menu" className="py-24 sm:py-32 bg-[#FDFCF8] text-[#1B3022] relative border-b border-[#1B3022]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-[#C5A059]" />
            <span className="text-xs uppercase font-sans font-bold tracking-widest text-[#C5A059]">
              Artisanal Menu · Baner
            </span>
            <span className="h-px w-8 bg-[#C5A059]" />
          </div>

          <h2
            id="menu-headline"
            className="font-serif text-4xl sm:text-6xl font-bold tracking-tight text-[#1B3022]"
          >
            Crafted for the Palate
          </h2>

          <p className="font-sans text-base sm:text-lg text-[#1B3022]/80 font-light max-w-xl mx-auto leading-relaxed">
            Every dish is made to order using honest seasonal ingredients, cold-pressed oils, and time-honoured bistro techniques.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center justify-center flex-wrap gap-2 sm:gap-3 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              id={`menu-cat-tab-${cat.id.toLowerCase()}`}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2.5 text-xs sm:text-sm font-sans font-bold tracking-wider uppercase transition-all duration-300 rounded-sm ${
                activeCategory === cat.id
                  ? 'bg-[#1B3022] text-[#FDFCF8] shadow-md border border-[#1B3022]'
                  : 'bg-[#F6F4EB] text-[#1B3022] hover:bg-[#ECE8DA] border border-[#1B3022]/10'
              }`}
            >
              {cat.label}
              <span className={`ml-2 text-[10px] font-bold ${activeCategory === cat.id ? 'text-[#C5A059]' : 'text-[#C5A059]'}`}>
                ({cat.count})
              </span>
            </button>
          ))}
        </div>

        {/* Search & Dietary Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 max-w-4xl mx-auto mb-16 p-3 sm:p-4 bg-[#F6F4EB] border border-[#1B3022]/10 rounded-sm">
          
          {/* Search Box */}
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#1B3022]/50" />
            <input
              id="menu-search-input"
              type="text"
              placeholder="Search coffee, pasta, sourdough, desserts..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 text-xs sm:text-sm bg-[#FDFCF8] border border-[#1B3022]/15 text-[#1B3022] placeholder-[#1B3022]/50 focus:outline-none focus:border-[#C5A059] rounded-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#1B3022]/60 hover:text-[#1B3022]"
              >
                ✕
              </button>
            )}
          </div>

          {/* Dietary Checkbox Toggles */}
          <div className="flex items-center gap-4 text-xs font-sans tracking-wide">
            <button
              id="menu-veg-filter-btn"
              onClick={() => setVegOnly(!vegOnly)}
              className={`flex items-center gap-2 px-3 py-1.5 border transition-all rounded-sm ${
                vegOnly
                  ? 'bg-emerald-900 text-white border-emerald-800 font-bold'
                  : 'bg-[#FDFCF8] text-[#1B3022] border-[#1B3022]/15 hover:border-emerald-700'
              }`}
            >
              <span className="w-3 h-3 border border-emerald-600 flex items-center justify-center p-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block" />
              </span>
              <span className="font-semibold">Vegetarian Only</span>
            </button>

            <span className="text-[11px] text-[#1B3022]/60 hidden md:inline font-semibold">
              Showing {filteredItems.length} items
            </span>
          </div>
        </div>

        {/* Editorial Menu Display */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#F6F4EB] border border-[#1B3022]/10 max-w-md mx-auto rounded-sm">
            <p className="font-serif text-xl text-[#1B3022] font-bold mb-2">No matching dishes found</p>
            <p className="text-xs text-[#1B3022]/70 mb-4">Try adjusting your search terms or dietary filter.</p>
            <button
              onClick={() => {
                setSearchQuery('');
                setVegOnly(false);
                setActiveCategory('ALL');
              }}
              className="px-4 py-2 bg-[#1B3022] text-[#FDFCF8] text-xs uppercase tracking-widest font-bold rounded-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="space-y-16">
            {Object.entries(groupedCategories).map(([catKey, items]) => {
              if (items.length === 0) return null;
              const meta = categoryTitles[catKey] || { title: catKey, subtitle: '' };

              return (
                <div key={catKey} className="space-y-8">
                  {/* Category Section Title */}
                  <div className="border-b border-[#1B3022]/15 pb-4">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                      <h3 className="font-serif text-2xl sm:text-3xl text-[#1B3022] font-bold">
                        {meta.title}
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-[#1B3022]/70 font-light">
                        {meta.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* 2-Column Editorial Menu Grid */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-12 gap-y-8">
                    {items.map((item) => (
                      <div
                        key={item.id}
                        id={`menu-item-${item.id}`}
                        className="group relative pb-6 border-b border-[#1B3022]/10 flex flex-col justify-between hover:border-[#C5A059] transition-colors"
                      >
                        <div>
                          {/* Dish Header & Price with Editorial Dotted Line */}
                          <div className="flex items-baseline justify-between gap-2">
                            <div className="flex items-center gap-2 flex-wrap">
                              {/* Veg / Non-Veg Icon */}
                              {item.isVeg ? (
                                <span className="w-3.5 h-3.5 border border-emerald-600 flex items-center justify-center p-0.5 shrink-0" title="100% Vegetarian">
                                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 inline-block" />
                                </span>
                              ) : (
                                <span className="w-3.5 h-3.5 border border-rose-600 flex items-center justify-center p-0.5 shrink-0" title="Non-Vegetarian">
                                  <span className="w-1.5 h-1.5 rounded-full bg-rose-600 inline-block" />
                                </span>
                              )}

                              <h4 className="font-serif text-lg sm:text-xl font-bold text-[#1B3022] group-hover:text-[#C5A059] transition-colors">
                                {item.name}
                              </h4>

                              {/* Badges */}
                              {item.isBestseller && (
                                <span className="inline-flex items-center gap-1 text-[9px] font-sans font-bold tracking-wider uppercase px-1.5 py-0.5 bg-[#1B3022] text-[#C5A059] rounded-xs">
                                  <Flame className="w-2.5 h-2.5" />
                                  Bestseller
                                </span>
                              )}
                              {item.isChefSpecial && (
                                <span className="text-[9px] font-sans font-bold tracking-wider uppercase px-1.5 py-0.5 bg-[#C5A059] text-white rounded-xs">
                                  Chef's Pick
                                </span>
                              )}
                            </div>

                            {/* Price */}
                            <div className="font-serif text-lg sm:text-xl font-bold text-[#1B3022] whitespace-nowrap pl-2">
                              ₹{item.price}
                            </div>
                          </div>

                          {/* Description */}
                          <p className="font-sans text-xs sm:text-sm text-[#1B3022]/70 font-light leading-relaxed mt-2 pr-4">
                            {item.description}
                          </p>
                        </div>

                        {/* Quick WhatsApp Inquiry Action */}
                        <div className="mt-3 pt-2 flex items-center justify-between text-[11px] font-sans">
                          <button
                            onClick={() => handleWhatsAppDishInquiry(item.name)}
                            className="inline-flex items-center gap-1.5 text-[#1B3022]/70 hover:text-[#1B3022] transition-colors font-medium"
                            title="Inquire about this dish via WhatsApp"
                          >
                            <MessageSquare className="w-3 h-3 text-[#25D366]" />
                            <span>Inquire via WhatsApp</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Menu Note / Custom Dietary Notice */}
        <div className="mt-20 p-6 sm:p-8 bg-[#F6F4EB] border border-[#1B3022]/10 text-center space-y-2 max-w-3xl mx-auto rounded-sm">
          <h4 className="font-serif text-lg text-[#1B3022] font-bold">
            Dietary Preferences & Special Requests
          </h4>
          <p className="text-xs sm:text-sm text-[#1B3022]/70 font-light leading-relaxed max-w-xl mx-auto">
            Please notify our team of any allergies or dietary preferences. We are happy to accommodate oat/almond milk substitutions, gluten-sensitive requirements, and custom spice preferences.
          </p>
          <div className="pt-2 text-xs font-bold text-[#C5A059] tracking-wide">
            Open Daily for Dining & Takeaway · 8:00 AM – 10:00 PM
          </div>
        </div>

      </div>
    </section>
  );
};
