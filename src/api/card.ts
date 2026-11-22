import { Theme, themes } from "../lib/card/themes"

import { renderErrorCard, renderStatsCard } from "../lib/card/renderer";
import { fetchUserStats } from "../github/fetch-user";
import { toStatsData } from "../lib/stats/convert"
import rateLimit from "../lib/app/ratelimiter"
import { MAX_REQUEST } from "../lib/app/ratelimiter";
import type { CardStyle } from "../lib/card/renderer"


const USERNAME_REGEX = /^[a-zA-Z0-9-]{1,39}$/; //idk where did i find this.

export default async function handleCardDelivery(req: any, res: any, next: any) {

    const ip = req.ip;

    if (!ip) {
        return res.status(400).send("Unable to identify client");
    }

    const rateLimitResponse = rateLimit(ip)

    res.setHeader("X-RateLimit-Limit", MAX_REQUEST)
    res.setHeader("X-RateLimit-Remaining", rateLimitResponse.remaining)
    res.setHeader("X-RateLimit-Reset", Math.ceil(rateLimitResponse.resetAt / 1000))

    if (!rateLimitResponse.allowed) {
        return res.status(429).json({
            error: "To many requests",
            retryAfter: Math.ceil((rateLimitResponse.resetAt - Date.now() / 1000))
        })
    }
    const url = new URL(req.url ?? "/", "http://localhost")

    const username = url.searchParams.get("username") ?? "";
    const theme = url.searchParams.get("theme") ?? "dark";
    const style = url.searchParams.get("card_style") ?? "classic"


    const commits = (url.searchParams.get("commits") || "true") === "true"
    const stars = (url.searchParams.get("stars") || "true") === "true"
    const pull_requests = (url.searchParams.get("pull_requests") || "true") === "true"
    const displayname = (url.searchParams.get("displayname") || "true") === "true"

    const compact = {
        commits,
        stars,
        pull_requests,
        displayname
    }


    let svg: string;
    if (!USERNAME_REGEX.test(username)) {
        svg = renderErrorCard("Invalid username!")
    }else if (!(theme in themes)){
        svg = renderErrorCard("Invalid theme!")
    } else {
        try {
            const user = await fetchUserStats(username);
            svg = renderStatsCard(toStatsData(user), themes[theme], compact, style as CardStyle)
        } catch(err) {
            console.log("Error: "+ err)
            svg = renderErrorCard("Couldnt not render this user.")
        }
    }

   
    res.writeHead(200, {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=1800"
    })

    res.end(svg)
}