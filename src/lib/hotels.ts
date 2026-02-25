export type Room = {
  id: string;
  name: string;
  price: number;
  capacity: number;
  amenities: string[];
};

export type Hotel = {
  id: string;
  name: string;
  city: string;
  pricePerNight: number;
  image: string;
  rating: number;
  description: string;
  rooms: Room[];
};

export const hotels: Hotel[] = [
  {
    id: "sunset-resort",
    name: "Sunset Resort",
    city: "Goa",
    pricePerNight: 4200,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1501117716987-c8e1ecb2106d?auto=format&fit=crop&w=1200&q=80",
    description:
      "A beachside resort with private cabanas, sunset views, and a relaxed vibe for families and couples.",
    rooms: [
      {
        id: "deluxe-ocean",
        name: "Deluxe Ocean Suite",
        price: 6200,
        capacity: 3,
        amenities: ["Ocean view", "King bed", "Balcony", "Breakfast"],
      },
      {
        id: "garden-retreat",
        name: "Garden Retreat",
        price: 4500,
        capacity: 2,
        amenities: ["Garden view", "Queen bed", "Smart TV"],
      },
      {
        id: "family-villa",
        name: "Family Villa",
        price: 7200,
        capacity: 5,
        amenities: ["Two bedrooms", "Kitchenette", "Private patio"],
      },
    ],
  },
  {
    id: "cityscape-hotel",
    name: "Cityscape Hotel",
    city: "Bengaluru",
    pricePerNight: 3600,
    rating: 4.4,
    image:
      "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80",
    description:
      "Modern business hotel in the heart of the tech district with easy access to cafes and metro.",
    rooms: [
      {
        id: "executive-king",
        name: "Executive King",
        price: 5200,
        capacity: 2,
        amenities: ["Work desk", "Fast Wi-Fi", "City view"],
      },
      {
        id: "studio-suite",
        name: "Studio Suite",
        price: 6100,
        capacity: 3,
        amenities: ["Living area", "Mini bar", "Smart TV"],
      },
      {
        id: "cozy-single",
        name: "Cozy Single",
        price: 3200,
        capacity: 1,
        amenities: ["Single bed", "Compact workspace"],
      },
    ],
  },
  {
    id: "heritage-palace",
    name: "Heritage Palace",
    city: "Jaipur",
    pricePerNight: 5400,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
    description:
      "A royal stay with heritage architecture, cultural shows, and curated dining experiences.",
    rooms: [
      {
        id: "royal-suite",
        name: "Royal Suite",
        price: 8200,
        capacity: 3,
        amenities: ["Palace view", "King bed", "Butler service"],
      },
      {
        id: "heritage-room",
        name: "Heritage Room",
        price: 5600,
        capacity: 2,
        amenities: ["Vintage decor", "Breakfast", "Wi-Fi"],
      },
      {
        id: "courtyard-classic",
        name: "Courtyard Classic",
        price: 4800,
        capacity: 2,
        amenities: ["Courtyard view", "Queen bed"],
      },
    ],
  },
];

export function getHotelById(id: string) {
  return hotels.find((hotel) => hotel.id === id);
}
