import type { TerminalData } from "~/types";

const terminal: TerminalData[] = [
  {
    id: "about",
    title: "about",
    type: "folder",
    children: [
      {
        id: "about-bio",
        title: "bio.txt",
        type: "file",
        content: (
          <div className="py-1">
            <div>
              Hi, this is Muhammad Fatih. Informatics engineering student building AI
              engineers' tools: Discord bots, tarot readers and Clash of Clans dashboards.
            </div>
          </div>
        )
      },
      {
        id: "about-interests",
        title: "interests.txt",
        type: "file",
        content: "Discord Bots / AI Engineering / LLM Orchestration / RAG Pipelines"
      },
      {
        id: "about-who-cares",
        title: "who-cares.txt",
        type: "file",
        content:
          "I'm building 99N, 99N Bot Discord and TarotBot. Open to collaboration on open-source LLM tools and Discord bots."
      },
      {
        id: "about-contact",
        title: "contact.txt",
        type: "file",
        content: (
          <ul className="list-disc ml-6">
            <li>
              Email:{" "}
              <a
                className="text-blue-300"
                href="mailto:m.fatihyumna25@gmail.com"
                target="_blank"
                rel="noreferrer"
              >
                m.fatihyumna25@gmail.com
              </a>
            </li>
            <li>
              Github:{" "}
              <a
                className="text-blue-300"
                href="https://github.com/fthyll"
                target="_blank"
                rel="noreferrer"
              >
                @fthyll
              </a>
            </li>
            <li>
              Org:{" "}
              <a
                className="text-blue-300"
                href="https://github.com/Vey-Project"
                target="_blank"
                rel="noreferrer"
              >
                Vey-Project
              </a>
            </li>
            <li>
              Linkedin:{" "}
              <a
                className="text-blue-300"
                href="https://www.linkedin.com/in/muhammad-fatih-yumna-lajuwirdi-lirrahman-25april2003"
                target="_blank"
                rel="noreferrer"
              >
                muhammad-fatih
              </a>
            </li>
            <li>
              TarotBot:{" "}
              <a
                className="text-blue-300"
                href="https://tarot-bot-project.web.app"
                target="_blank"
                rel="noreferrer"
              >
                tarot-bot-project.web.app
              </a>
            </li>
            <li>
              99N dashboard:{" "}
              <a
                className="text-blue-300"
                href="https://fthyll.github.io/99N/"
                target="_blank"
                rel="noreferrer"
              >
                fthyll.github.io/99N
              </a>
            </li>
          </ul>
        )
      }
    ]
  },
  {
    id: "about-dream",
    title: "my-dream.cpp",
    type: "file",
    content: (
      <div className="py-1">
        <div>
          <span className="text-yellow-400">while</span>(
          <span className="text-blue-400">sleeping</span>) <span>{"{"}</span>
        </div>
        <div>
          <span className="text-blue-400 ml-9">money</span>
          <span className="text-yellow-400">++</span>;
        </div>
        <div>
          <span>{"}"}</span>
        </div>
      </div>
    )
  }
];

export default terminal;
