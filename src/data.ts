import { MenuItem, Review, GalleryItem, PromoBanner, InstagramPost } from './types';

export const MENU_ITEMS: MenuItem[] = [
  // HOT COFFEE (7 items)
  {
    id: 'hc1',
    name: 'Signature Filter Coffee',
    description: '',
    price: 35,
    prices: { Mini: 25, Regular: 35 },
    rating: 4.9,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/ChatGPT_Image_Jul_5_2026_11_12_09_PM_katb7z',
    category: 'hot-coffee',
    badge: 'Legendary Best-Seller',
    isFavourite: true
  },
  {
    id: 'hc2',
    name: 'Black Filter Coffee',
    description: '',
    price: 35,
    prices: { Mini: 25, Regular: 35 },
    rating: 4.7,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/ChatGPT_Image_Jul_5_2026_11_38_18_PM_rtfpyh',
    category: 'hot-coffee'
  },
  {
    id: 'hc3',
    name: 'Jaggery Filter Coffee',
    description: '',
    price: 45,
    prices: { Mini: 35, Regular: 45 },
    rating: 4.8,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/ChatGPT_Image_Jul_5_2026_11_43_02_PM_hot0o1',
    category: 'hot-coffee',
    badge: 'Healthy Twist'
  },
  {
    id: 'hc4',
    name: 'Sukku Coffee (Ginger)',
    description: '',
    price: 45,
    prices: { Mini: 35, Regular: 45 },
    rating: 4.8,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/ChatGPT_Image_Jul_5_2026_11_46_19_PM_j0pvqd',
    category: 'hot-coffee'
  },
  {
    id: 'hc5',
    name: 'Irish Cream Coffee',
    description: '',
    price: 45,
    prices: { Mini: 35, Regular: 45 },
    rating: 4.7,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/ChatGPT_Image_Jul_5_2026_11_50_04_PM_cnfvtf',
    category: 'hot-coffee'
  },
  {
    id: 'hc6',
    name: 'Hazelnut Coffee',
    description: '',
    price: 45,
    prices: { Mini: 35, Regular: 45 },
    rating: 4.8,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/ChatGPT_Image_Jul_5_2026_11_52_20_PM_krr6wq',
    category: 'hot-coffee',
    badge: 'Popular'
  },
  {
    id: 'hc7',
    name: 'Caramel Coffee',
    description: '',
    price: 45,
    prices: { Mini: 35, Regular: 45 },
    rating: 4.6,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/ChatGPT_Image_Jul_6_2026_12_01_21_AM_nn5nvn',
    category: 'hot-coffee'
  },

  // COLD COFFEE (5 items)
  {
    id: 'cc1',
    name: 'Signature Cold Coffee',
    description: '',
    price: 100,
    rating: 4.9,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/ChatGPT_Image_Jul_6_2026_12_17_34_AM_lizquh',
    category: 'cold-coffee',
    badge: 'Best-Seller',
    isFavourite: true
  },
  {
    id: 'cc2',
    name: 'Iced Filter Coffee',
    description: '',
    price: 100,
    rating: 4.7,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/Gemini_Generated_Image_2wk69u2wk69u2wk6_medbd1',
    category: 'cold-coffee'
  },
  {
    id: 'cc3',
    name: 'Irish Cold Coffee',
    description: '',
    price: 110,
    rating: 4.8,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/Gemini_Generated_Image_363ivk363ivk363i_udxjsc',
    category: 'cold-coffee'
  },
  {
    id: 'cc4',
    name: 'Hazelnut Cold Coffee',
    description: '',
    price: 110,
    rating: 4.8,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/Gemini_Generated_Image_v16l2ev16l2ev16l_s5fbbc',
    category: 'cold-coffee',
    badge: 'Nuts Special'
  },
  {
    id: 'cc5',
    name: 'Caramel Cold Coffee',
    description: '',
    price: 110,
    rating: 4.6,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/Gemini_Generated_Image_if8mzuif8mzuif8m_l6hv9u',
    category: 'cold-coffee'
  },

  // TEA & OTHER BEVERAGES (6 items)
  {
    id: 'nc1',
    name: 'Lemon Tea',
    description: '',
    price: 35,
    prices: { Mini: 25, Regular: 35 },
    rating: 4.6,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/Gemini_Generated_Image_o2b2cfo2b2cfo2b2_vmwwkh',
    category: 'not-coffee'
  },
  {
    id: 'nc2',
    name: 'Masala Tea',
    description: '',
    price: 40,
    prices: { Mini: 30, Regular: 40 },
    rating: 4.9,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/Gemini_Generated_Image_6pknga6pknga6pkn_ofxqld',
    category: 'not-coffee',
    badge: 'Chai Special',
    isFavourite: true
  },
  {
    id: 'nc3',
    name: 'Golden Milk',
    description: '',
    price: 40,
    prices: { Mini: 30, Regular: 40 },
    rating: 4.8,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/Gemini_Generated_Image_sazqqlsazqqlsazq_qxjbs7',
    category: 'not-coffee'
  },
  {
    id: 'nc4',
    name: 'Rose Milk',
    description: '',
    price: 60,
    rating: 4.9,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/Gemini_Generated_Image_o6xlafo6xlafo6xl_chm40n',
    category: 'not-coffee',
    badge: 'Refreshing',
    isFavourite: true
  },
  {
    id: 'nc5',
    name: 'Hot Chocolate',
    description: '',
    price: 75,
    rating: 4.9,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/Gemini_Generated_Image_9ud3c79ud3c79ud3_jf0ky9',
    category: 'not-coffee'
  },
  {
    id: 'nc6',
    name: 'Iced Lemon Tea',
    description: '',
    price: 60,
    rating: 4.8,
    imagePlaceholder: 'https://res.cloudinary.com/gccpyozp/image/upload/f_auto,q_auto/Gemini_Generated_Image_8a53i28a53i28a53_fhyohc',
    category: 'not-coffee'
  },

  // SOFTIES (6 items)
  {
    id: 'sf1',
    name: 'Vanilla Softy',
    description: '',
    price: 50,
    rating: 4.8,
    imagePlaceholder: '/images/vanilla-softy.jpg',
    category: 'softies'
  },
  {
    id: 'sf2',
    name: 'Filter Coffee Softy',
    description: '',
    price: 75,
    rating: 4.9,
    imagePlaceholder: '/images/filter-coffee-softy.jpg',
    category: 'softies',
    badge: 'Legendary',
    isFavourite: true
  },
  {
    id: 'sf3',
    name: 'Filter Coffee & Hazelnut Softy',
    description: '',
    price: 100,
    rating: 4.8,
    imagePlaceholder: '/images/filter-coffee-hazelnut-softy.jpg',
    category: 'softies'
  },
  {
    id: 'sf4',
    name: 'Hazelnut Softy',
    description: '',
    price: 100,
    rating: 4.7,
    imagePlaceholder: '/images/hazelnut-softy.jpg',
    category: 'softies'
  },
  {
    id: 'sf5',
    name: 'Milo Softy',
    description: '',
    price: 120,
    rating: 4.9,
    imagePlaceholder: '/images/milo-softy.jpg',
    category: 'softies',
    badge: 'New'
  },
  {
    id: 'sf6',
    name: 'Filter Coffee Softy with Brownie',
    description: '',
    price: 135,
    rating: 4.9,
    imagePlaceholder: '/images/filter-coffee-softy-with-brownie.jpg',
    category: 'softies',
    badge: 'Best Selling!',
    isFavourite: true
  },

  // SNACKS (6 items)
  {
    id: 'sn1',
    name: 'Punjabi Samosa (4 Pieces)',
    description: '',
    price: 99,
    rating: 4.8,
    imagePlaceholder: '/images/punjabi-samosa-4-pieces.jpg',
    category: 'snacks',
    badge: 'Hot Seller',
    isFavourite: true
  },
  {
    id: 'sn2',
    name: 'Cocktail Samosa (4 Pieces)',
    description: '',
    price: 99,
    rating: 4.7,
    imagePlaceholder: '/images/cocktail-samosa-4-pieces.jpg',
    category: 'snacks'
  },
  {
    id: 'sn3',
    name: 'Sabudana Vada (4 Pieces)',
    description: '',
    price: 99,
    rating: 4.8,
    imagePlaceholder: '/images/sabudana-vada-4-pieces.jpg',
    category: 'snacks'
  },
  {
    id: 'sn4',
    name: 'Hara Bhara Kabab (4 Pieces)',
    description: '',
    price: 99,
    rating: 4.7,
    imagePlaceholder: '/images/hara-bhara-kabab-4-pieces.jpg',
    category: 'snacks'
  },
  {
    id: 'sn5',
    name: 'Spring Roll (4 Pieces)',
    description: '',
    price: 99,
    rating: 4.8,
    imagePlaceholder: '/images/spring-roll-4-pieces.jpg',
    category: 'snacks'
  },
  {
    id: 'sn6',
    name: 'Mexican Pockets (4 Pieces)',
    description: '',
    price: 99,
    rating: 4.6,
    imagePlaceholder: '/images/mexican-pockets-4-pieces.jpg',
    category: 'snacks'
  },

  // MAGGIE SPECIALS (2 items)
  {
    id: 'mg1',
    name: 'Chilli Garlic Maggie',
    description: '',
    price: 69,
    rating: 4.9,
    imagePlaceholder: '/images/chilli-garlic-maggie.jpg',
    category: 'maggie',
    badge: 'Spicy',
    isFavourite: true
  },
  {
    id: 'mg2',
    name: 'Schezwan Maggie',
    description: '',
    price: 69,
    rating: 4.8,
    imagePlaceholder: '/images/schezwan-maggie.jpg',
    category: 'maggie',
    badge: 'Schezwan Heat'
  },

  // BUNS (2 items)
  {
    id: 'bn1',
    name: 'Bun Maska',
    description: '',
    price: 60,
    rating: 4.9,
    imagePlaceholder: '/images/bun-maska.jpg',
    category: 'buns',
    badge: 'Classic'
  },
  {
    id: 'bn2',
    name: 'Korean Bun',
    description: '',
    price: 90,
    rating: 4.9,
    imagePlaceholder: '/images/korean-bun.jpg',
    category: 'buns',
    badge: 'Trending'
  },

  // BITES (2 items)
  {
    id: 'bt1',
    name: 'Biscuit',
    description: '',
    price: 12,
    rating: 4.8,
    imagePlaceholder: '/images/biscuit.jpg',
    category: 'bites'
  },
  {
    id: 'bt2',
    name: 'Brownie',
    description: '',
    price: 60,
    rating: 4.8,
    imagePlaceholder: '/images/brownie.jpg',
    category: 'bites',
    badge: 'Best Choice',
    isFavourite: true
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Aishwarya Sen',
    imagePlaceholder: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    role: 'Food & Lifestyle Critic',
    text: 'FCH is a stellar culinary experience! The Signature Filter Coffee takes you straight to South India with its robust aroma. Combined with the Filter Coffee Softy, it is heaven for coffee connoisseurs.'
  },
  {
    id: 'r2',
    name: 'Vikram Malhotra',
    imagePlaceholder: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    role: 'Specialty Coffee Roaster',
    text: 'Rarely do we find a modern cafe honoring traditional chicory ratios so beautifully. The body and foam consistency are impeccable. And the Bun Maska dipped in their filter coffee is purely therapeutic.'
  },
  {
    id: 'r3',
    name: 'Pooja Hegde',
    imagePlaceholder: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    role: 'Culinary Blogger',
    text: 'From the gorgeous dark visual theme with premium orange flows, to the Korean Bun and Masala Tea, FCH is extremely aesthetic and delectable. A 10/10 masterfully crafted concept.'
  },
  {
    id: 'r4',
    name: 'Rahul Nair',
    imagePlaceholder: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    rating: 5,
    role: 'Loyal Regular',
    text: 'I visit FCH almost every day. Their Sukku Ginger Coffee is spectacular on cold days, and the Chilli Garlic Maggie is the perfect evening snack. Fast and incredibly friendly staff!'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Signature Hand-Pulled Filter Coffee Pouring',
    imagePlaceholder: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g2',
    title: 'Velvety Double Swirl Filter Coffee Softy',
    imagePlaceholder: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g3',
    title: 'Crispy Punjabi Samosa with Mint Chutney',
    imagePlaceholder: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g4',
    title: 'Frosty Premium Iced Filter Coffee with Cold Foam',
    imagePlaceholder: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g5',
    title: 'Golden Pan-fried Sabudana Vada Crunch',
    imagePlaceholder: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g6',
    title: 'Spicy Chilli Garlic Maggie Steam Bowl',
    imagePlaceholder: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g7',
    title: 'Savory Korean Garlic Bun Sliced Detail',
    imagePlaceholder: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600'
  },
  {
    id: 'g8',
    title: 'Premium Dark Aesthetic Counter View',
    imagePlaceholder: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=600'
  }
];

export const PROMO_BANNERS: PromoBanner[] = [
  {
    id: 'promo1',
    title: 'Golden Milo Softy Storm',
    description: 'Relive childhood nostalgia with extra Milo dust, sweet choco pearls, and our rich chocolate cream swirl softy.',
    tag: 'Limited Edition',
    price: '₹110',
    imagePlaceholder: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=600',
    ctaText: 'Taste Nostalgia'
  },
  {
    id: 'promo2',
    title: 'Chilled Organic Rose Milk',
    description: 'Traditional organic sweet rose petal syrup, infused back into frozen heavy cream milk with holy basil seeds.',
    tag: 'Cool Refreshment',
    price: '₹90',
    imagePlaceholder: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&q=80&w=600',
    ctaText: 'Beat The Heat'
  },
  {
    id: 'promo3',
    title: 'The Coffee Softy Experience',
    description: 'Our world-famous South Indian filter decoction whipped into a freezing, high-fat velvety cloud soft serve.',
    tag: 'Signature Dessert',
    price: '₹110',
    imagePlaceholder: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=600',
    ctaText: 'Indulge Now'
  },
  {
    id: 'promo4',
    title: 'Botanical Iced Lemon Tea',
    description: 'Fresh citrus squeeze, cold-brewed fine Nilgiri black tea leaves, sweet wildflower honey, and smashed organic mint leaves.',
    tag: 'Zesty Refresh',
    price: '₹90',
    imagePlaceholder: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&q=80&w=600',
    ctaText: 'Stay Cool'
  }
];

export const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'ig1',
    imageUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400',
    likes: '1,420',
    comments: '48',
    caption: 'That beautiful hand-pulled foam that defines our legacy. Every cup has a story. What is yours? ☕✨ #FilterCoffeeHouse #FCH'
  },
  {
    id: 'ig2',
    imageUrl: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?auto=format&fit=crop&q=80&w=400',
    likes: '2,110',
    comments: '89',
    caption: 'A freezing mountain of our legendary Filter Coffee Softy. Have you tasted the ultimate double swirl? 🍦🤎 #SoftyLove #FCH'
  },
  {
    id: 'ig3',
    imageUrl: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=400',
    likes: '940',
    comments: '23',
    caption: 'Crisp, golden Punjabi Samosas freshly fried to perfection! The ultimate companion to your evening chai or filter coffee. 🥟🔥 #ChaiTime'
  },
  {
    id: 'ig4',
    imageUrl: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&q=80&w=400',
    likes: '1,830',
    comments: '61',
    caption: 'Escaping the summer heat with our Signature Cold Coffee. Rich, dense, frothed with premium ice cream! ❄️☕ #IcedCoffee #LuxeVibes'
  },
  {
    id: 'ig5',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400',
    likes: '1,250',
    comments: '35',
    caption: 'Korean Garlic Cheese Buns right out of the baking deck. Rich cream cheese meeting delicious garlic butter herbs! 🧄🍞 #KoreanBun'
  },
  {
    id: 'ig6',
    imageUrl: 'https://images.unsplash.com/photo-1612927601601-6638404737ce?auto=format&fit=crop&q=80&w=400',
    likes: '2,400',
    comments: '112',
    caption: 'Because no late-night discussion is complete without a piping hot bowl of Chilli Garlic Maggie! 🌶️🍜 #MaggieTime #LateNightFCH'
  }
];
