import { seedDatabase } from "@/shared/api/database";
import { categoryImgUrl } from "@/assets";

const mockCategory = [
  { title: "Astrology", count: 11, categoryImgUrl },
  { title: "Development", count: 12, categoryImgUrl },
  { title: "Marketing", count: 13, categoryImgUrl },
  { title: "Physics", count: 14, categoryImgUrl },
  { title: "Chemistry", count: 15, categoryImgUrl },
];

export const dateCategories = async () => {
  await seedDatabase("categories", mockCategory, "Categories");
};
