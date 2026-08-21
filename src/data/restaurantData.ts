import { MenuItem, Review, GalleryItem, BistroVideo } from '../types';

/**
 * ============================================================================
 * BAY LEAF BISTRO — DATA CONFIGURATION & CONTENT MANAGEMENT
 * ============================================================================
 * 
 * 💡 OWNER / DEVELOPER NOTE:
 * You can easily update all restaurant details, menu items, prices, photos,
 * reviews, contact info, and WhatsApp number directly in this file.
 * 
 * To edit prices or add new dishes, simply update the `MENU_ITEMS` array.
 * To update contact info or hours, edit the `RESTAURANT_INFO` object below.
 */

export const RESTAURANT_INFO = {
  name: 'BAY LEAF BISTRO',
  tagline: 'Come for the flavour. Stay for the feeling.',
  subTagline: 'An elevated all-day bistro where handcrafted coffee, generous plates and beautiful moments meet.',
  footerTagline: 'Good food. Better moments.',
  
  // Contact & Location
  locationName: 'Baner, Pune - 05',
  fullAddress: 'Bay Leaf Bistro, Main Baner Road, Baner, Pune - 411045, Maharashtra, India',
  phone: '9689243051',
  phoneFormatted: '+91 9689243051',
  whatsapp: '9689243051',
  whatsappFormatted: '+91 9689243051',
  whatsappLink: 'https://wa.me/919689243051',
  email: 'Pchandugade25@gmail.com',
  mapsLink: 'https://maps.app.goo.gl/XxdBzuH4jdTBGK2p6',
  
  // Operating Hours
  hours: 'Every day, 8:00 AM – 10:00 PM',
  openTime: '08:00',
  closeTime: '22:00',
  
  // Socials (Placeholders)
  instagram: 'https://instagram.com/bayleafbistro.pune',
  facebook: 'https://facebook.com/bayleafbistropune',
  zomato: 'https://zomato.com',
  swiggy: 'https://swiggy.com',
};

// Signature Highlight Dishes
export const SIGNATURE_DISHES: MenuItem[] = [
  {
    id: 'sig-1',
    name: 'Truffle Mushroom Toast',
    category: 'BREAKFAST',
    description: 'Sautéed wild forest mushrooms, aromatic white truffle oil, whipped house ricotta, and micro herbs on artisanal 36-hr fermented sourdough.',
    price: 325,
    isVeg: true,
    isBestseller: true,
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=800&q=80',
    pairingNote: 'Pairs exquisitely with our Cortado'
  },
  {
    id: 'sig-2',
    name: 'Bay Leaf Breakfast',
    category: 'BREAKFAST',
    description: 'Choice of poached organic eggs or creamy avocado, grilled halloumi cheese, blistered vine tomatoes, sautéed spinach, and warm golden brioche.',
    price: 395,
    isVeg: false,
    isChefSpecial: true,
    image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=800&q=80',
    pairingNote: 'Best enjoyed with a Pour-Over Coffee'
  },
  {
    id: 'sig-3',
    name: 'Creamy Pesto Pasta',
    category: 'MAINS',
    description: 'Hand-rolled fettuccine tossed in freshly crushed basil Genovese pesto, roasted pine nuts, semi-dried cherry tomatoes, and aged Parmigiano-Reggiano.',
    price: 445,
    isVeg: true,
    isBestseller: true,
    image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281313?auto=format&fit=crop&w=800&q=80',
    pairingNote: 'Recommended with Garlic Confit Sourdough'
  },
  {
    id: 'sig-4',
    name: 'Signature Tiramisu',
    category: 'DESSERTS',
    description: 'Classic Italian Savoiardi soaked in our house dark espresso and fine liqueur, folded in velvety mascarpone cream and dusted with Valrhona cocoa.',
    price: 295,
    isVeg: true,
    isBestseller: true,
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',
    pairingNote: 'Crafted fresh in limited batches daily'
  }
];

// Complete Menu items
export const MENU_ITEMS: MenuItem[] = [
  // COFFEE
  {
    id: 'c-1',
    name: 'Single Origin Espresso',
    category: 'COFFEE',
    description: 'Double shot of 100% shade-grown Arabica from Chikmagalur estates with rich crema and notes of dark chocolate & toasted hazelnut.',
    price: 180,
    isVeg: true,
    isChefSpecial: true,
  },
  {
    id: 'c-2',
    name: 'Artisanal Flat White',
    category: 'COFFEE',
    description: 'Velvety micro-foamed milk poured gently over a rich double ristretto with smooth, glossy texture.',
    price: 220,
    isVeg: true,
    isBestseller: true,
  },
  {
    id: 'c-3',
    name: 'Spanish Cortado',
    category: 'COFFEE',
    description: 'Equal parts intense espresso and warm textured whole milk, served in a classic faceted Gibraltar glass.',
    price: 210,
    isVeg: true,
  },
  {
    id: 'c-4',
    name: 'V60 Manual Pour-Over',
    category: 'COFFEE',
    description: 'Single-estate light roast hand-poured with precision timing, unveiling floral aromatics and bright citrus notes.',
    price: 240,
    isVeg: true,
    isChefSpecial: true,
  },
  {
    id: 'c-5',
    name: 'Cold Brew Reserve (18-Hr Steep)',
    category: 'COFFEE',
    description: 'Slow-steeped for 18 hours in cold filtered spring water. Incredibly smooth, naturally sweet with zero bitterness.',
    price: 235,
    isVeg: true,
    isBestseller: true,
  },
  {
    id: 'c-6',
    name: 'Iced Hazelnut Shakerato',
    category: 'COFFEE',
    description: 'Fresh espresso vigorously shaken with roasted hazelnut essence, organic brown sugar, and crushed ice.',
    price: 250,
    isVeg: true,
  },
  {
    id: 'c-7',
    name: 'Biscoff Caramel Latte',
    category: 'COFFEE',
    description: 'Creamy steamed milk infused with caramelized Lotus Biscoff spread, espresso, and spiced biscuit crumble.',
    price: 275,
    isVeg: true,
    isBestseller: true,
  },

  // BREAKFAST
  {
    id: 'b-1',
    name: 'Truffle Mushroom Toast',
    category: 'BREAKFAST',
    description: 'Sautéed wild forest mushrooms, aromatic white truffle oil, whipped house ricotta, and micro herbs on artisanal 36-hr sourdough.',
    price: 325,
    isVeg: true,
    isBestseller: true,
  },
  {
    id: 'b-2',
    name: 'Bay Leaf Breakfast Plate',
    category: 'BREAKFAST',
    description: 'Poached organic farm eggs (or grilled avocado), crispy halloumi, roasted tomatoes, sautéed garlic spinach, and warm golden brioche.',
    price: 395,
    isVeg: false,
    isChefSpecial: true,
  },
  {
    id: 'b-3',
    name: 'Hass Avocado & Sourdough Tartine',
    category: 'BREAKFAST',
    description: 'Chunky seasoned Haas avocado, crumbled feta cheese, pomegranate pearls, toasted pumpkin seeds, and cold-pressed extra virgin olive oil.',
    price: 345,
    isVeg: true,
    isBestseller: true,
  },
  {
    id: 'b-4',
    name: 'Eggs Benedict Royale',
    category: 'BREAKFAST',
    description: 'Two poached farm eggs served on toasted artisanal English muffins with smoked chicken ham and warm tarragon hollandaise.',
    price: 385,
    isVeg: false,
  },
  {
    id: 'b-5',
    name: 'Brioche French Toast & Berry Compote',
    category: 'BREAKFAST',
    description: 'Thick cut buttery brioche soaked in vanilla custard, seared golden, served with wild berry compote, whipped mascarpone, and pure maple.',
    price: 310,
    isVeg: true,
    isBestseller: true,
  },
  {
    id: 'b-6',
    name: 'Mediterranean Shakshuka',
    category: 'BREAKFAST',
    description: 'Simmering bell peppers and san marzano tomatoes spiced with cumin and smoked paprika, topped with baked eggs and herb feta with warm pita.',
    price: 340,
    isVeg: false,
  },

  // MAINS
  {
    id: 'm-1',
    name: 'Creamy Pesto Fettuccine',
    category: 'MAINS',
    description: 'Hand-rolled fettuccine tossed in freshly crushed basil Genovese pesto, roasted pine nuts, semi-dried cherry tomatoes, and aged Parmigiano.',
    price: 445,
    isVeg: true,
    isBestseller: true,
  },
  {
    id: 'm-2',
    name: 'Wild Forest Truffle Risotto',
    category: 'MAINS',
    description: 'Slow-simmered Carnaroli rice with porcini mushrooms, thyme butter, white truffle essence, and shaved 24-month Grana Padano.',
    price: 495,
    isVeg: true,
    isChefSpecial: true,
  },
  {
    id: 'm-3',
    name: 'Burrata & San Marzano Pizza (11")',
    category: 'MAINS',
    description: 'Slow-fermented sourdough crust fired at high heat, topped with San Marzano sauce, fresh torn Puglia burrata, and garden basil.',
    price: 525,
    isVeg: true,
    isBestseller: true,
  },
  {
    id: 'm-4',
    name: 'Herb Grilled Chicken Steak',
    category: 'MAINS',
    description: 'Tender sous-vide chicken breast seared with rosemary garlic butter, served with velvet potato purée, grilled asparagus, and mushroom jus.',
    price: 510,
    isVeg: false,
    isChefSpecial: true,
  },
  {
    id: 'm-5',
    name: 'Baja Cottage Cheese / Crispy Fish Tacos',
    category: 'MAINS',
    description: 'Three soft corn tortillas filled with spiced paneer or crispy battered sea bass, chipotle crema, pickled cabbage slaw, and lime.',
    price: 395,
    isVeg: true,
  },
  {
    id: 'm-6',
    name: 'Bay Leaf Signature Gourmet Burger',
    category: 'MAINS',
    description: 'Handcrafted patty (plant-based or grilled chicken), melted aged cheddar, caramelized shallots, arugula, and truffle mayo on toasted potato bun.',
    price: 435,
    isVeg: true,
  },
  {
    id: 'm-7',
    name: 'Mediterranean Mezze Platter',
    category: 'MAINS',
    description: 'Smoked paprika hummus, creamy muhammara, herb labneh, crispy falafel, marinated Kalamata olives, and wood-fired za’atar flatbread.',
    price: 460,
    isVeg: true,
  },

  // DESSERTS
  {
    id: 'd-1',
    name: 'Signature Tiramisu',
    category: 'DESSERTS',
    description: 'Classic Italian Savoiardi soaked in house dark espresso, layered with silky mascarpone cream and dusted with Valrhona cocoa.',
    price: 295,
    isVeg: true,
    isBestseller: true,
  },
  {
    id: 'd-2',
    name: 'San Sebastián Burnt Cheesecake',
    category: 'DESSERTS',
    description: 'Caramelized Basque cheesecake with a scorched top and molten, creamy centre, served with warm berry coulis.',
    price: 320,
    isVeg: true,
    isChefSpecial: true,
  },
  {
    id: 'd-3',
    name: 'Molten Belgian Chocolate Fondant',
    category: 'DESSERTS',
    description: 'Warm 70% dark Belgian chocolate cake with a luscious flowing center, paired with artisanal Madagascar vanilla bean gelato.',
    price: 310,
    isVeg: true,
  },
  {
    id: 'd-4',
    name: 'Pistachio Rose Milk Cake',
    category: 'DESSERTS',
    description: 'Light sponge soaked in saffron-cardamom infused evaporated milk, topped with crushed Iranian pistachios and edible rose petals.',
    price: 285,
    isVeg: true,
  },
  {
    id: 'd-5',
    name: 'Freshly Baked Butter Croissant',
    category: 'DESSERTS',
    description: 'Flaky, golden, 100% French butter croissant baked fresh every morning at 8:00 AM.',
    price: 165,
    isVeg: true,
  }
];

// Experience Highlights
export const EXPERIENCES = [
  {
    number: '01',
    title: 'Slow Coffee',
    subtitle: 'Meticulously Sourced & Brewed',
    description: 'From precision manual pour-overs to silky flat whites, our beans are ethically sourced from single-estate Indian plantations and roasted to highlight floral, nutty, and chocolatey notes.',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80',
    tag: 'Artisanal Roasts'
  },
  {
    number: '02',
    title: 'Beautiful Plates',
    subtitle: 'Comfort with Character',
    description: 'Our kitchen crafts dishes meant to nourish and delight. From 36-hour slow-fermented sourdough to delicate handmade pastas, every plate celebrates fresh, uncompromised ingredients.',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    tag: 'All-Day Dining'
  },
  {
    number: '03',
    title: 'Good Company',
    subtitle: 'A Warm Haven in Baner',
    description: 'Designed as an inviting sanctuary away from the city rush. Natural wood textures, warm sunlight, gentle acoustic tunes, and cozy corners invite you to stay for one more cup.',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80',
    tag: 'Serene Ambience'
  }
];

// Bistro Cinematic Videos & Stories
export const BISTRO_VIDEOS: BistroVideo[] = [
  {
    id: 'vid-1',
    title: 'The Morning Coffee Ritual',
    subtitle: 'Single-Origin Extraction & Latte Craft',
    description: 'Every morning at 8:00 AM, our baristas dial in fresh shade-grown Arabica beans from Chikmagalur estates, calibrating extraction timing and creating velvety microfoam.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-barista-making-a-cappuccino-in-a-coffee-shop-41480-large.mp4',
    posterImage: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=1200&q=85',
    category: 'Coffee Ritual',
    duration: '0:28',
    tag: 'Artisanal Roasts'
  },
  {
    id: 'vid-2',
    title: '36-Hour Sourdough & Kitchen Craft',
    subtitle: 'Slow Fermentation & Fresh Plating',
    description: 'Hand-shaped loaves baked in hot deck ovens, sliced fresh and paired with creamy whipped ricotta, wild forest mushrooms, and white truffle oil.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-chef-slicing-freshly-baked-bread-43405-large.mp4',
    posterImage: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1200&q=85',
    category: 'Kitchen Craft',
    duration: '0:22',
    tag: 'Baking Heritage'
  },
  {
    id: 'vid-3',
    title: 'The Pour-Over Experience',
    subtitle: 'V60 Precision & Single-Estate Aromas',
    description: 'Slow, concentric kettle pours releasing floral aromatics, delicate citrus top-notes, and a tea-like clarity in our signature V60 manual brews.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-top-view-of-coffee-being-poured-into-a-cup-42867-large.mp4',
    posterImage: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=85',
    category: 'Slow Coffee',
    duration: '0:18',
    tag: 'Manual Brewing'
  },
  {
    id: 'vid-4',
    title: 'Twilight & Evening Baner Haven',
    subtitle: 'Golden Hour Gatherings & Pasta Nights',
    description: 'As twilight settles over Baner, ambient amber lighting, acoustic soundscapes, and freshly tossed pasta plates turn the bistro into a cozy haven for lingering conversations.',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-friends-toasting-with-wine-glasses-at-a-dinner-party-43394-large.mp4',
    posterImage: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
    category: 'Evening Ambience',
    duration: '0:25',
    tag: 'Dinner & Wine'
  }
];

// Asymmetrical Editorial Gallery Items
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g-vid-1',
    title: 'Barista Latte Art Pour',
    category: 'videos',
    mediaType: 'video',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-barista-pouring-milk-into-a-cup-of-coffee-41481-large.mp4',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=1000&q=85',
    aspect: 'tall',
    duration: '0:24',
    caption: 'Silky microfoam art crafted by our senior baristas for every single cup.'
  },
  {
    id: 'g-1',
    title: 'Sunlit Courtyard Seating',
    category: 'interior',
    mediaType: 'image',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85',
    aspect: 'wide',
    caption: 'Natural morning light flooding through our Baner bistro garden patio.'
  },
  {
    id: 'g-vid-2',
    title: 'Fresh Artisan Bread Slicing',
    category: 'videos',
    mediaType: 'video',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-hands-of-a-chef-slicing-freshly-baked-bread-43405-large.mp4',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1000&q=85',
    aspect: 'portrait',
    duration: '0:22',
    caption: 'Crisp sourdough crust and aerated crumb sliced warm straight from the oven.'
  },
  {
    id: 'g-2',
    title: 'Precision Espresso Craft',
    category: 'coffee',
    mediaType: 'image',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=800&q=85',
    aspect: 'portrait',
    caption: 'Our baristas dialing in single-origin beans every morning at 8 AM.'
  },
  {
    id: 'g-vid-3',
    title: 'Precision Pour-Over Brew',
    category: 'videos',
    mediaType: 'video',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-top-view-of-coffee-being-poured-into-a-cup-42867-large.mp4',
    image: 'https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1000&q=85',
    aspect: 'wide',
    duration: '0:18',
    caption: 'Manual V60 pour releasing sweet fruit and toasted caramel notes.'
  },
  {
    id: 'g-3',
    title: 'Handcrafted Truffle Toast',
    category: 'food',
    mediaType: 'image',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=1000&q=85',
    aspect: 'tall',
    caption: 'Wild forest mushrooms and white truffle oil on 36-hr fermented sourdough.'
  },
  {
    id: 'g-4',
    title: 'Warm Evening Ambiance',
    category: 'evening',
    mediaType: 'image',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=85',
    aspect: 'landscape',
    caption: 'Ambient warm lights and acoustic soundscapes set the tone for dinner.'
  },
  {
    id: 'g-5',
    title: 'Signature Italian Tiramisu',
    category: 'desserts',
    mediaType: 'image',
    image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=85',
    aspect: 'square',
    caption: 'Fresh mascarpone folded with house espresso and Valrhona cocoa.'
  },
  {
    id: 'g-6',
    title: 'Artisanal Latte Art',
    category: 'coffee',
    mediaType: 'image',
    image: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=800&q=85',
    aspect: 'portrait',
    caption: 'Velvety textured milk poured to perfection.'
  },
  {
    id: 'g-7',
    title: 'Wood-Fired Burrata Pizza',
    category: 'food',
    mediaType: 'image',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=85',
    aspect: 'wide',
    caption: 'Fresh torn burrata and San Marzano tomatoes on blistered crust.'
  }
];

// Customer Reviews (DEMO CONTENT clearly labeled as per instructions)
export const REVIEWS: Review[] = [
  {
    id: 'r-1',
    name: 'Ananya Deshmukh',
    location: 'Baner, Pune',
    rating: 5,
    date: 'Recent visit',
    highlight: 'The best flat white and sourdough in Baner',
    review: 'Bay Leaf Bistro is an absolute gem in Baner. The aesthetics are serene, the coffee is unmatched in Pune, and the Truffle Mushroom Toast is something I crave weekly. Perfect for both morning work sessions and cozy evening catch-ups.'
  },
  {
    id: 'r-2',
    name: 'Rohan Mehta',
    location: 'Balewadi High Street, Pune',
    rating: 5,
    date: 'Recent visit',
    highlight: 'Warm hospitality and incredible pasta',
    review: 'Beautiful ambience, thoughtful food, and the kind of coffee you want to come back for. The Creamy Pesto Pasta had genuine depth of flavour and their staff made us feel warmly welcomed from the moment we stepped in.'
  },
  {
    id: 'r-3',
    name: 'Priyanka Kulkarni',
    location: 'Aundh, Pune',
    rating: 5,
    date: 'Recent visit',
    highlight: 'Unmatched Tiramisu & calm vibe',
    review: 'Finding a bistro that respects both slow-brewed specialty coffee and high-calibre European food is rare. The Basque Cheesecake and Signature Tiramisu melted in the mouth. It feels like a boutique European cafe tucked in Pune.'
  },
  {
    id: 'r-4',
    name: 'Vikramaditya Shinde',
    location: 'Hinjawadi, Pune',
    rating: 5,
    date: 'Recent visit',
    highlight: 'My favorite table for lingering conversations',
    review: 'The tagline is completely true—you come for the flavour and stay for the feeling. Incredible natural light, warm wooden interiors, and attentive hospitality. Baner needed a place of this standard.'
  }
];

// Key Brand Values / Stats
export const BRAND_STATS = [
  { label: 'Specialty Coffee', value: '100% Arabica' },
  { label: 'Sourdough Fermentation', value: '36 Hours' },
  { label: 'Fresh Daily Baking', value: '8:00 AM' },
  { label: 'Hospitality Rating', value: '4.9 ★' }
];

export const TIME_SLOTS = [
  { label: 'Morning Coffee & Breakfast', time: '08:30 AM' },
  { label: 'Late Breakfast', time: '10:30 AM' },
  { label: 'Lunch', time: '01:00 PM' },
  { label: 'Afternoon Tea & Coffee', time: '04:00 PM' },
  { label: 'Sunset & High Tea', time: '05:30 PM' },
  { label: 'Dinner — Early', time: '07:30 PM' },
  { label: 'Dinner — Prime', time: '08:45 PM' }
];
