import type { Cv, Job, Projects } from "$lib";
import { references } from "./references"

const bio = "Computer science graduate from Melbourne specialising in front-end development, with experience delivering web projects across freelance and collaborative team environments."

const projects: Projects = [
    {
        title: "Radiofodder",
        stack: [
            "Vue",
            "Radio Cult",
        ],
        link: "https://radiofodder.live",
        github: "https://github.com/avavuvu/radiofodder-live",
        description: "The University of Melbourne's radio station's offical website"
    },
    {
        title: "Suburble",
        stack: [
            "GeoJson",
            "Astro",
            "Svelte",
        ],
        link: "https://suburble.melbourne",
        github: "https://github.com/avavuvu/suburble",
        description: "Daily Wordle-inspired guessing game of Melbourne's suburbs"
    },
    {
        title: "Showroom",
        stack: [
            "Vue",
            "AdonisJS",
            "Amazon SES",
        ],
        link: "https://showroom.you",
        github: "https://github.com/avavuvu/showroom",
        description: "Full stack micro-newsletter and blogging service"
    },
    
]

// minor psycho way of doing this but it works
const jobsWithoutReferences: (
    Omit<Job,"reference"> & { refKey?: string }
)[] = [
    {
        title: "Front End Developer and Puzzle Designer — Saturday Quiz Time",
        date: "2025",
        paragraph: [
            "Front end web developer in Vue and Astro.", 
            "Design consultation in an independent role in a small team.", 
            "Additional contributions to the crossword", 
        ],
        refKey: "william",
    },
        {
        title: "Freelance Web Developer",
        date: "2024–2026",
        paragraph: [
            "Built various static web projects for clients",
            "Clients in tech, education, and fitness industry"
        ]
    },
    {
        title: "Retail – Woodfrog Bakery",
        refKey: "jody",
        date: "2024-2025",
        paragraph:[ 
            "Delivered customer service in a high-volume retail environment",
            "Demonstrated interpersonal skills while handling customer needs"
        ]
    },
]

const jobs = jobsWithoutReferences.map(job => ({
    ...job,
    reference: job.refKey && typeof job.refKey === "string" &&  references[job.refKey]
}))

export default {
    bio,
    jobs,
    projects
} as Cv