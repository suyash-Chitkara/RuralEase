import { 
  Milk, 
  Cake, 
  Tent, 
  Tractor, 
  Truck, 
  Box, 
  Wheat, 
  Users, 
  Wrench, 
  HardHat,
  Sun,
  Droplets,
  Flower2,
  Hammer,
  Truck as DeliveryTruck
} from 'lucide-react';

export const categories = [
  { id: 'dairy', name: 'Dairy', icon: Milk, emoji: '🥛', color: '#3B82F6', description: 'Fresh milk, curd, and ghee from local farms.' },
  { id: 'confectioners', name: 'Confectioners', icon: Cake, emoji: '🍰', color: '#EC4899', description: 'Sweets, cakes, and bakery items for every occasion.' },
  { id: 'decorators', name: 'Decorators / Tent', icon: Tent, emoji: '🎪', color: '#8B5CF6', description: 'Wedding and event decorations with tent services.' },
  { id: 'tractor', name: 'Tractor Services', icon: Tractor, emoji: '🚜', color: '#10B981', description: 'Modern tractors for tilling and harvesting.' },
  { id: 'truck', name: 'Truck / Transport', icon: Truck, emoji: '🚛', color: '#F59E0B', description: 'Reliable transport for goods and materials.' },
  { id: 'bricks', name: 'Brick Suppliers', icon: Box, emoji: '🧱', color: '#EF4444', description: 'High-quality bricks directly from kilns.' },
  { id: 'farming', name: 'Farming Services', icon: Wheat, emoji: '🌾', color: '#84CC16', description: 'Seeds, pesticides, and consultancy for farmers.' },
  { id: 'labour', name: 'Labour', icon: Users, emoji: '👷', color: '#6366F1', description: 'Skilled and unskilled manpower for projects.' },
  { id: 'cement', name: 'Cement', icon: HardHat, emoji: '🏗️', color: '#6B7280', description: 'Multiple brands of cement for construction.' },
  { id: 'equipment', name: 'Equipment Rental', icon: Wrench, emoji: '🛠️', color: '#D97706', description: 'Rent mixers, generators, and power tools.' },
  { id: 'solar', name: 'Solar Installation', icon: Sun, emoji: '☀️', color: '#FCD34D', description: 'Solar panels and rooftop energy solutions.' },
  { id: 'water', name: 'Water Tankers', icon: Droplets, emoji: '💧', color: '#60A5FA', description: 'Clean water supply for irrigation and domestic use.' },
  { id: 'florists', name: 'Wedding Florists', icon: Flower2, emoji: '💐', color: '#F472B6', description: 'Fresh flowers and stage decorations.' },
  { id: 'repairs', name: 'Home Repairs', icon: Hammer, emoji: '🔨', color: '#A78BFA', description: 'Plumbing, electrical, and general repairs.' },
  { id: 'courier', name: 'Local Courier', icon: DeliveryTruck, emoji: '📦', color: '#F87171', description: 'Fast delivery for documents and small parcels.' }
];

export const vendors = [
  { id: 1, name: 'Prasad Dairy Farm', categoryId: 'dairy', location: 'Jehanabad, Bihar', rating: 4.8, reviews: 124, price: '₹45 - ₹60 / Ltr', image: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?q=80&w=400', verified: true, description: 'Supplying pure buffalo milk and organic ghee for over 15 years.' },
  { id: 2, name: 'Rajinder Tractor Services', categoryId: 'tractor', location: 'Patna, Bihar', rating: 4.9, reviews: 215, price: '₹800 / Hr', image: 'https://images.unsplash.com/photo-1595015610410-a4a460391b0d?q=80&w=400', verified: true, description: 'John Deere and Mahindra tractors available with modern tillers.' },
  { id: 3, name: 'Aggarwal Sweets & Tent', categoryId: 'decorators', location: 'Gaya, Bihar', rating: 4.5, reviews: 89, price: '₹15,000 Onwards', image: 'https://images.unsplash.com/photo-1519225495810-751783d9cfd7?q=80&w=400', verified: false, description: 'Complete wedding setup from food to floral decorations.' },
  { id: 4, name: 'Sharma Bricks Supply', categoryId: 'bricks', location: 'Nawada, Bihar', rating: 4.7, reviews: 312, price: '₹7,500 / 1000 Bricks', image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=400', verified: true, description: 'A-grade red bricks with on-site delivery.' },
  { id: 5, name: 'Azad Transport Co.', categoryId: 'truck', location: 'Arwal, Bihar', rating: 4.6, reviews: 156, price: '₹2,500 / Trip', image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=400', verified: true, description: 'From 1-ton pickup to 10-wheelers available for long distance.' },
  { id: 6, name: 'Verma Nursery & Seeds', categoryId: 'farming', location: 'Nalanda, Bihar', rating: 4.8, reviews: 67, price: 'Varies', image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=400', verified: true, description: 'Hybrid seeds and organic fertilizers for better yield.' },
  { id: 7, name: 'Kumar Labour Contractors', categoryId: 'labour', location: 'Muzaffarpur, Bihar', rating: 4.4, reviews: 45, price: '₹500 / Day', image: 'https://images.unsplash.com/photo-1504307651254-35680f35602d?q=80&w=400', verified: true, description: 'Reliable group of 50+ workers for construction and farm work.' },
  { id: 8, name: 'Sai Baba Cement & Sand', categoryId: 'cement', location: 'Darbhanga, Bihar', rating: 4.7, reviews: 128, price: '₹380 / Bag', image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400', verified: true, description: 'Authorized dealer for UltraTech and Ambuja cement.' },
  { id: 9, name: 'SunLight Solar Systems', categoryId: 'solar', location: 'Patna, Bihar', rating: 4.9, reviews: 42, price: '₹45,000 Onwards', image: 'https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?q=80&w=400', verified: true, description: 'Residential and commercial solar panel installation.' },
  { id: 10, name: 'Ganga Water Supply', categoryId: 'water', location: 'Jehanabad, Bihar', rating: 4.3, reviews: 18, price: '₹600 / 5000L', image: 'https://images.unsplash.com/photo-1548691905-57c36cc8d935?q=80&w=400', verified: true, description: 'Timely tanker delivery for agriculture and construction.' },
  { id: 11, name: 'Pinky Florists', categoryId: 'florists', location: 'Gaya, Bihar', rating: 4.6, reviews: 34, price: '₹5,000 / Decor', image: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?q=80&w=400', verified: false, description: 'Fresh flowers and stage decorations for weddings.' },
  { id: 12, name: 'Quick Fix Repairs', categoryId: 'repairs', location: 'Nawada, Bihar', rating: 4.7, reviews: 56, price: '₹200 Visit Fee', image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?q=80&w=400', verified: true, description: 'Expert plumbing and electrical repairs in 30 minutes.' },
  { id: 13, name: 'Local Speed Courier', categoryId: 'courier', location: 'Patna, Bihar', rating: 4.5, reviews: 142, price: '₹40 / Pkt', image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=400', verified: true, description: 'Same-day delivery for local parcels.' },
  { id: 14, name: 'Bose Rental Equipment', categoryId: 'equipment', location: 'Arwal, Bihar', rating: 4.4, reviews: 29, price: '₹1,200 / Day', image: 'https://images.unsplash.com/photo-1572916132483-37599cb597aa?q=80&w=400', verified: true, description: 'Mixer machines and generators for construction.' },
  { id: 15, name: 'Mithila Dairy', categoryId: 'dairy', location: 'Darbhanga, Bihar', rating: 4.7, reviews: 88, price: '₹50 / Ltr', image: 'https://images.unsplash.com/photo-1550583724-125581f77833?q=80&w=400', verified: true, description: 'Fresh cow and buffalo milk from Mithila region.' },
  { id: 16, name: 'Bihar Trans-Logistics', categoryId: 'truck', location: 'Begusarai, Bihar', rating: 4.6, reviews: 74, price: '₹3,000 / Trip', image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=400', verified: true, description: 'Specialized cargo and bulk transport.' },
  { id: 17, name: 'Shiv Shakti Bricks', categoryId: 'bricks', location: 'Samastipur, Bihar', rating: 4.5, reviews: 92, price: '₹8,000 / 1000', image: 'https://images.unsplash.com/photo-1590069261209-f8e9b8642343?q=80&w=400', verified: true, description: 'First-class red bricks from our own kiln.' },
  { id: 18, name: 'Tractor King Rental', categoryId: 'tractor', location: 'Munger, Bihar', rating: 4.8, reviews: 112, price: '₹900 / Hr', image: 'https://images.unsplash.com/photo-1595015610410-a4a460391b0d?q=80&w=400', verified: true, description: 'High-power tractors for heavy tilling.' },
  { id: 19, name: 'EcoSmart Solar Sol.', categoryId: 'solar', location: 'Purnia, Bihar', rating: 4.7, reviews: 26, price: '₹50,000 Onwards', image: 'https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?q=80&w=400', verified: true, description: 'Affordable solar lighting for rural homes.' },
  { id: 20, name: 'Pavitra Jal Tanker', categoryId: 'water', location: 'Katihar, Bihar', rating: 4.2, reviews: 15, price: '₹700 / 6000L', image: 'https://images.unsplash.com/photo-1548691905-57c36cc8d935?q=80&w=400', verified: true, description: 'Reliable water supply for all needs.' },
  { id: 21, name: 'Chotu Mini Truck (Tata Ace)', categoryId: 'truck', location: 'Patna, Bihar', rating: 4.9, reviews: 310, price: '₹500 / Local Trip', image: 'https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=400', verified: true, description: 'Best for local shifting and small cargo within the city.' },
  { id: 22, name: 'Bharat Heavy Haulers', categoryId: 'truck', location: 'Gaya, Bihar', rating: 4.7, reviews: 85, price: '₹12,000 / Inter-state', image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?q=80&w=400', verified: true, description: '18-wheeler trailers for industrial and heavy construction material.' }
];

export const mockStats = {
  totalBookings: 3240,
  totalVendors: 1250,
  activeServices: 15,
  revenue: '₹42.8 Lacs',
  platformGrowth: '+22.5%',
  activeUsers: 8432
};

export const recentBookings = [
  { id: 101, user: 'Amit Singh', service: 'Tractor Service', date: '2026-03-27', status: 'Completed', amount: '₹1,500' },
  { id: 102, user: 'Mohit Rao', service: 'Truck Transport', date: '2026-03-27', status: 'In Progress', amount: '₹3,200' },
  { id: 103, user: 'Sanjay Malik', service: 'Dairy Delivery', date: '2026-03-26', status: 'Completed', amount: '₹450' },
  { id: 104, user: 'Rahul Dev', service: 'Brick Supply', date: '2026-03-26', status: 'Pending', amount: '₹15,000' },
  { id: 105, user: 'Priya Verma', service: 'Solar Install', date: '2026-03-25', status: 'Pending', amount: '₹45,000' },
  { id: 106, user: 'Rakesh Jha', service: 'Water Tanker', date: '2026-03-25', status: 'In Progress', amount: '₹600' }
];

export const adminAnalytics = [
  { month: 'Oct', revenue: 12.5, bookings: 840 },
  { month: 'Nov', revenue: 15.2, bookings: 950 },
  { month: 'Dec', revenue: 22.8, bookings: 1120 },
  { month: 'Jan', revenue: 28.4, bookings: 1450 },
  { month: 'Feb', revenue: 35.1, bookings: 1680 },
  { month: 'Mar', revenue: 42.8, bookings: 2140 }
];

export const vendorStats = {
  earnings: '₹24,500',
  pendingBookings: 3,
  completedBookings: 24,
  rating: 4.8,
  growth: '+15.2%'
};
