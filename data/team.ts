/**
 * TEAM BIOS
 *
 * Shown on the About page.
 *
 * Photos: put a tall photo (4 wide by 5 high, about 900 pixels wide) in
 * /public/team/ and write its path, for example "/team/bruce.jpg". While photo
 * is null, the page shows a plain frame that says "Photo coming soon".
 *
 * The bios below are starter drafts. Rewrite them in your own words.
 */

import type { Bilingual } from "../config/site";

export type Person = {
  name: string;
  role: Bilingual;
  school: Bilingual;
  bio: Bilingual;
  photo: string | null;
};

export const founders: Person[] = [
  {
    name: "Bruce He",
    role: { en: "Co-founder", zh: "联合创办人" },
    school: {
      en: "Junior, John P. Stevens High School",
      zh: "John P. Stevens 高中 11年级",
    },
    bio: {
      en: "Bruce plans lessons and designs many of our team build challenges. For Bruce, the best part of class is the moment a team's design finally works.",
      zh: "Bruce 负责备课，并设计了很多团队搭建挑战。对 Bruce 来说，课上最开心的时刻，是看到一个小组的设计终于成功。",
    },
    photo: null,
  },
  {
    name: "Pranav Kumar",
    role: { en: "Co-founder", zh: "联合创办人" },
    school: {
      en: "Junior, John P. Stevens High School",
      zh: "John P. Stevens 高中 11年级",
    },
    bio: {
      en: "Pranav plans lessons and leads many of our simulations and demonstrations. Pranav's favorite moment is when a student asks a question that makes the whole room stop and think.",
      zh: "Pranav 负责备课，并带领了很多在线模拟和课堂演示。Pranav 最喜欢的时刻，是有学生提出一个让全班都停下来思考的问题。",
    },
    photo: null,
  },
];
