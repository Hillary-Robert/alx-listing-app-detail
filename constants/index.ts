
export const DEFAULT_IMAGE = '/assets/apartment.jpg';

import { PropertyProps } from "@/interfaces";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Villa Ocean Breeze",
    description: "A luxury villa in Bali offering a serene oceanfront escape with premium amenities and peaceful ambiance.",
    address: {
      state: "Seminyak",
      city: "Bali",
      country: "Indonesia"
    },
    rating: 4.89,
    category: ["Luxury Villa", "Pool", "Free Parking"],
    price: 3200,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "4-6"
    },
    image: "/assets/apartment.jpg",
    discount: ""
  },
  {
    name: "Mountain Escape Chalet",
    description: "A cozy mountain getaway in Aspen with stunning views, a fireplace, and perfect for nature lovers.",
    address: {
      state: "Aspen",
      city: "Colorado",
      country: "USA"
    },
    rating: 4.70,
    category: ["Mountain View", "Fireplace", "Self Checkin"],
    price: 1800,
    offers: {
      bed: "4",
      shower: "2",
      occupants: "5-7"
    },
    image: "/assets/apartment.jpg",
    discount: "30"
  },
  {
    name: "Cozy Desert Retreat",
    description: "A charming desert hideaway in Palm Springs, ideal for couples and small families seeking tranquility.",
    address: {
      state: "Palm Springs",
      city: "California",
      country: "USA"
    },
    rating: 4.92,
    category: ["Desert View", "Pet Friendly", "Self Checkin"],
    price: 1500,
    offers: {
      bed: "2",
      shower: "1",
      occupants: "2-3"
    },
    image: "/assets/apartment.jpg",
    discount: ""
  },
  {
    name: "City Lights Penthouse",
    description: "A luxurious penthouse in New York City featuring panoramic views and top-tier modern comforts.",
    address: {
      state: "New York",
      city: "New York",
      country: "USA"
    },
    rating: 4.85,
    category: ["City View", "Free WiFi", "24h Checkin"],
    price: 4500,
    offers: {
      bed: "2",
      shower: "2",
      occupants: "2-4"
    },
    image: "/assets/apartment.jpg",
    discount: "15"
  },
  {
    name: "Riverside Cabin",
    description: "A quiet riverside escape in Queenstown with private dock and free kayaking for adventurous souls.",
    address: {
      state: "Queenstown",
      city: "Otago",
      country: "New Zealand"
    },
    rating: 4.77,
    category: ["Riverside", "Private Dock", "Free Kayaks"],
    price: 2800,
    offers: {
      bed: "3",
      shower: "2",
      occupants: "4-6"
    },
    image: "/assets/apartment.jpg",
    discount: "20"
  },
  {
    name: "Modern Beachfront Villa",
    description: "An elegant villa in Sidemen with direct beach access, private pool, and chef services for a lavish stay.",
    address: {
      state: "Sidemen",
      city: "Bali",
      country: "Indonesia"
    },
    rating: 4.95,
    category: ["Beachfront", "Private Pool", "Chef Service"],
    price: 5000,
    offers: {
      bed: "5",
      shower: "4",
      occupants: "8-10"
    },
    image: "/assets/apartment.jpg",
    discount: ""
  },
  {
    name: "Lakeside Chalet",
    description: "A scenic lakeside retreat in Banff perfect for relaxation, hiking, and breathtaking mountain views.",
    address: {
      state: "Banff",
      city: "Alberta",
      country: "Canada"
    },
    rating: 4.65,
    category: ["Lakeside", "Mountain View", "Hiking Trails"],
    price: 2300,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "4-5"
    },
    image: "/assets/apartment.jpg",
    discount: "10"
  },
  {
    name: "Tropical Garden Villa",
    description: "A peaceful villa surrounded by tropical gardens in Koh Samui, perfect for a nature-infused vacation.",
    address: {
      state: "Koh Samui",
      city: "Surat Thani",
      country: "Thailand"
    },
    rating: 4.80,
    category: ["Garden", "Free Parking", "Self Checkin"],
    price: 2750,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "5-6"
    },
    image: "/assets/apartment.jpg",
    discount: "25"
  },
  {
    name: "Urban Loft",
    description: "A stylish loft in the heart of Berlin offering modern design, connectivity, and urban convenience.",
    address: {
      state: "Berlin",
      city: "Berlin",
      country: "Germany"
    },
    rating: 4.60,
    category: ["City Center", "Free WiFi", "24h Checkin"],
    price: 2000,
    offers: {
      bed: "2",
      shower: "1",
      occupants: "2-3"
    },
    image: "/assets/apartment.jpg",
    discount: ""
  },
  {
    name: "Secluded Forest Cabin",
    description: "A rustic cabin in Whistler tucked within nature, complete with hot tub and forest seclusion.",
    address: {
      state: "Whistler",
      city: "British Columbia",
      country: "Canada"
    },
    rating: 4.72,
    category: ["Secluded", "Hot Tub", "Self Checkin"],
    price: 2600,
    offers: {
      bed: "4",
      shower: "2",
      occupants: "5-7"
    },
    image: "/assets/apartment.jpg",
    discount: "40"
  },
  {
    name: "Cliffside Villa",
    description: "An exclusive villa on the Amalfi coast with cliffside views, infinity pool, and pure elegance.",
    address: {
      state: "Amalfi",
      city: "Salerno",
      country: "Italy"
    },
    rating: 4.93,
    category: ["Cliffside", "Infinity Pool", "Sea View"],
    price: 6000,
    offers: {
      bed: "4",
      shower: "4",
      occupants: "6-8"
    },
    image: "/assets/apartment.jpg",
    discount: "50"
  },
  {
    name: "Coastal Escape Villa",
    description: "A beautiful beachfront retreat in Noosa, perfect for family getaways and seaside relaxation.",
    address: {
      state: "Noosa",
      city: "Queensland",
      country: "Australia"
    },
    rating: 4.83,
    category: ["Beachfront", "Pet Friendly", "Free Parking"],
    price: 3400,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "4-6"
    },
    image: "/assets/apartment.jpg",
    discount: ""
  },
  {
    name: "Historical Villa",
    description: "A timeless villa in Florence blending classic charm and comfort in a historical setting.",
    address: {
      state: "Florence",
      city: "Tuscany",
      country: "Italy"
    },
    rating: 4.67,
    category: ["Historical", "Free Breakfast", "Self Checkin"],
    price: 2700,
    offers: {
      bed: "2",
      shower: "2",
      occupants: "2-4"
    },
    image: "/assets/apartment.jpg",
    discount: "35"
  },
  {
    name: "Downtown Apartment",
    description: "A smartly designed apartment in the heart of Tokyo, ideal for business and city explorers.",
    address: {
      state: "Tokyo",
      city: "Tokyo",
      country: "Japan"
    },
    rating: 4.81,
    category: ["City Center", "Free WiFi", "Public Transport"],
    price: 2200,
    offers: {
      bed: "1",
      shower: "1",
      occupants: "2"
    },
    image: "/assets/apartment.jpg",
    discount: ""
  },
  {
    name: "Luxury Safari Lodge",
    description: "A high-end safari lodge in Serengeti offering guided tours and luxurious accommodations.",
    address: {
      state: "Serengeti",
      city: "Mara",
      country: "Tanzania"
    },
    rating: 4.97,
    category: ["Safari", "Guided Tours", "Free Breakfast"],
    price: 4500,
    offers: {
      bed: "4",
      shower: "4",
      occupants: "6-8"
    },
    image: "/assets/apartment.jpg",
    discount: "20"
  },
  {
    name: "Countryside Cottage",
    description: "A cozy cottage in the Cotswolds with fireplace and countryside charm, perfect for peaceful stays.",
    address: {
      state: "Cotswolds",
      city: "Gloucestershire",
      country: "UK"
    },
    rating: 4.58,
    category: ["Countryside", "Fireplace", "Self Checkin"],
    price: 1800,
    offers: {
      bed: "2",
      shower: "1",
      occupants: "2-4"
    },
    image: "/assets/apartment.jpg",
    discount: "25"
  },
  {
    name: "Riverfront Mansion",
    description: "A grand Parisian mansion by the river with private garden and exquisite views.",
    address: {
      state: "Paris",
      city: "Île-de-France",
      country: "France"
    },
    rating: 4.86,
    category: ["Riverfront", "Private Garden", "Self Checkin"],
    price: 5000,
    offers: {
      bed: "4",
      shower: "3",
      occupants: "6-8"
    },
    image: "/assets/apartment.jpg",
    discount: "30"
  },
  {
    name: "Ski Chalet",
    description: "A ski-in chalet in Zermatt with fireplace and mountain views, perfect for winter holidays.",
    address: {
      state: "Zermatt",
      city: "Valais",
      country: "Switzerland"
    },
    rating: 4.75,
    category: ["Mountain View", "Ski Access", "Fireplace"],
    price: 3900,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "4-5"
    },
    image: "/assets/apartment.jpg",
    discount: ""
  },
  {
    name: "Island Paradise Villa",
    description: "A stunning villa in Seychelles offering beachfront luxury, private pool, and chef service.",
    address: {
      state: "Mahe",
      city: "Victoria",
      country: "Seychelles"
    },
    rating: 4.98,
    category: ["Beachfront", "Private Pool", "Chef Service"],
    price: 6500,
    offers: {
      bed: "5",
      shower: "5",
      occupants: "8-10"
    },
    image: "/assets/apartment.jpg",
    discount: "60"
  },
  {
    name: "Clifftop Retreat",
    description: "An upscale retreat in Cape Town perched above the ocean with pool and self check-in convenience.",
    address: {
      state: "Cape Town",
      city: "Western Cape",
      country: "South Africa"
    },
    rating: 4.78,
    category: ["Ocean View", "Private Pool", "Self Checkin"],
    price: 4100,
    offers: {
      bed: "3",
      shower: "3",
      occupants: "4-5"
    },
    image: "/assets/apartment.jpg",
    discount: ""
  }
];
