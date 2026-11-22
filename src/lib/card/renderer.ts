import { themes, type Theme } from "./themes";
import { statRow } from "./builder";
import { escapeXml } from "./sanitize"

export function svgWrapper(
  width: number,
  height: number,
  theme: Theme,
  body: string,
) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <rect width="100%" height="100%" rx="6" fill="${theme.background}" />
    ${body}
    </svg>`;
}


export interface StatsData {
  name: string;
  stars: number;
  commits: number;
  prs: number;
}
export type CardStyle = "classic" | "ascii"
export function renderStatsCard(data: StatsData, theme: Theme, enabled: Record<string, boolean>, style: CardStyle): string {


  let body = [
    `<text x="25" y="35" fill="${theme.title}" font-size="18" font-weight="bold">${escapeXml(data.name)} GitHub stats</text>`,
    enabled.stars ? statRow("Total stars", data.stars, 70, theme) : "",
    enabled.commits ? statRow("Commits", data.commits, 95, theme) : "",
    enabled.pull_requests ? statRow("Pull requests", data.prs, 120, theme) : ""
  ]
  switch (style) {
    case "classic":
      break;
    case "ascii":
      body = [
        `<text x="15" y="25" fill="${theme.title}" font-size="12" font-family="monospace">+--------------------------------+</text>`,
        `<text x="15" y="43" fill="${theme.title}" font-size="12" font-family="monospace">|         PROFILE STATS!         |</text>`,
        `<text x="15" y="61" fill="${theme.title}" font-size="12" font-family="monospace">+--------------------------------+</text>`,

        `<text x="15" y="82" fill="${theme.text}" font-size="11" font-family="monospace">| User: ${escapeXml(data.name)}</text>`,

        enabled.stars
          ? `<text x="15" y="101" fill="${theme.text}" font-size="11" font-family="monospace">| Stars: ${data.stars}</text>`
          : "",

        enabled.commits
          ? `<text x="15" y="120" fill="${theme.text}" font-size="11" font-family="monospace">| Commits: ${data.commits}</text>`
          : "",

        enabled.pull_requests
          ? `<text x="15" y="139" fill="${theme.text}" font-size="11" font-family="monospace">| Pull requests: ${data.prs}</text>`
          : "",

        `<text x="15" y="158" fill="${theme.title}" font-size="12" font-family="monospace">+--------------------------------+</text>`
      ];
      break;
    default:
      break;
  }

  return svgWrapper(300, style === "ascii" ? 175 : 150, theme, body.join("\n"));
}



export function renderErrorCard(message: string): string {
  const body = `<text x="15" y="35" fill="#f85149" font-size="14">${escapeXml(message)}</text>`;
  return svgWrapper(300, 60, themes.dark, body)
}