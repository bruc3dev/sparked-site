/**
 * COURSE INFO AND OUTLINE
 *
 * Shown on the Classes page (and the quick facts on the home page).
 *
 * To add a lesson, copy one { title, description, challenge } block inside
 * a unit's `lessons` list and edit it. `challenge` is optional.
 */

import type { Bilingual } from "../config/site";

export type UnitId = "physics" | "chemistry" | "biology";

export type Lesson = {
  title: Bilingual;
  description: Bilingual;
  challenge?: Bilingual;
};

export type Unit = {
  id: UnitId;
  season: Bilingual;
  intro: Bilingual;
  lessons: Lesson[];
};

export const course = {
  title: { en: "Science Explorers", zh: "科学探索课" },
  year: { en: "2026-2027 school year", zh: "2026-2027学年" },
  summary: {
    en: "A year of physics, chemistry, and biology. Each class mixes a short lesson, an online simulation or a demonstration, and a team build challenge.",
    zh: "一整年的物理、化学和生物课程。每节课都包括简短讲解、在线模拟或课堂演示，以及团队搭建挑战。",
  },

  schedule: {
    en: "Sundays, 2:30 to 3:20 PM",
    zh: "每周日 下午2:30至3:20",
  },

  location: {
    name: { en: "Edison High School", zh: "Edison High School（爱迪生高中）" },
    address: "50 Boulevard of the Eagles, Edison, NJ 08817",
    mapUrl:
      "https://www.google.com/maps/search/?api=1&query=Edison+High+School+50+Boulevard+of+the+Eagles+Edison+NJ",
  },

  ages: { min: 8, max: 14 },

  units: [
    {
      id: "physics",
      season: { en: "Fall", zh: "秋季" },
      intro: {
        en: "How things move, and the forces that push and pull on them.",
        zh: "物体如何运动，以及推动和拉动它们的力。",
      },
      lessons: [
        {
          title: { en: "Motion and free body diagrams", zh: "运动和受力图" },
          description: {
            en: "Speed, distance, and how to draw every force acting on an object.",
            zh: "速度、距离，以及如何画出物体受到的每一个力。",
          },
          challenge: {
            en: "Park the Car: build a ramp so a toy car stops closest to a line.",
            zh: "停车挑战：搭一个斜坡，让玩具车停得离终点线最近。",
          },
        },
        {
          title: { en: "Forces and bridges", zh: "力和桥梁" },
          description: {
            en: "Tension, compression, and why triangles make strong shapes.",
            zh: "拉力、压力，以及为什么三角形特别结实。",
          },
          challenge: {
            en: "Bridge Builder: build a bridge from cards and tape that holds the most weight.",
            zh: "造桥挑战：用卡片和胶带搭一座桥，看谁的桥能承受最多重量。",
          },
        },
        {
          title: { en: "Flight and air resistance", zh: "飞行和空气阻力" },
          description: {
            en: "Lift, drag, and gravity on things that fly.",
            zh: "飞行的物体受到的升力、阻力和重力。",
          },
          challenge: {
            en: "Paper Airplane Contest: fold a plane that flies far, then one that hits a target.",
            zh: "纸飞机比赛：先比谁飞得远，再比谁飞得准。",
          },
        },
        {
          title: { en: "Energy and launches", zh: "能量和发射" },
          description: {
            en: "Stored energy, moving energy, and how one turns into the other.",
            zh: "储存的能量、运动的能量，以及两者如何相互转化。",
          },
          challenge: {
            en: "Catapult Launch: build a catapult and launch a pom-pom at a target.",
            zh: "投石机挑战：做一个投石机，把小绒球投向目标。",
          },
        },
      ],
    },
    {
      id: "chemistry",
      season: { en: "Winter", zh: "冬季" },
      intro: {
        en: "What everything is made of, explored with online simulations.",
        zh: "万物是由什么组成的？我们通过在线模拟来探索。",
      },
      lessons: [
        {
          title: { en: "Atoms and molecules", zh: "原子和分子" },
          description: {
            en: "The tiny building blocks of everything around us.",
            zh: "构成我们身边一切事物的微小单位。",
          },
          challenge: {
            en: "Molecule Models: build molecules in a simulation, then make your own models with clay and sticks.",
            zh: "分子模型：先在模拟中搭建分子，再用彩泥和小棒做出自己的模型。",
          },
        },
        {
          title: { en: "States of matter", zh: "物质的状态" },
          description: {
            en: "Why solids, liquids, and gases behave so differently.",
            zh: "固体、液体和气体为什么如此不同。",
          },
          challenge: {
            en: "Particle Dance: act out a solid, a liquid, and a gas as a team, then compare with a simulation.",
            zh: "粒子舞：全组一起扮演固体、液体和气体中的粒子，再和模拟对照。",
          },
        },
        {
          title: { en: "Density and floating", zh: "密度和浮沉" },
          description: {
            en: "Why some things float and others sink.",
            zh: "为什么有的东西会浮起来，有的会沉下去。",
          },
          challenge: {
            en: "Foil Boat: build a foil boat that holds the most pennies.",
            zh: "锡纸船挑战：做一只锡纸小船，看谁的船能装最多硬币。",
          },
        },
        {
          title: { en: "How reactions work", zh: "化学反应" },
          description: {
            en: "How atoms rearrange to make new substances, shown in an online simulation.",
            zh: "原子如何重新组合成新的物质，通过在线模拟来展示。",
          },
          challenge: {
            en: "Balance It: race in teams to balance reactions in a simulation game.",
            zh: "配平比赛：在模拟游戏中分组比赛，看谁先把反应配平。",
          },
        },
      ],
    },
    {
      id: "biology",
      season: { en: "Spring", zh: "春季" },
      intro: {
        en: "Living things, from tiny cells to whole ecosystems.",
        zh: "从微小的细胞到整个生态系统，认识生命世界。",
      },
      lessons: [
        {
          title: { en: "Cells", zh: "细胞" },
          description: {
            en: "The small units that make up every living thing.",
            zh: "组成所有生物的微小单位。",
          },
          challenge: {
            en: "Cell City: build a model cell where each part has a job, like a city.",
            zh: "细胞城市：把细胞做成一座城市模型，每个部分都有自己的工作。",
          },
        },
        {
          title: { en: "The human body", zh: "人体" },
          description: {
            en: "How the heart, lungs, and muscles work together.",
            zh: "心脏、肺和肌肉如何一起工作。",
          },
          challenge: {
            en: "Lung Model: build a model lung that breathes, using a cup and a balloon.",
            zh: "肺部模型：用杯子和气球做一个会呼吸的肺部模型。",
          },
        },
        {
          title: { en: "DNA and traits", zh: "DNA和遗传" },
          description: {
            en: "Why kids often look a bit like their parents.",
            zh: "为什么孩子常常长得有点像父母。",
          },
          challenge: {
            en: "DNA Model: build the twisted ladder shape of DNA from paper strips.",
            zh: "DNA模型：用纸条搭出DNA像扭转梯子一样的双螺旋结构。",
          },
        },
        {
          title: { en: "Ecosystems and food webs", zh: "生态系统和食物网" },
          description: {
            en: "How plants and animals depend on each other.",
            zh: "动物和植物如何相互依存。",
          },
          challenge: {
            en: "Food Web: connect a giant food web with yarn and see what happens when one part goes missing.",
            zh: "食物网挑战：用毛线连成一张大食物网，看看少了一个环节会发生什么。",
          },
        },
      ],
    },
  ] satisfies Unit[],
};
