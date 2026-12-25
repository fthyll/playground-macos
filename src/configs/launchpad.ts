import type { LaunchpadData } from "~/types";

const asset = "https://raw.githubusercontent.com/fthyll/fthyll/main/asset/img";

const launchpadApps: LaunchpadData[] = [
  {
    id: "99n",
    title: "99N",
    img: `${asset}/99n.png`,
    link: "https://fthyll.github.io/99N/"
  },
  {
    id: "tarotbot",
    title: "TarotBot",
    img: `${asset}/Tarotbot.png`,
    link: "https://tarot-bot-project.web.app"
  },
  {
    id: "getoo",
    title: "Getoo",
    img: `${asset}/getoo.jpg`,
    link: "https://github.com/Vey-Project/getoo-earthquake"
  },
  {
    id: "tiketing",
    title: "Tiketing",
    img: "img/icons/github.png",
    link: "https://github.com/Vey-Project/tiketing"
  },
  {
    id: "99n-bot",
    title: "99N Bot",
    img: "img/icons/github.png",
    link: "https://github.com/fthyll/99N-Bot-Discord"
  },
  {
    id: "github",
    title: "GitHub",
    img: "https://github.com/fthyll.png?size=240",
    link: "https://github.com/fthyll"
  },
  {
    id: "vey-project",
    title: "Vey-Project",
    img: "https://github.com/Vey-Project.png?size=240",
    link: "https://github.com/Vey-Project"
  },
  {
    id: "portfolio",
    title: "Portfolio",
    img: "logo/logo192.png",
    link: "https://playground-macos-eosin.vercel.app"
  }
];

export default launchpadApps;
