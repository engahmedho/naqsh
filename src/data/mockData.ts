import type { User, Product, HeritageSite, Artisan, Order, Category } from '@/types';

// Helper to generate IDs
export const generateId = () => Math.random().toString(36).substring(2, 15);

// Helper to hash password (simple base64 for prototype)
export const hashPassword = (password: string): string => {
  return btoa(password + 'nash_salt');
};

export const verifyPassword = (password: string, hashed: string): boolean => {
  return hashPassword(password) === hashed;
};

// Admin Users
export const mockUsers: User[] = [
  {
    id: 'admin_1',
    email: 'admin@nash.com',
    password: hashPassword('admin123'),
    name: 'المشرف العام',
    role: 'admin',
    avatar: '/images/artisans/admin.webp',
    createdAt: '2024-01-01T00:00:00Z',
    phone: '+966 50 000 0000',
    address: 'الرياض، المملكة العربية السعودية'
  },
  {
    id: 'user_1',
    email: 'user@nash.com',
    password: hashPassword('user123'),
    name: 'أحمد محمد',
    role: 'user',
    avatar: '/images/artisans/user-1.jpg',
    createdAt: '2024-01-15T00:00:00Z',
    phone: '+966 55 123 4567',
    address: 'جدة، المملكة العربية السعودية'
  },
  {
    id: 'user_2',
    email: 'sara@example.com',
    password: hashPassword('sara123'),
    name: 'سارة العلي',
    role: 'user',
    avatar: '/images/artisans/user-2.jpg',
    createdAt: '2024-02-01T00:00:00Z',
    phone: '+966 54 987 6543',
    address: 'الدمام، المملكة العربية السعودية'
  }
];

// Categories
export const mockCategories: Category[] = [
  { id: 'cat_1', name: 'Pottery', nameAr: 'فخاريات', icon: 'Palette', count: 24 },
  { id: 'cat_2', name: 'Textiles', nameAr: 'منسوجات', icon: 'Scissors', count: 18 },
  { id: 'cat_3', name: 'Jewelry', nameAr: 'مجوهرات', icon: 'Gem', count: 32 },
  { id: 'cat_4', name: 'Woodwork', nameAr: 'نجارة', icon: 'TreePine', count: 15 },
  { id: 'cat_5', name: 'Metalwork', nameAr: 'حدادة', icon: 'Hammer', count: 12 },
  { id: 'cat_6', name: 'Calligraphy', nameAr: 'خط عربي', icon: 'PenTool', count: 20 },
];

// Products
export const mockProducts: Product[] = [
  {
    id: 'prod_1',
    name: 'Traditional Najdi Pot',
    nameAr: 'جرّة نجدية تقليدية',
    description: 'Handcrafted pottery from Najd region, featuring traditional geometric patterns and natural clay colors.',
    descriptionAr: 'فخار مصنوع يدوياً من منطقة نجد، يتميز بالأنماط الهندسية التقليدية وألوان الطين الطبيعية.',
    price: 350,
    originalPrice: 450,
    images: [
      '/images/products/najdi-pot.jpg',
    ],
    category: 'Pottery',
    categoryAr: 'فخاريات',
    artisanId: 'art_1',
    artisanName: 'محمد الفخاري',
    rating: 4.8,
    reviews: 24,
    inStock: true,
    quantity: 10,
    featured: true,
    createdAt: '2024-01-10T00:00:00Z',
    tags: ['traditional', 'handmade', 'najdi']
  },
  {
    id: 'prod_2',
    name: 'Sadu Woven Cushion',
    nameAr: 'مخدة سدو منسوجة',
    description: 'Authentic Sadu weaving with traditional Bedouin patterns, made from natural wool.',
    descriptionAr: 'نسيج سدو أصيل بأنماط بدوية تقليدية، مصنوع من الصوف الطبيعي.',
    price: 280,
    images: [
      '/images/products/sadu-cushion.jpg',
    ],
    category: 'Textiles',
    categoryAr: 'منسوجات',
    artisanId: 'art_2',
    artisanName: 'نورة الحربي',
    rating: 4.9,
    reviews: 18,
    inStock: true,
    quantity: 15,
    featured: true,
    createdAt: '2024-01-15T00:00:00Z',
    tags: ['sadu', 'bedouin', 'wool']
  },
  {
    id: 'prod_3',
    name: 'Arabic Calligraphy Frame',
    nameAr: 'إطار خط عربي',
    description: 'Elegant Arabic calligraphy art featuring traditional Thuluth script on handmade paper.',
    descriptionAr: 'فن خط عربي أنيق يتميز بخط الثلث التقليدي على الورق اليدوي.',
    price: 520,
    originalPrice: 650,
    images: [
      '/images/products/calligraphy.jpg',
    ],
    category: 'Calligraphy',
    categoryAr: 'خط عربي',
    artisanId: 'art_3',
    artisanName: 'عبدالله الخطاط',
    rating: 5.0,
    reviews: 32,
    inStock: true,
    quantity: 8,
    featured: true,
    createdAt: '2024-01-20T00:00:00Z',
    tags: ['calligraphy', 'thuluth', 'art']
  },
  {
    id: 'prod_4',
    name: 'Silver Dagger (Khanjar)',
    nameAr: 'خنجر فضي',
    description: 'Traditional Omani-style khanjar with intricate silver filigree work and camel bone handle.',
    descriptionAr: 'خنجر تقليدي على الطريقة العمانية مع عمل فضي دقيق وقبضة من عظم الجمل.',
    price: 1200,
    images: [
      '/images/products/khanjar.jpg',
    ],
    category: 'Metalwork',
    categoryAr: 'حدادة',
    artisanId: 'art_4',
    artisanName: 'سلطان الحداد',
    rating: 4.7,
    reviews: 15,
    inStock: true,
    quantity: 5,
    featured: false,
    createdAt: '2024-02-01T00:00:00Z',
    tags: ['khanjar', 'silver', 'traditional']
  },
  {
    id: 'prod_5',
    name: 'Rosewood Coffee Table',
    nameAr: 'طاولة قهوة من خشب الورد',
    description: 'Hand-carved rosewood coffee table featuring traditional Islamic geometric patterns.',
    descriptionAr: 'طاولة قهوة منحوتة يدوياً من خشب الورد تتميز بالأنماط الهندسية الإسلامية التقليدية.',
    price: 2800,
    images: [
      '/images/products/table.jpg',
    ],
    category: 'Woodwork',
    categoryAr: 'نجارة',
    artisanId: 'art_5',
    artisanName: 'خالد النجار',
    rating: 4.9,
    reviews: 12,
    inStock: true,
    quantity: 3,
    featured: true,
    createdAt: '2024-02-10T00:00:00Z',
    tags: ['rosewood', 'carved', 'furniture']
  },
  {
    id: 'prod_6',
    name: 'Gold-Plated Earrings',
    nameAr: 'أقراط مطلية بالذهب',
    description: 'Traditional Saudi jewelry design with modern craftsmanship, 18k gold plated.',
    descriptionAr: 'تصميم مجوهرات سعودي تقليدي بأسلوب حديث، مطلي بالذهب عيار 18.',
    price: 450,
    originalPrice: 550,
    images: [
      '/images/products/earrings.jpg',
    ],
    category: 'Jewelry',
    categoryAr: 'مجوهرات',
    artisanId: 'art_6',
    artisanName: 'فاطمة الصائغ',
    rating: 4.6,
    reviews: 28,
    inStock: true,
    quantity: 20,
    featured: false,
    createdAt: '2024-02-15T00:00:00Z',
    tags: ['gold', 'jewelry', 'earrings']
  },
  {
    id: 'prod_7',
    name: 'Date Palm Basket',
    nameAr: 'سلة نخيل التمر',
    description: 'Woven basket made from date palm leaves, perfect for serving dates and sweets.',
    descriptionAr: 'سلة منسوجة من أوراق نخيل التمر، مثالية لتقديم التمر والحلويات.',
    price: 120,
    images: [
      '/images/products/basket.jpg',
    ],
    category: 'Textiles',
    categoryAr: 'منسوجات',
    artisanId: 'art_2',
    artisanName: 'نورة الحربي',
    rating: 4.5,
    reviews: 42,
    inStock: true,
    quantity: 50,
    featured: false,
    createdAt: '2024-02-20T00:00:00Z',
    tags: ['palm', 'basket', 'eco-friendly']
  },
  {
    id: 'prod_8',
    name: 'Brass Incense Burner',
    nameAr: 'مبخرة نحاسية',
    description: 'Traditional brass incense burner with intricate engravings, includes chain for hanging.',
    descriptionAr: 'مبخرة نحاسية تقليدية بنقوش معقدة، تشمل سلسلة للتعليق.',
    price: 380,
    images: [
      '/images/products/incense-burner.jpg',
    ],
    category: 'Metalwork',
    categoryAr: 'حدادة',
    artisanId: 'art_4',
    artisanName: 'سلطان الحداد',
    rating: 4.8,
    reviews: 22,
    inStock: true,
    quantity: 12,
    featured: false,
    createdAt: '2024-03-01T00:00:00Z',
    tags: ['brass', 'incense', 'traditional']
  }
];

// Heritage Sites
export const mockSites: HeritageSite[] = [
  {
    id: 'site_1',
    name: 'Al-Ula Old Town',
    nameAr: 'العلا القديمة',
    description: 'Ancient town with over 800 mud-brick houses, dating back more than 2000 years.',
    descriptionAr: 'مدينة قديمة تضم أكثر من 800 منزل من الطوب اللبن، يعود تاريخها إلى أكثر من 2000 عام.',
    location: 'Al-Ula, Medina Province',
    locationAr: 'العلا، منطقة المدينة المنورة',
    images: [
      '/images/sites/al-ula.jpg',
    ],
    category: 'Historical',
    categoryAr: 'تاريخي',
    coordinates: { lat: 26.6167, lng: 37.9167 },
    history: 'Al-Ula Old Town was a vital stop on the incense trade route and has been inhabited for over 2000 years.',
    historyAr: 'كانت العلا القديمة محطة حيوية على طريق البخور وتمتد سكنها لأكثر من 2000 عام.',
    visitingHours: '8:00 AM - 6:00 PM',
    entryFee: 'Free',
    rating: 4.9,
    reviews: 156,
    featured: true
  },
  {
    id: 'site_2',
    name: 'Diriyah',
    nameAr: 'الدرعية',
    description: 'Birthplace of the Saudi state and a UNESCO World Heritage site.',
    descriptionAr: 'مسقط رأس الدولة السعودية وموقع تراث عالمي لليونسكو.',
    location: 'Riyadh Province',
    locationAr: 'منطقة الرياض',
    images: [
      '/images/sites/diriyah.jpg',
    ],
    category: 'UNESCO',
    categoryAr: 'يونسكو',
    coordinates: { lat: 24.7333, lng: 46.5667 },
    history: 'Diriyah was the original home of the Saudi royal family and served as the capital of the first Saudi state.',
    historyAr: 'كانت الدرعية الموطن الأصلي للعائلة المالكة السعودية وعاصمة الدولة السعودية الأولى.',
    visitingHours: '10:00 AM - 10:00 PM',
    entryFee: '50 SAR',
    rating: 4.8,
    reviews: 203,
    featured: true
  },
  {
    id: 'site_3',
    name: 'Mada\'in Saleh',
    nameAr: 'مدائن صالح',
    description: 'Ancient Nabataean city with 131 rock-cut tombs, similar to Petra in Jordan.',
    descriptionAr: 'مدينة نبطية قديمة تضم 131 قبراً منحوتاً في الصخور، مشابهة للبتراء في الأردن.',
    location: 'Al-Ula, Medina Province',
    locationAr: 'العلا، منطقة المدينة المنورة',
    images: [
      '/images/sites/madain-saleh.jpg',
    ],
    category: 'UNESCO',
    categoryAr: 'يونسكو',
    coordinates: { lat: 26.8000, lng: 37.9500 },
    history: 'Mada\'in Saleh was the southern capital of the Nabataean kingdom, second only to Petra.',
    historyAr: 'كانت مدائن صالح العاصمة الجنوبية للمملكة النبطية، ثاني أهم مدينة بعد البتراء.',
    visitingHours: '9:00 AM - 5:00 PM',
    entryFee: 'Free with permit',
    rating: 5.0,
    reviews: 312,
    featured: true
  },
  {
    id: 'site_4',
    name: 'Jeddah Historic District',
    nameAr: 'البلد التاريخي بجدة',
    description: 'Traditional Hijazi architecture with coral stone buildings and wooden balconies.',
    descriptionAr: 'عمارة حجازية تقليدية مع مباني من حجر المرجان وشرفات خشبية.',
    location: 'Jeddah, Makkah Province',
    locationAr: 'جدة، منطقة مكة المكرمة',
    images: [
      '/images/sites/jeddah.jpg',
    ],
    category: 'UNESCO',
    categoryAr: 'يونسكو',
    coordinates: { lat: 21.4833, lng: 39.1833 },
    history: 'The historic district of Jeddah was a major port for pilgrims traveling to Mecca and a center of trade.',
    historyAr: 'كانت البلد التاريخي بجدة ميناءً رئيسياً للحجاج المتجهين إلى مكة ومركزاً تجارياً.',
    visitingHours: 'Open 24 hours',
    entryFee: 'Free',
    rating: 4.7,
    reviews: 178,
    featured: false
  }
];

// Artisans
export const mockArtisans: Artisan[] = [
  {
    id: 'art_1',
    name: 'Mohammed Al-Fakhari',
    nameAr: 'محمد الفخاري',
    bio: 'Third-generation pottery master from Najd, specializing in traditional geometric patterns.',
    bioAr: 'سيد فخار من الجيل الثالث من نجد، متخصص في الأنماط الهندسية التقليدية.',
    avatar: '/images/artisans/artisan-1.webp',
    specialty: 'Pottery',
    specialtyAr: 'فخاريات',
    location: 'Riyadh',
    locationAr: 'الرياض',
    products: 24,
    rating: 4.9,
    yearsOfExperience: 35,
    featured: true
  },
  {
    id: 'art_2',
    name: 'Noura Al-Harbi',
    nameAr: 'نورة الحربي',
    bio: 'Master of Sadu weaving, preserving Bedouin textile traditions for over 20 years.',
    bioAr: 'سيدة نسيج السدو، تحافظ على تقاليد النسيج البدوي لأكثر من 20 عاماً.',
    avatar: '/images/artisans/artisan-2.webp',
    specialty: 'Textiles',
    specialtyAr: 'منسوجات',
    location: 'Hail',
    locationAr: 'حائل',
    products: 18,
    rating: 5.0,
    yearsOfExperience: 22,
    featured: true
  },
  {
    id: 'art_3',
    name: 'Abdullah Al-Khattat',
    nameAr: 'عبدالله الخطاط',
    bio: 'Renowned calligrapher specializing in Thuluth and Diwani scripts.',
    bioAr: 'خطاط مشهور متخصص في خطي الثلث والديواني.',
    avatar: '/images/artisans/artisan-3.webp',
    specialty: 'Calligraphy',
    specialtyAr: 'خط عربي',
    location: 'Makkah',
    locationAr: 'مكة المكرمة',
    products: 32,
    rating: 4.8,
    yearsOfExperience: 28,
    featured: true
  },
  {
    id: 'art_4',
    name: 'Sultan Al-Haddad',
    nameAr: 'سلطان الحداد',
    bio: 'Master metalsmith creating traditional weapons and decorative items for 30 years.',
    bioAr: 'حداد ماهر يصنع الأسلحة التقليدية والقطع الزخرفية منذ 30 عاماً.',
    avatar: '/images/artisans/artisan-4.webp',
    specialty: 'Metalwork',
    specialtyAr: 'حدادة',
    location: 'Najran',
    locationAr: 'نجران',
    products: 15,
    rating: 4.7,
    yearsOfExperience: 30,
    featured: false
  },
  {
    id: 'art_5',
    name: 'Khaled Al-Najjar',
    nameAr: 'خالد النجار',
    bio: 'Expert woodworker specializing in traditional Islamic geometric patterns.',
    bioAr: 'نجار خبير متخصص في الأنماط الهندسية الإسلامية التقليدية.',
    avatar: '/images/artisans/artisan-5.webp',
    specialty: 'Woodwork',
    specialtyAr: 'نجارة',
    location: 'Jeddah',
    locationAr: 'جدة',
    products: 12,
    rating: 4.9,
    yearsOfExperience: 25,
    featured: false
  },
  {
    id: 'art_6',
    name: 'Fatima Al-Sayegh',
    nameAr: 'فاطمة الصائغ',
    bio: 'Jewelry designer combining traditional Saudi motifs with contemporary styles.',
    bioAr: 'مصممة مجوهرات تجمع بين الطراز السعودي التقليدي والأنماط المعاصرة.',
    avatar: '/images/artisans/artisan-6.jpg',
    specialty: 'Jewelry',
    specialtyAr: 'مجوهرات',
    location: 'Dammam',
    locationAr: 'الدمام',
    products: 45,
    rating: 4.6,
    yearsOfExperience: 18,
    featured: true
  }
];

// Orders
export const mockOrders: Order[] = [
  {
    id: 'ord_1',
    userId: 'user_1',
    items: [
      { product: mockProducts[0], quantity: 1 },
      { product: mockProducts[1], quantity: 2 }
    ],
    total: 910,
    status: 'delivered',
    createdAt: '2024-02-15T10:30:00Z',
    shippingAddress: 'جدة، المملكة العربية السعودية',
    phone: '+966 55 123 4567'
  },
  {
    id: 'ord_2',
    userId: 'user_1',
    items: [
      { product: mockProducts[2], quantity: 1 }
    ],
    total: 520,
    status: 'processing',
    createdAt: '2024-03-01T14:20:00Z',
    shippingAddress: 'جدة، المملكة العربية السعودية',
    phone: '+966 55 123 4567'
  },
  {
    id: 'ord_3',
    userId: 'user_2',
    items: [
      { product: mockProducts[4], quantity: 1 },
      { product: mockProducts[6], quantity: 3 }
    ],
    total: 3160,
    status: 'shipped',
    createdAt: '2024-03-05T09:15:00Z',
    shippingAddress: 'الدمام، المملكة العربية السعودية',
    phone: '+966 54 987 6543'
  }
];

// Initialize database with mock data
export const initializeMockData = async () => {
  const { default: db } = await import('@/store/db');
  
  // Check if data already exists
  const userCount = await db.users.count();
  if (userCount > 0) {
    console.log('Database already initialized');
    return;
  }
  
  // Insert users
  for (const user of mockUsers) {
    await db.users.set(user);
  }
  
  // Insert products
  for (const product of mockProducts) {
    await db.products.set(product);
  }
  
  // Insert sites
  for (const site of mockSites) {
    await db.sites.set(site);
  }
  
  // Insert artisans
  for (const artisan of mockArtisans) {
    await db.artisans.set(artisan);
  }
  
  // Insert orders
  for (const order of mockOrders) {
    await db.orders.set(order);
  }
  
  console.log('Mock data initialized successfully');
};

export default {
  mockUsers,
  mockProducts,
  mockSites,
  mockArtisans,
  mockOrders,
  mockCategories,
  initializeMockData,
  hashPassword,
  verifyPassword
};
