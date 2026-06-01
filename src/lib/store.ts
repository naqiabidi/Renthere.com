import { create } from 'zustand';

export interface BookingItem {
  id: string;
  name: string;
  image: string;
  dates: string;
  duration: string;
  status: 'Active' | 'Pending' | 'Approved' | 'Completed' | 'Rejected' | 'Cancelled';
  price: string;
  startDate?: string;
  endDate?: string;
  address?: string;
  deliveryRequired?: boolean;
  installationRequired?: boolean;
  notes?: string;
  securityDeposit?: string;
  subtotal?: string;
  platformFee?: string;
  couponApplied?: string;
  createdAt?: string;
}

export interface OwnerRequest {
  id: string;
  renterName: string;
  renterAvatar: string;
  renterEmail: string;
  renterPhone: string;
  renterRating: number;
  renterVerified: boolean;
  renterJoinedYear: number;
  renterCompletedRentals: number;
  applianceName: string;
  applianceImage: string;
  applianceCategory: string;
  dates: string;
  duration: string;
  startDate: string;
  endDate: string;
  requestedOn: string;
  price: string;
  securityDeposit: string;
  subtotal: string;
  platformFee: string;
  netEarnings: string;
  status: 'Pending' | 'Approved' | 'Rejected' | 'Active' | 'Completed';
  address?: string;
  notes?: string;
  rejectReason?: string;
  rejectMessage?: string;
}

export interface ListingItem {
  id: string;
  title: string;
  category: string;
  pricePerDay: string;
  securityDeposit: string;
  isAvailable: boolean;
  image: string;
  views: number;
  requestsCount: number;
  description?: string;
  brand?: string;
  modelNumber?: string;
  condition?: string;
  features?: string[];
  weeklyPrice?: string;
  monthlyPrice?: string;
  minRental?: number;
  maxRental?: number;
  deliveryAvailable?: boolean;
  installationAvailable?: boolean;
  blockedDates?: string[];
  location?: string;
  createdAt?: string;
  images?: string[];
}

export interface DraftListing {
  id: string;
  step: number;
  title?: string;
  category?: string;
  pricePerDay?: string;
  securityDeposit?: string;
  image?: string;
  description?: string;
  brand?: string;
  modelNumber?: string;
  condition?: string;
  features?: string[];
  weeklyPrice?: string;
  monthlyPrice?: string;
  minRental?: number;
  maxRental?: number;
  deliveryAvailable?: boolean;
  installationAvailable?: boolean;
  blockedDates?: string[];
  location?: string;
  lastUpdated: string;
  images?: string[];
}

export interface BusinessPartner {
  companyName: string;
  gstNumber: string;
  registrationNumber: string;
  businessAddress: string;
  contactPerson: string;
  businessEmail: string;
  businessPhone: string;
  verificationStatus: 'Pending' | 'Approved' | 'Rejected' | 'Suspended';
  logo?: string;
  rating: number;
  totalRentals: number;
  revenue: number;
}

export const MOCK_LISTINGS: ListingItem[] = [
  {
    id: 'l-1',
    title: 'Samsung 324L Double Door Refrigerator',
    image: '/refrigerator_appliance.png',
    pricePerDay: '₹220',
    category: 'Refrigerator',
    securityDeposit: '₹2000',
    isAvailable: true,
    views: 148,
    requestsCount: 2,
    brand: 'Samsung',
    condition: 'Good',
    description: 'Highly energy-efficient Samsung double door refrigerator with smart inverter technology. It has uniform cooling performance and keeps items fresh for up to 15 days.',
    features: ['Inverter', '5 Star Rated', 'Low Power Consumption'],
    location: 'Lucknow'
  },
  {
    id: 'l-2',
    title: 'Panasonic 27L Convection Microwave',
    image: '/refrigerator_appliance.png',
    pricePerDay: '₹120',
    category: 'Microwave',
    securityDeposit: '₹1500',
    isAvailable: true,
    views: 64,
    requestsCount: 0,
    brand: 'Panasonic',
    condition: 'Like New',
    description: 'Panasonic convection microwave with 360-degree heat distribution. Perfect for baking, grilling, reheating, and quick custom cooking recipes.',
    features: ['360 Heating', 'Compact Design', 'Touch Screen Controls'],
    location: 'Lucknow'
  },
  {
    id: 'l-3',
    title: 'Kent Grand Plus RO Water Purifier',
    image: '/washer_appliance.png',
    pricePerDay: '₹95',
    category: 'Water Purifier',
    securityDeposit: '₹1000',
    isAvailable: false,
    views: 42,
    requestsCount: 1,
    brand: 'Kent',
    condition: 'Good',
    description: 'Kent multi-stage water purifier with RO + UV + UF technology. Ensures mineral-rich pure drinking water with smart filter change indicators.',
    features: ['RO+UV+UF', 'Mineral RO Technology', 'Filter Alert'],
    location: 'Lucknow'
  },
];

interface DashboardState {
  role: 'renter' | 'owner' | 'mixed';
  setRole: (role: 'renter' | 'owner' | 'mixed') => void;
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  wishlistOpen: boolean;
  setWishlistOpen: (open: boolean) => void;
  wishlistCount: number;
  setWishlistCount: (count: number) => void;
  
  // Dynamic listings and drafts state
  listings: ListingItem[];
  drafts: DraftListing[];
  setListings: (listings: ListingItem[]) => void;
  setDrafts: (drafts: DraftListing[]) => void;
  addListing: (listing: ListingItem) => void;
  updateListing: (id: string, updates: Partial<ListingItem>) => void;
  deleteListing: (id: string) => void;
  saveDraft: (draft: DraftListing) => void;
  deleteDraft: (id: string) => void;
  
  // Dynamic bookings and address states
  bookings: BookingItem[];
  addresses: string[];
  setBookings: (bookings: BookingItem[]) => void;
  setAddresses: (addresses: string[]) => void;
  addBooking: (booking: BookingItem) => void;
  updateBookingStatus: (id: string, status: BookingItem['status']) => void;
  extendBookingDays: (id: string, days: number, additionalCost: number) => void;
  addAddress: (address: string) => void;
  
  // Dynamic owner requests state
  ownerRequests: OwnerRequest[];
  setOwnerRequests: (requests: OwnerRequest[]) => void;
  updateOwnerRequestStatus: (id: string, status: OwnerRequest['status'], rejectReason?: string, rejectMessage?: string) => void;
  approveMultipleOwnerRequests: (ids: string[]) => void;
  rejectMultipleOwnerRequests: (ids: string[]) => void;
  
  userType: 'customer' | 'business';
  setUserType: (type: 'customer' | 'business') => void;
  verificationStatus: 'Pending' | 'Approved' | 'Rejected' | 'Suspended';
  setVerificationStatus: (status: 'Pending' | 'Approved' | 'Rejected' | 'Suspended') => void;
  businessPartner: BusinessPartner;
  submitBusinessVerification: (details: Omit<BusinessPartner, 'verificationStatus' | 'rating' | 'totalRentals' | 'revenue'>) => void;

  initializeStore: () => void;
}

export const MOCK_BOOKINGS: BookingItem[] = [
  {
    id: 'b-1',
    name: 'LG 1.5 Ton AC',
    image: '/ac_appliance.png',
    dates: '10 Jun - 15 Jun',
    duration: '5 Days',
    status: 'Active',
    price: '₹750',
    startDate: '2026-06-10',
    endDate: '2026-06-15',
    address: 'Sector 14, Indiranagar, Lucknow, UP - 226016',
    deliveryRequired: true,
    installationRequired: false,
    securityDeposit: '₹2000',
    subtotal: '₹1995',
    platformFee: '₹99'
  },
  {
    id: 'b-2',
    name: 'Sony Bravia 55" 4K OLED TV',
    image: '/refrigerator_appliance.png',
    dates: '18 Jun - 20 Jun',
    duration: '2 Days',
    status: 'Pending',
    price: '₹400',
    startDate: '2026-06-18',
    endDate: '2026-06-20',
    address: 'Sector 14, Indiranagar, Lucknow, UP - 226016',
    deliveryRequired: true,
    installationRequired: true,
    securityDeposit: '₹1500',
    subtotal: '₹798',
    platformFee: '₹99'
  },
  {
    id: 'b-3',
    name: 'Whirlpool 8kg Washing Machine',
    image: '/washer_appliance.png',
    dates: '01 May - 08 May',
    duration: '7 Days',
    status: 'Completed',
    price: '₹840',
    startDate: '2026-05-01',
    endDate: '2026-05-08',
    address: 'Sector 14, Indiranagar, Lucknow, UP - 226016',
    deliveryRequired: false,
    installationRequired: false,
    securityDeposit: '₹1000',
    subtotal: '₹665',
    platformFee: '₹99'
  },
];

const DEFAULT_ADDRESSES = [
  'Sector 14, Indiranagar, Lucknow, UP - 226016',
  'DLF MyPad, Vibhuti Khand, Gomti Nagar, Lucknow, UP - 226010',
];

export const MOCK_OWNER_REQUESTS: OwnerRequest[] = [
  {
    id: 'REN-24581',
    renterName: 'Priya Sharma',
    renterAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    renterEmail: 'priya.sharma@example.com',
    renterPhone: '+91 98765 43210',
    renterRating: 4.9,
    renterVerified: true,
    renterJoinedYear: 2025,
    renterCompletedRentals: 14,
    applianceName: 'LG 1.5 Ton Inverter AC',
    applianceImage: '/ac_appliance.png',
    applianceCategory: 'Air Conditioner',
    dates: '10 Jun - 15 Jun',
    duration: '5 Days',
    startDate: '2026-06-10',
    endDate: '2026-06-15',
    requestedOn: '2026-06-01',
    price: '₹4,094',
    securityDeposit: '₹2,000',
    subtotal: '₹3,995',
    platformFee: '₹99',
    netEarnings: '₹3,896',
    status: 'Pending',
    address: 'DLF MyPad, Gomti Nagar, Lucknow, UP - 226010',
    notes: 'Please ensure professional installation on arrival as the room has height constraints.'
  },
  {
    id: 'REN-85619',
    renterName: 'Rohan Gupta',
    renterAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    renterEmail: 'rohan.gupta@example.com',
    renterPhone: '+91 91234 56789',
    renterRating: 4.7,
    renterVerified: true,
    renterJoinedYear: 2024,
    renterCompletedRentals: 8,
    applianceName: 'Samsung 324L Double Door Refrigerator',
    applianceImage: '/refrigerator_appliance.png',
    applianceCategory: 'Refrigerator',
    dates: '12 Jun - 17 Jun',
    duration: '5 Days',
    startDate: '2026-06-12',
    endDate: '2026-06-17',
    requestedOn: '2026-06-01',
    price: '₹1,100',
    securityDeposit: '₹2,000',
    subtotal: '₹1,001',
    platformFee: '₹99',
    netEarnings: '₹902',
    status: 'Pending',
    address: 'Hazratganj Main Road, Lucknow, UP - 226001',
    notes: 'Ground floor delivery preferred.'
  },
  {
    id: 'REN-31048',
    renterName: 'Anjali Verma',
    renterAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    renterEmail: 'anjali.verma@example.com',
    renterPhone: '+91 93456 78901',
    renterRating: 4.8,
    renterVerified: true,
    renterJoinedYear: 2025,
    renterCompletedRentals: 5,
    applianceName: 'Whirlpool 8kg Washing Machine',
    applianceImage: '/washer_appliance.png',
    applianceCategory: 'Washing Machine',
    dates: '28 May - 05 Jun',
    duration: '8 Days',
    startDate: '2026-05-28',
    endDate: '2026-06-05',
    requestedOn: '2026-05-25',
    price: '₹960',
    securityDeposit: '₹1,000',
    subtotal: '₹861',
    platformFee: '₹99',
    netEarnings: '₹762',
    status: 'Active',
    address: 'Sector 4, Vikas Nagar, Lucknow, UP - 226022',
    notes: 'Please call before arriving.'
  },
  {
    id: 'REN-49821',
    renterName: 'Amit Patel',
    renterAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    renterEmail: 'amit.patel@example.com',
    renterPhone: '+91 94567 89012',
    renterRating: 4.5,
    renterVerified: false,
    renterJoinedYear: 2026,
    renterCompletedRentals: 1,
    applianceName: 'Sony Bravia 55" 4K OLED TV',
    applianceImage: '/refrigerator_appliance.png',
    applianceCategory: 'Television',
    dates: '30 May - 03 Jun',
    duration: '4 Days',
    startDate: '2026-05-30',
    endDate: '2026-06-03',
    requestedOn: '2026-05-27',
    price: '₹800',
    securityDeposit: '₹1,500',
    subtotal: '₹701',
    platformFee: '₹99',
    netEarnings: '₹602',
    status: 'Active',
    address: 'Vibhuti Khand, Gomti Nagar, Lucknow, UP - 226010',
    notes: 'Requires dynamic wall-mount bracket.'
  },
  {
    id: 'REN-92384',
    renterName: 'Neha Sen',
    renterAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    renterEmail: 'neha.sen@example.com',
    renterPhone: '+91 95678 90123',
    renterRating: 5.0,
    renterVerified: true,
    renterJoinedYear: 2023,
    renterCompletedRentals: 26,
    applianceName: 'Kent Grand Plus RO Water Purifier',
    applianceImage: '/washer_appliance.png',
    applianceCategory: 'Water Purifier',
    dates: '15 May - 20 May',
    duration: '5 Days',
    startDate: '2026-05-15',
    endDate: '2026-05-20',
    requestedOn: '2026-05-12',
    price: '₹475',
    securityDeposit: '₹1,000',
    subtotal: '₹376',
    platformFee: '₹99',
    netEarnings: '₹277',
    status: 'Completed',
    address: 'Indiranagar Main Road, Lucknow, UP - 226016'
  },
  {
    id: 'REN-71285',
    renterName: 'Sanjay Dutt',
    renterAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    renterEmail: 'sanjay.dutt@example.com',
    renterPhone: '+91 96789 01234',
    renterRating: 4.2,
    renterVerified: true,
    renterJoinedYear: 2024,
    renterCompletedRentals: 4,
    applianceName: 'Panasonic 27L Convection Microwave',
    applianceImage: '/refrigerator_appliance.png',
    applianceCategory: 'Microwave',
    dates: '01 Jun - 05 Jun',
    duration: '4 Days',
    startDate: '2026-06-01',
    endDate: '2026-06-05',
    requestedOn: '2026-05-29',
    price: '₹480',
    securityDeposit: '₹1,500',
    subtotal: '₹381',
    platformFee: '₹99',
    netEarnings: '₹282',
    status: 'Rejected',
    rejectReason: 'Maintenance',
    rejectMessage: 'Microwave is scheduled for standard component replacement check and recalibration.',
    address: 'Hazratganj Lane 2, Lucknow, UP - 226001'
  }
];

export const useDashboardStore = create<DashboardState>((set, get) => ({
  role: 'renter',
  setRole: (role) => set({ role }),
  userType: 'customer',
  setUserType: (type) => {
    set({ 
      userType: type,
      role: type === 'customer' ? 'renter' : 'owner'
    });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_user_type', type);
    }
  },
  verificationStatus: 'Approved',
  setVerificationStatus: (status) => {
    set((state) => ({
      verificationStatus: status,
      businessPartner: {
        ...state.businessPartner,
        verificationStatus: status
      }
    }));
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_verification_status', status);
    }
  },
  businessPartner: {
    companyName: 'CoolRent Appliances Pvt Ltd',
    gstNumber: '09AAACC1234D1Z5',
    registrationNumber: 'REG-88274819',
    businessAddress: 'Sector 14, Indiranagar, Lucknow, UP - 226016',
    contactPerson: 'Rahul Sharma',
    businessEmail: 'partner@coolrent.com',
    businessPhone: '+91 98765 43210',
    verificationStatus: 'Approved',
    rating: 4.8,
    totalRentals: 245,
    revenue: 24500
  },
  submitBusinessVerification: (details) => {
    set((state) => {
      const updatedPartner = {
        ...state.businessPartner,
        ...details,
        verificationStatus: 'Pending' as const
      };
      if (typeof window !== 'undefined') {
        localStorage.setItem('renting_business_partner', JSON.stringify(updatedPartner));
      }
      return {
        verificationStatus: 'Pending' as const,
        businessPartner: updatedPartner
      };
    });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_verification_status', 'Pending');
    }
  },
  sidebarOpen: false,
  setSidebarOpen: (open) => set({ sidebarOpen: open }),
  wishlistOpen: false,
  setWishlistOpen: (open) => set({ wishlistOpen: open }),
  wishlistCount: 5,
  setWishlistCount: (count) => set({ wishlistCount: count }),

  listings: MOCK_LISTINGS,
  drafts: [],
  bookings: MOCK_BOOKINGS,
  addresses: DEFAULT_ADDRESSES,
  ownerRequests: MOCK_OWNER_REQUESTS,

  setListings: (listings) => {
    set({ listings });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_listings', JSON.stringify(listings));
    }
  },

  setDrafts: (drafts) => {
    set({ drafts });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_drafts', JSON.stringify(drafts));
    }
  },

  setBookings: (bookings) => {
    set({ bookings });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_bookings', JSON.stringify(bookings));
    }
  },

  setAddresses: (addresses) => {
    set({ addresses });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_addresses', JSON.stringify(addresses));
    }
  },

  addListing: (listing) => {
    const newListings = [listing, ...get().listings];
    set({ listings: newListings });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_listings', JSON.stringify(newListings));
    }
  },

  updateListing: (id, updates) => {
    const newListings = get().listings.map(item => item.id === id ? { ...item, ...updates } : item);
    set({ listings: newListings });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_listings', JSON.stringify(newListings));
    }
  },

  deleteListing: (id) => {
    const newListings = get().listings.filter(item => item.id !== id);
    set({ listings: newListings });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_listings', JSON.stringify(newListings));
    }
  },

  saveDraft: (draft) => {
    const existingIndex = get().drafts.findIndex(item => item.id === draft.id);
    let newDrafts = [...get().drafts];
    if (existingIndex > -1) {
      newDrafts[existingIndex] = { ...newDrafts[existingIndex], ...draft, lastUpdated: new Date().toISOString() };
    } else {
      newDrafts = [draft, ...newDrafts];
    }
    set({ drafts: newDrafts });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_drafts', JSON.stringify(newDrafts));
    }
  },

  deleteDraft: (id) => {
    const newDrafts = get().drafts.filter(item => item.id !== id);
    set({ drafts: newDrafts });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_drafts', JSON.stringify(newDrafts));
    }
  },

  addBooking: (booking) => {
    const newBookings = [booking, ...get().bookings];
    set({ bookings: newBookings });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_bookings', JSON.stringify(newBookings));
    }
  },

  updateBookingStatus: (id, status) => {
    const newBookings = get().bookings.map(item => item.id === id ? { ...item, status } : item);
    set({ bookings: newBookings });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_bookings', JSON.stringify(newBookings));
    }
  },

  addAddress: (address) => {
    const newAddresses = [...get().addresses, address];
    set({ addresses: newAddresses });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_addresses', JSON.stringify(newAddresses));
    }
  },

  setOwnerRequests: (ownerRequests) => {
    set({ ownerRequests });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_owner_requests', JSON.stringify(ownerRequests));
    }
  },

  updateOwnerRequestStatus: (id, status, rejectReason, rejectMessage) => {
    const newRequests = get().ownerRequests.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status,
          rejectReason: rejectReason || item.rejectReason,
          rejectMessage: rejectMessage || item.rejectMessage,
        };
      }
      return item;
    });
    set({ ownerRequests: newRequests });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_owner_requests', JSON.stringify(newRequests));
    }
  },

  approveMultipleOwnerRequests: (ids) => {
    const newRequests = get().ownerRequests.map(item => {
      if (ids.includes(item.id) && item.status === 'Pending') {
        return { ...item, status: 'Approved' as const };
      }
      return item;
    });
    set({ ownerRequests: newRequests });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_owner_requests', JSON.stringify(newRequests));
    }
  },

  rejectMultipleOwnerRequests: (ids) => {
    const newRequests = get().ownerRequests.map(item => {
      if (ids.includes(item.id) && item.status === 'Pending') {
        return { ...item, status: 'Rejected' as const, rejectReason: 'Already Reserved', rejectMessage: 'Bulk rejection due to overlapping reservations.' };
      }
      return item;
    });
    set({ ownerRequests: newRequests });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_owner_requests', JSON.stringify(newRequests));
    }
  },

  extendBookingDays: (id, days, additionalCost) => {
    const newBookings = get().bookings.map(item => {
      if (item.id === id) {
        const currDur = parseInt(item.duration) || 0;
        const newDur = currDur + days;
        
        const currPrice = parseFloat(item.price.replace(/[^0-9]/g, '')) || 0;
        const newPrice = currPrice + additionalCost;

        let newEndDate = item.endDate || '';
        let newDates = item.dates;
        if (item.endDate) {
          const dateObj = new Date(item.endDate);
          dateObj.setDate(dateObj.getDate() + days);
          newEndDate = dateObj.toISOString().split('T')[0];
          
          if (item.startDate) {
            const startObj = new Date(item.startDate);
            newDates = `${startObj.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })} - ${dateObj.toLocaleDateString('en-US', { day: 'numeric', month: 'short' })}`;
          }
        }

        return {
          ...item,
          duration: `${newDur} Days`,
          price: `₹${newPrice}`,
          endDate: newEndDate,
          dates: newDates,
        };
      }
      return item;
    });

    set({ bookings: newBookings });
    if (typeof window !== 'undefined') {
      localStorage.setItem('renting_bookings', JSON.stringify(newBookings));
    }
  },

  initializeStore: () => {
    if (typeof window !== 'undefined') {
      const storedUserType = localStorage.getItem('renting_user_type');
      const storedStatus = localStorage.getItem('renting_verification_status');
      const storedPartner = localStorage.getItem('renting_business_partner');
      
      if (storedUserType === 'customer' || storedUserType === 'business') {
        set({ 
          userType: storedUserType,
          role: storedUserType === 'customer' ? 'renter' : 'owner'
        });
      }
      if (storedStatus) {
        set((state) => ({
          verificationStatus: storedStatus as any,
          businessPartner: {
            ...state.businessPartner,
            verificationStatus: storedStatus as any
          }
        }));
      }
      if (storedPartner) {
        set({ businessPartner: JSON.parse(storedPartner) });
      }

      const storedListings = localStorage.getItem('renting_listings');
      const storedDrafts = localStorage.getItem('renting_drafts');
      const storedBookings = localStorage.getItem('renting_bookings');
      const storedAddresses = localStorage.getItem('renting_addresses');
      const storedOwnerRequests = localStorage.getItem('renting_owner_requests');
      if (storedListings) {
        set({ listings: JSON.parse(storedListings) });
      }
      if (storedDrafts) {
        set({ drafts: JSON.parse(storedDrafts) });
      }
      if (storedBookings) {
        set({ bookings: JSON.parse(storedBookings) });
      }
      if (storedAddresses) {
        set({ addresses: JSON.parse(storedAddresses) });
      }
      if (storedOwnerRequests) {
        set({ ownerRequests: JSON.parse(storedOwnerRequests) });
      }
    }
  }
}));
