export interface Service {
  id: string;
  workerId: string;
  title: string;
  description: string;
  category: string;
  price: number;
  priceUnit: string;
  rating: number;
  reviewCount: number;
  location: string;
  availableTime: string;
  imageUrl: string;
  images: string[];
  createdAt: string;
}