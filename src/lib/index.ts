export type Job = {
title: string,
reference?: {name: string, phone?: string},
date: string,
paragraph: string[]
}

export type Cv = {
    bio: string,
    jobs: Job[],
    projects: Projects
}

export type Projects = {
    title: string,
    stack: string[],
    link: string,
    github: string,
    description: string
}[]