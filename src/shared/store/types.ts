export interface Category {
  id: string;
  title: string;
  count: number;
  categoryImgUrl: string;
}

export interface Course {
  id: string;
  title: string;
  discription: string;
  price: number;
  courseImgUrl: string;
}

export interface User {
  id: string;
  name: string;
  profession: string;
  userImgUrl: string;
}

