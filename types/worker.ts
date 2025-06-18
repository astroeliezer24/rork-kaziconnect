export interface Worker {
  id: string;
  name: string;
  profession: string;
  bio: string;
  location: string;
  avatarUrl: string;
  rating: number;
  reviewCount: number;
  jobsCompleted: number;
  yearsExperience: number;
  responseRate: number;
  services: string[];
  verified: boolean;
  createdAt: string;
}