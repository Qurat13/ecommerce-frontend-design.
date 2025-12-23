// data/products.ts
import TshirtImg from "@/app/assets/assets/Image/products/tshirt-multiple-colors.jpg";
import JeansShortsImg from "@/app/assets/assets/Image/products/jeans-shorts-blue.jpg";
import WinterCoatImg from "@/app/assets/assets/Image/products/brown-winter-coat.jpg";
import JeansBag1Img from "@/app/assets/assets/Image/products/jeans-bag-travel-1.jpg";
import LeatherWalletImg from "@/app/assets/assets/Image/products/leather-wallet.jpg";
import CanonCameraImg from "@/app/assets/assets/Image/products/canon-camera-black.jpg";
import GamingHeadsetImg from "@/app/assets/assets/Image/products/gaming-headset.jpg";
import SmartwatchImg from "@/app/assets/assets/Image/products/smartwatch-silver.jpg";
import BlueWalletImg from "@/app/assets/assets/Image/products/blue-wallet-leather.jpg";
import JeansBag2Img from "@/app/assets/assets/Image/products/jeans-bag-travel-2.jpg";

export interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  image: any; // Use 'any' or StaticImageData for Next.js Image component
  badge?: "New" | "Sale" | "Popular";
  rating: number;
  description?: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "T-shirts with multiple colors, for men",
    price: 10.30,
    category: "Clothing",
    image: TshirtImg,
    rating: 4.5,
    description: "Comfortable cotton t-shirts available in multiple colors"
  },
  {
    id: 2,
    name: "Jeans shorts for men blue color",
    price: 10.30,
    category: "Clothing",
    image: JeansShortsImg,
    badge: "New",
    rating: 4.2,
    description: "Classic blue denim shorts for casual wear"
  },
  {
    id: 3,
    name: "Brown winter coat medium size",
    price: 12.50,
    category: "Clothing",
    image: WinterCoatImg,
    rating: 4.7,
    description: "Warm winter coat in brown color, medium size"
  },
  {
    id: 4,
    name: "Jeans bag for travel for men",
    price: 34.00,
    category: "Bags",
    image: JeansBag1Img,
    badge: "Popular",
    rating: 4.8,
    description: "Durable denim travel bag for men"
  },
  {
    id: 5,
    name: "Leather wallet",
    price: 99.00,
    category: "Accessories",
    image: LeatherWalletImg,
    rating: 4.9,
    description: "Premium genuine leather wallet"
  },
  {
    id: 6,
    name: "Canon camera black, 100x zoom",
    price: 9.99,
    category: "Electronics",
    image: CanonCameraImg,
    badge: "Sale",
    rating: 4.3,
    description: "Black Canon camera with 100x zoom capability"
  },
  {
    id: 7,
    name: "Headset for gaming with mic",
    price: 8.99,
    category: "Electronics",
    image: GamingHeadsetImg,
    rating: 4.6,
    description: "Gaming headset with built-in microphone"
  },
  {
    id: 8,
    name: "Smartwatch silver color modern",
    price: 10.30,
    category: "Electronics",
    image: SmartwatchImg,
    badge: "New",
    rating: 4.4,
    description: "Modern silver smartwatch with multiple features"
  },
  {
    id: 9,
    name: "Blue wallet for men leather material",
    price: 10.30,
    category: "Accessories",
    image: BlueWalletImg,
    rating: 4.5,
    description: "Blue leather wallet for men"
  },
  {
    id: 10,
    name: "Jeans bag for travel for men",
    price: 80.95,
    category: "Bags",
    image: JeansBag2Img,
    rating: 4.7,
    description: "High-quality denim travel bag"
  },
];