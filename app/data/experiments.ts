export type Experiment = {
  title: string;
  status: "Live" | "Personal" | "Experimental";
  idea: string;
  description: string;
  href: string;
};

export const experiments: Experiment[] = [
  {
    title: "Moonvas",
    status: "Live",
    idea: "Cloudflare Durable Objects for persistent, multiplayer state",
    description:
      "A collaborative moodboard used to explore persistent project state and real-time multiplayer sync on Durable Objects.",
    href: "https://moonvas.com/",
  },
  {
    title: "FeatGuessr",
    status: "Live",
    idea: "PostGIS-backed question generation from an unusual data model",
    description:
      "A live trivia game that uses PostGIS and a graph of artist collaborations to generate and connect questions.",
    href: "https://app.featguessr.com/",
  },
  {
    title: "Social Account Manager",
    status: "Personal",
    idea: "Isolated browser sessions as a desktop app, without the context-switch tax",
    description:
      "A personal desktop app where each browser tab or session runs in its own isolated environment. I'm currently its only user.",
    href: "https://sam.xiaojiba.dev/",
  },
  {
    title: "Letter4Later",
    status: "Experimental",
    idea: "A physical, delayed-delivery letter to your future self",
    description:
      "Send yourself a real, physical letter that arrives later. Shelved for now — I'd like to pick it back up when I have time.",
    href: "https://letter4later.com/en",
  },
];
