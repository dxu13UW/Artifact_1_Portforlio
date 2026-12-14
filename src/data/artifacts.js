import capstockBefore from "../assets/capstock-before.jpg";
import capstockAfter from "../assets/capstock-after.jpg";
import quicksilverWeek2 from "../assets/quicksilver-week2.png";
import quicksilverWeek3 from "../assets/quicksilver-week3.png";
import quicksilverWeek4 from "../assets/quicksilver-week4.png";

const artifacts = [
  {
    title: "Artifact 1 — Portfolio SPA",
    description: "This React single-page application that showcases my work and plans.",
    status: "Live",
    reflection: "Built with React and CSS. Learned how to plan and log work.",
    link: "#",
    links: [],
  },
  {
    title: "Artifact 2 — Canvas Crawler",
    description: "Elixir OTP service that checks my Canvas courses every 15 minutes and emails me when an assignment is due within 24 hours and not yet submitted.",
    status: "Live (runs locally on my PC)",
    reflection: "It started as a Python script feeding JSON to an Elixir server, and I moved it all into Elixir. UW blocks student API tokens, so I read due dates from the calendar feed and get submission status with a browser session cookie that the crawler keeps refreshed. I learned to check what the agent built by reading the logs and running the tests, and to keep the project's context in a CLAUDE.md and a log.",
    link: "https://github.com/dxu13UW/canvas_crawler",
    links: [],
  },
  {
    title: "Artifact 3 — HomeBrief",
    description: "Uses Claude to read my Google Calendar and give me a spoken morning briefing on my Google Home speaker.",
    status: "Live (runs locally on my PC)",
    reflection: "The hardest part was the network, not the model: the speaker couldn't fetch audio from WSL until I switched WSL to mirrored networking and opened a Hyper-V firewall port. I kept the model's part small. Claude returns text and code checks it before anything is spoken, and calendar rules like class-day start times are enforced in code instead of trusted to the prompt, so the logs always show whether a bad sentence came from the model or my code. I planned the whole project in Claude Desktop before writing any code, and that CLAUDE.md kept every session on track.",
    link: "https://github.com/dxu13UW/HomeBrief",
    links: [],
  },
  {
    title: "Artifact 4 — Capstock",
    subtitle: "Day-Trading Simulator",
    // Before: the React SPA on Oct 3 (commit 30545bc), the last version before Artifact 4.
    // After: the LiveView app on Nov 8 (release v31), mock prices, one bracket order selected.
    shots: [
      { label: "Before", src: capstockBefore, alt: "Capstock before Artifact 4: a table of 5 tickers and a line chart" },
      { label: "After", src: capstockAfter, alt: "Capstock after Artifact 4: portfolio sidebar, candlestick chart with take-profit and stop-loss lines, trade panel, watchlist, positions and open orders" }
    ],
    description: "Paper day-trading simulator built for a day trader, on live prices for 50 tickers. A Phoenix LiveView app with limit entries, stop-losses, take-profits and shorts, a candlestick chart, private portfolios kept in a signed save file (no accounts), and keyboard-first controls, measured against the existing React SPA on the same backend.",
    status: "Live (deployed on Fly.io)",
    reflection: "Interviewing the trader reshaped the plan on day one: he trades with limit entries and hard stops, so I kept the shared buy/sell panel small enough to build in both LiveView and React, and gave his order types to LiveView. The measurements surprised me: LiveView was about as cheap as React on the network (151 vs 123 bytes per price tick) but held 4–5 times the server memory per open tab. That became real at deploy, when loading chart history at boot ran the 256 MB server out of memory, and it's why I later added connection limits. Tests taught me their limits too: three of my bugs passed green tests, and the out-of-memory crash had no test at all. For the last two days the agent wrote the code while I documented why each piece exists, which made reviewing its work my main job.",
    // Rows of links: the two apps, then their two repos.
    links: [
      [
        { label: "LiveView", url: "https://capstock-backend.fly.dev/prices?source=mock" },
        { label: "React", url: "https://tinle-ri.github.io/CapStock_FrontEnd/" }
      ],
      [
        { label: "LiveView repo", url: "https://github.com/dxu13UW/stock_fetcher-CapStock_BACKEND" },
        { label: "React frontend repo", url: "https://github.com/tinle-ri/CapStock_FrontEnd" }
      ]
    ],
  },
  {
    title: "Artifact 5 — Quicksilver",
    subtitle: "Path of Exile Companion (Moonshot)",
    // Week 2 (Nov 22): the command center with live poe.ninja rates (Quicksilver docs/images/command-center.png).
    // Week 3 (Nov 29): the Price checks tab after an in-game session (Quicksilver docs/images/price-checks.png).
    // Week 4 (Dec 5): the Map profit tab with the SES-3 example session (frontend test snapshot, status bar cropped).
    shots: [
      { label: "Week 2", src: quicksilverWeek2, alt: "Quicksilver command center: connection status, league selector, currency rates table and data-source health" },
      { label: "Week 3", src: quicksilverWeek3, alt: "Quicksilver Price checks tab: seven in-game checks with item, estimate, source and result, including trade-site floor prices and strong bases" },
      { label: "Week 4", src: quicksilverWeek4, alt: "Quicksilver Map profit tab: chaos and divines recorded at start, after buying maps and at the end, with spent, net profit, per map and per hour figures and a saved session" }
    ],
    description: "A Path of Exile companion app for Windows. An Elixir/OTP backend handles prices, the trade API and Path of Building files. A C++/Qt 6 command center window has a currency dashboard, price-check history, a map profit tracker and a build page, and a transparent in-game overlay gives one-key price checks. It comes as a Windows installer and updates itself from GitHub Releases. Built solo, with five Claude Code subagents as the team.",
    status: "Released (v0.5.0, Dec 13)",
    reflection: "Week 5: Quicksilver is released. v0.4.0 was the first public release on GitHub, and I installed it myself and ran real price checks with it. Before that, a security review of the local socket, input handling, files, downloads and installer found that the backend would run without its access token if none was given; now it refuses to start, and downloads are capped so a bad response can't fill memory. Using the app gave me the rest of the week's work: a Path of Building page that loads a saved build and shows its passive tree in levelling stages and its gear, priced with one click, plus a navigation sidebar and a magnifier for currency icons. v0.5.0 updates itself: it checks GitHub every hour, downloads the new installer, checks its SHA-256, and asks before installing. Windows stayed the hardest part to the end. My Erlang version rejects the certificate of GitHub's download server, so the backend downloads through Windows' own curl instead of turning off TLS checks, and the installer needs admin rights, so the app has to start it through ShellExecute to get the UAC prompt. The biggest lesson was that writing the protocol first is what made a team of agents work: for the updater, three agents built the GitHub check, the backend handler and the update banner at the same time, and the pieces matched. I also learned to check every agent's claim myself before acting on it. 565 backend tests and 27 frontend test suites pass. Left for 1.0: a drawn passive tree, a settings page and a clean-machine install test.",
    link: "https://github.com/dxu13UW/Quicksilver",
    links: [{ label: "v0.5.0 release", url: "https://github.com/dxu13UW/Quicksilver/releases/tag/v0.5.0" }],
  },
];

export default artifacts;
