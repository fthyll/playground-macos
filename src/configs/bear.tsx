import type { BearData } from "~/types";

const bear: BearData[] = [
  {
    id: "profile",
    title: "Profile",
    icon: "i-ri:github-line",
    md: [
      {
        id: "readme",
        title: "README",
        file: "https://raw.githubusercontent.com/fthyll/fthyll/main/README.md",
        icon: "i-ri:github-line",
        excerpt: "My GitHub profile README — who I am and what I build...",
        link: "https://github.com/fthyll"
      }
    ]
  },
  {
    id: "project",
    title: "Projects",
    icon: "i-octicon:repo",
    md: [
      {
        id: "tarot-bot-discord",
        title: "TarotBot",
        file: "https://raw.githubusercontent.com/Vey-Project/tarot-bot-discord/main/README.md",
        icon: "i-mdi:sword-cross",
        excerpt: "AI tarot Discord bot — 78 cards, 11 spreads, 5 languages...",
        link: "https://tarot-bot-project.web.app"
      },
      {
        id: "99n",
        title: "99N — CoC Dashboard",
        file: "https://raw.githubusercontent.com/fthyll/99N/main/README.md",
        icon: "i-bx:shield",
        excerpt: "Clash of Clans clan dashboard: wars, CWL, raids, member stats...",
        link: "https://fthyll.github.io/99N/"
      },
      {
        id: "tiketing",
        title: "Tiketing",
        file: "https://raw.githubusercontent.com/Vey-Project/tiketing/main/README.md",
        icon: "i-bi:ticket-perforated",
        excerpt: "Discord ticket bot with SQLite lifecycle and payment verification...",
        link: "https://github.com/Vey-Project/tiketing"
      },
      {
        id: "getoo-earthquake",
        title: "Getoo Earthquake",
        file: "https://raw.githubusercontent.com/Vey-Project/getoo-earthquake/main/README.md",
        icon: "i-ri:earthquake-line",
        excerpt: "Real-time USGS & BMKG earthquake notifications for Discord...",
        link: "https://github.com/Vey-Project/getoo-earthquake"
      },
      {
        id: "99n-bot-discord",
        title: "99N Bot Discord",
        file: "https://raw.githubusercontent.com/fthyll/99N-Bot-Discord/main/README.md",
        icon: "i-lucide:bot",
        excerpt: "Snapshot-driven stats and notification bot for the 99N clan...",
        link: "https://github.com/fthyll/99N-Bot-Discord"
      },
      {
        id: "roblox-server-tracker",
        title: "Roblox Server Tracker",
        file: "https://raw.githubusercontent.com/fthyll/Roblox-Server-Tracker/main/README.md",
        icon: "i-bi:robot",
        excerpt: "Discord bot + Flask API listing Roblox servers of a place...",
        link: "https://github.com/fthyll/Roblox-Server-Tracker"
      }
    ]
  }
];

export default bear;
