import { avatarUser } from "@/assets";
import { seedDatabase } from "@/shared/api/database";

export const mockUserInstructors = [
  {
    id: "1",
    name: "Ronald Richards",
    userImgUrl: avatarUser,
    profession: "UI/UX Designer",
  },
  {
    id: "2",
    name: "Ronald Richards",
    userImgUrl: avatarUser,
    profession: "UI/UX Designer",
  },
  {
    id: "3",
    name: "Ronald Richards",
    userImgUrl: avatarUser,
    profession: "UI/UX Designer",
  },
  {
    id: "4",
    name: "Ronald Richards",
    userImgUrl: avatarUser,
    profession: "UI/UX Designer",
  },
  {
    id: "5",
    name: "Ronald Richards",
    userImgUrl: avatarUser,
    profession: "UI/UX Designer",
  },
  {
    id: "6",
    name: "Ronald Richards",
    userImgUrl: avatarUser,
    profession: "UI/UX Designer",
  },
];

export const dateUsers = async () => {
  await seedDatabase("users", mockUserInstructors, "Users");
};
