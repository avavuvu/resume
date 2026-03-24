import type { Job } from "$lib";

const bio = "My name is Ava Dinh-Vu, I am a web developer and graphic designer from Melbourne. I'm committed to making designs that are fun, suprising, and inovative."

const jobs: Job[] = [
    {
        title: "Graphic Design - Farrago Magazine",
        reference: {
            name: "Kien-Ling Liem, Office Bearer",
        },
        date: "2024-2025",
        paragraph: [
            "Designed two covers for the University of Melbourne student magazine, which is Australia's oldest student publication",
            "Led creative direction for Radio Fodder's revitalisation, developing cohesive visual assets and identity"
        ]
    },
    {
        title: "Front End Developer — Saturday Quiz Time",
        date: "2025",
        paragraph: [
            "Front end web developer in Vue and Astro.", 
            "Design consultation in an independent role in a small team.", 
            "Additional contributions to the crossword", 
        ],
        reference: {
            name: "William Rainbird, CEO",
        },
    },
    {
        title: "Retail - Woodfrog Bakery",
        reference: {
            name: "Jody Smits, Store Manager",
        },
        date: "2024-2025",
        paragraph:[ 
            "Fostered strong community relationships in fast-paced artisanal bakery environment",
            "Demonstrated interpersonal skills while handling customer needs"
        ]
    },
]

export default {
    bio,
    jobs
}
