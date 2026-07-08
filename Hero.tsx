import { MenuItem, Chef, Testimonial, SpecialOffer, FAQItem, GalleryItem } from './types';

export const HERO_BACKGROUND = "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1600";
export const ABOUT_IMAGE = "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=1000";

export const MENU_ITEMS: MenuItem[] = [
  // STARTERS
  {
    id: 's1',
    name: 'Crispy Spring Rolls',
    description: 'Crisp wrapper rolls stuffed with perfectly seasoned hand-shredded fresh vegetables, glass noodles, and dynamic hints of oriental ginger, served with our signature sweet chili garlic glaze.',
    price: 199,
    category: 'STARTERS',
    image: 'https://images.unsplash.com/photo-1608500218890-c5f116717cfa?q=80&w=600',
    isVegetarian: true,
    preparationTime: '12 min'
  },
  {
    id: 's2',
    name: 'Artisanal Paneer Tikka',
    description: 'Fresh organic cottage cheese cubes marinated in high-mountain yellow mustard oil, hung curd, and a proprietary blend of freshly stone-ground Kashmiri spices, roasted over charcoal embers.',
    price: 299,
    category: 'STARTERS',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=600',
    isVegetarian: true,
    isChefSpecial: true,
    preparationTime: '15 min'
  },
  {
    id: 's3',
    name: 'Smoked Honey-Glazed Chicken Wings',
    description: 'Crisp chicken wings slow-smoked over applewood fires, coated in wild forest honey, organic ginger, and home-brewed sweet chili reduction, garnished with crushed sesame seeds.',
    price: 349,
    category: 'STARTERS',
    image: 'https://images.unsplash.com/photo-1567620832903-9fc6debc209f?q=80&w=600',
    isSpicy: true,
    preparationTime: '18 min'
  },

  // MAIN COURSE
  {
    id: 'm1',
    name: 'Signature Butter Chicken',
    description: 'Tender tandoor-roasted chicken simmered in a rich velvet gravy of slow-stewed tomatoes, roasted cashew nut butter, and organic cream, finished with aromatic sun-dried fenugreek leaves.',
    price: 449,
    category: 'MAIN COURSE',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?q=80&w=600',
    isChefSpecial: true,
    preparationTime: '20 min'
  },
  {
    id: 'm2',
    name: 'Royal Paneer Butter Masala',
    description: 'Velvety cream gravy spiced with sweet green cardamom and slow-cooked plum tomatoes, enveloping ultra-soft paneer squares, drizzled with home-churned premium ghee.',
    price: 379,
    category: 'MAIN COURSE',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?q=80&w=600',
    isVegetarian: true,
    preparationTime: '15 min'
  },
  {
    id: 'm3',
    name: 'Nawabi Vegetable Biryani',
    description: 'Fragrant premium basmati rice layered with garden vegetables, saffron threads, sweet mint, caramelized onions, and rare spices, slow-cooked under natural steam ("dum").',
    price: 299,
    category: 'MAIN COURSE',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600',
    isVegetarian: true,
    preparationTime: '22 min'
  },
  {
    id: 'm4',
    name: 'Kashmiri Chicken Biryani',
    description: 'Royal long-grain basmati layered with marinated tender chicken breast, steeped in organic saffron, fresh mint leaves, rosewater extract, and traditional mountain spices.',
    price: 399,
    category: 'MAIN COURSE',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?q=80&w=600',
    isSpicy: true,
    preparationTime: '25 min'
  },

  // PIZZA
  {
    id: 'p1',
    name: 'Wood-fired Margherita',
    description: 'Neapolitan sourdough crust baked in our 450°C wood fire, topped with fresh Italian San Marzano tomatoes, premium buffalo mozzarella pearls, fresh hand-torn sweet basil, and organic olive oil.',
    price: 299,
    category: 'PIZZA',
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=600',
    isVegetarian: true,
    preparationTime: '10 min'
  },
  {
    id: 'p2',
    name: 'Rustic Farmhouse Pizza',
    description: 'Premium thin-crust dough layered with rich herb marinara, grilled zucchini, button mushrooms, baby corn, sweet bell peppers, and fresh red onions, covered in creamy grated mozzarella.',
    price: 399,
    category: 'PIZZA',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600',
    isVegetarian: true,
    preparationTime: '12 min'
  },
  {
    id: 'p3',
    name: 'Fiery Chicken Supreme Pizza',
    description: 'Artisanal sourdough loaded with spicy pulled chicken breast, roasted garlic cloves, pickled jalapenos, sweet yellow peppers, and caramelized onions, finished with an extra-virgin hot chili oil drizzle.',
    price: 499,
    category: 'PIZZA',
    image: 'https://images.unsplash.com/photo-1534308983496-4fabb1a015ee?q=80&w=600',
    isSpicy: true,
    isChefSpecial: true,
    preparationTime: '14 min'
  },

  // PASTA
  {
    id: 'pa1',
    name: 'Creamy White Sauce Pasta',
    description: 'Penne pasta tossed in an ultra-luxurious, rich white sauce made from imported aged Parmigiano-Reggiano, fresh heavy cream, roasted garlic, and fine French herbs, topped with roasted mushrooms.',
    price: 329,
    category: 'PASTA',
    image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?q=80&w=600',
    isVegetarian: true,
    preparationTime: '15 min'
  },
  {
    id: 'pa2',
    name: 'Tuscan Red Sauce Pasta',
    description: 'Spaghetti pasta cooked perfectly al dente, tossed in our rich, 6-hour slow-simmered Tuscan plum tomato sauce with fresh basil, cracked black pepper, extra virgin olive oil, and shaved dry parmesan.',
    price: 319,
    category: 'PASTA',
    image: 'https://images.unsplash.com/photo-1563379971899-660589a01cf3?q=80&w=600',
    isVegetarian: true,
    isSpicy: true,
    preparationTime: '14 min'
  },

  // DESSERTS
  {
    id: 'd1',
    name: 'Warm Fudge Chocolate Brownie',
    description: 'Fudgy, dense, dark chocolate brownie served piping hot, crowned with a scoop of premium Madagascar vanilla bean gelato, and laced with warm homemade salted caramel and dark fudge drizzle.',
    price: 199,
    category: 'DESSERTS',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600',
    isVegetarian: true,
    isChefSpecial: true,
    preparationTime: '8 min'
  },
  {
    id: 'd2',
    name: 'The Rustic Royal Sundae',
    description: 'Artisanal scoops of roasted almond, Belgian chocolate, and dark berry gelato, tiered with warm berry compote, butter cookie crumble, gold chocolate shards, and wild cherries.',
    price: 179,
    category: 'DESSERTS',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=600',
    isVegetarian: true,
    preparationTime: '10 min'
  },

  // BEVERAGES
  {
    id: 'b1',
    name: 'Frothy Cold Coffee Espresso',
    description: 'Slow-dripped rich espresso shot blended with chilled cream, raw organic sugar, and premium cold milk, served frothy in a tall chilled glass with a dusting of dark cocoa powder.',
    price: 179,
    category: 'BEVERAGES',
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600',
    isVegetarian: true,
    preparationTime: '5 min'
  },
  {
    id: 'b2',
    name: 'Fresh Mint & Lime Mojito',
    description: 'Super refreshing summer cooler made with muddled organic spearmint leaves, fresh lime wheels, organic brown sugar syrup, and fizzy sparkling water over crushed crystal ice.',
    price: 149,
    category: 'BEVERAGES',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600',
    isVegetarian: true,
    preparationTime: '5 min'
  },
  {
    id: 'b3',
    name: 'Classic Fresh Lime Soda',
    description: 'The absolute traditional Indian thirst quencher. Hand-pressed fresh lemon juice with your choice of sweet, salted, or mixed rock-salt seasoning, topped with sparkling high-fizz club soda.',
    price: 99,
    category: 'BEVERAGES',
    image: 'https://images.unsplash.com/photo-1551024709-8f23befc6f87?q=80&w=600',
    isVegetarian: true,
    preparationTime: '4 min'
  }
];

export const CHEFS: Chef[] = [
  {
    id: 'c1',
    name: 'Chef Kabir Malhotra',
    role: 'Executive Master Chef',
    specialty: 'Contemporary Indian & Fusion Gastronomy',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=400',
    signatureDish: 'Smoked Butter Chicken Dum Biryani',
    experience: '18 Years of Culinary Artistry'
  },
  {
    id: 'c2',
    name: 'Chef Anya Sen',
    role: 'Master Pastry Artisan',
    specialty: 'French Patisserie & Decadent Desserts',
    image: 'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=400',
    signatureDish: 'Triple Chocolate Salted Caramel Spherics',
    experience: '12 Years in 5-Star Luxury Resorts'
  },
  {
    id: 'c3',
    name: 'Chef Marcus Vance',
    role: 'Head of Italian Culinary Operations',
    specialty: 'Traditional Sourdough & Tuscan Pasta Crafting',
    image: 'https://images.unsplash.com/photo-1595273670150-db0d3bf36b5a?q=80&w=400',
    signatureDish: 'Applewood Infused San Marzano Margherita',
    experience: '15 Years in Michelin-Starred Ristorantes'
  },
  {
    id: 'c4',
    name: 'Chef Rajdeep Ghai',
    role: 'Tandoor & Charcoal Specialist',
    specialty: 'Authentic Punjabi & Awadhi Clay-Oven Roastings',
    image: 'https://images.unsplash.com/photo-1622021142947-da7dedc7c39a?q=80&w=400',
    signatureDish: 'Ember-Roasted Mustard Paneer Tikka',
    experience: '16 Years in Royal Palatial Kitchens'
  }
];

export const SPECIAL_OFFERS: SpecialOffer[] = [
  {
    id: 'o1',
    title: 'Royal Weekday Indulgence',
    description: 'Immerse in fine flavors with a flat 20% discount on all premium multi-course dines from Monday to Thursday.',
    code: 'RUSTICWEEK20',
    badge: '20% OFF',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=600'
  },
  {
    id: 'o2',
    title: 'The Sourdough Feast',
    description: 'Buy any two of our hand-stretched Neapolitan stone-fired sourdough pizzas, and receive a third classic margherita absolutely free.',
    code: 'PIZZATRIO',
    badge: 'BUY 2 GET 1',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600'
  },
  {
    id: 'o3',
    title: 'Decadence Complementary',
    description: 'Dine like royalty. Enjoy any complimentary house-special dessert on our menu for all bills exceeding ₹1,500.',
    code: 'ROYALFINALE',
    badge: 'FREE DESSERT',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=600'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Rahul Sharma',
    rating: 5,
    comment: "The Rustic Spoon has completely redefined premium dining for us in Indore. The absolute highlight was their paneer tikka which melted like cotton candy, and the ambient dark jazz music sets an unparalleled luxury mood.",
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150',
    role: 'Connoisseur & Food Critic'
  },
  {
    id: 't2',
    name: 'Priya Mehta',
    rating: 5,
    comment: "Hands down the most velvet-smooth Butter Chicken I have ever tasted in my life. The level of hospitality was extraordinary — the chefs custom-tailored the spice ratio precisely to our preferences. A phenomenal 10/10 masterwork.",
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150',
    role: 'Gourmet Lifestyle Blogger'
  },
  {
    id: 't3',
    name: 'Arjun Verma',
    rating: 5,
    comment: "An absolute masterpiece of design and gastronomy. The glassmorphism interiors, stunning warm low lighting, and top-tier service standards made our marriage anniversary celebration incredibly memorable. We are definitely regular patrons now.",
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150',
    role: 'Architect & Interior Designer'
  }
];

export const FAQS: FAQItem[] = [
  {
    id: 'f1',
    question: 'Do you offer premium home delivery services?',
    answer: 'Yes, we provide dynamic priority delivery services using custom insulated heat-retaining boxes within a 10 km radius of our Indore kitchen, ensuring your dishes arrive at precise serving temperatures.'
  },
  {
    id: 'f2',
    question: 'Which online and offline payment methods do you accept?',
    answer: 'We offer seamless, secure modern payment gateways. We accept all major Credit/Debit Cards (Visa, Mastercard, Amex), UPI (Google Pay, PhonePe, Paytm), modern mobile wallets, and luxury cash dines.'
  },
  {
    id: 'f3',
    question: 'What is your table reservation policy?',
    answer: 'We highly recommend booking tables at least 2 to 4 hours in advance, especially for weekend dinner services. Reservations are held for a maximum grace period of 20 minutes to ensure pristine service cycles for all guests.'
  },
  {
    id: 'f4',
    question: 'Do you host private celebrations or corporate events?',
    answer: 'Absolutely. We feature a bespoke VIP lounge and dynamic private dining spaces perfectly suited for luxury birthday celebrations, high-end family reunions, social milestones, and corporate dinners for up to 60 guests.'
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800',
    title: 'Michelin Standard Plating',
    category: 'Gourmet Artistry',
    spanClass: 'md:col-span-2 md:row-span-2'
  },
  {
    id: 'g2',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=800',
    title: 'Clay Oven Tandoor Embers',
    category: 'Kitchen Smoke & Soul',
    spanClass: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'g3',
    image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800',
    title: 'Signature Rib Roast Glaze',
    category: 'Masterwork Selections',
    spanClass: 'md:col-span-1 md:row-span-2'
  },
  {
    id: 'g4',
    image: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800',
    title: 'Our Premium Wine Vault',
    category: 'Sommelier Vaults',
    spanClass: 'md:col-span-1 md:row-span-1'
  },
  {
    id: 'g5',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=800',
    title: 'The Luxe Dining Room',
    category: 'Luxury Ambience',
    spanClass: 'md:col-span-2 md:row-span-1'
  },
  {
    id: 'g6',
    image: 'https://images.unsplash.com/photo-1511018556340-d16986a1c194?q=80&w=800',
    title: 'Flawless Pastry Finishes',
    category: 'Sweet Decadence',
    spanClass: 'md:col-span-1 md:row-span-1'
  }
];
