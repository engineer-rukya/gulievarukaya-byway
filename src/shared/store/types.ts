import type { mockBecomeInstructor } from "@/shared";

export type MockContextType = {
  instructors: typeof mockBecomeInstructor;
};

export interface Category {
  id: string;
  title: string;
  count: number;
  categoryImgUrl: string;
}

export interface Course {
  id: string;
  title: string;
  discription?: string;
  price: number;
  courseImgUrl?: string;
}

export interface User {
  uid: string;
  name: string;
  profession: string;
  userImgUrl: string;
  description?: string;
  language?: string;
  links?: string;
}

export interface TestUser {
  id: string;
  name: string;
  email: string;
}

export interface TestCourse {
  id: string;
  title: string;
  description: string;
  price: number;
}

