import { fetchFile } from "./shared";

export type RightNow = {
  title: string;
  date: string;
  motto: string[];
  description: string;
};

export const getRightNow = async () => {
  const raw = await fetchFile("right-now.json");
  return JSON.parse(raw) as RightNow;
};
