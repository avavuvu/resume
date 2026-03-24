
<script lang="ts">
    import cv from "$lib/experiences/softwareGrad"
    import { PUBLIC_PHONE } from '$env/static/public';

    const { bio, jobs, projects } = cv
</script>


<div class="container h-[100vh] mx-auto p-10 font-sans">
    <div class="resume h-full text-[.6rem]">
        <div class="photo absolute  mt-24 mx-10 -z-20 flex items-end ">
            <!-- svelte-ignore a11y_missing_attribute -->
            <img class="h-40 grayscale" src="/me.png">
            <div class="mx-2 max-w-[40ch] tracking-tighter leading-3">
                <p>{bio}</p>

            </div>
        </div>
        <div class="title absolute flex flex-col text-right  translate-x-[15%]">
            <h1>Ava</h1>
            <h1>Dinh-Vu</h1>
        </div>
        <div class="text-left text-xs w-[100%] p-4">
            <p>{PUBLIC_PHONE}</p>
            <p>avadinhvu@gmail.com</p>
            <a href="https://avavu.au/">portfolio</a>
            <a href="https://github.com/avavuvu/">github</a>
            <br/>
            <br/>
        </div>

        <div class="body grid grid-cols-[55%_auto] my-4 pt-[9rem] ">
            <div class="projects px-4 border-r-black border-r">
                <h2>Work Experience</h2>
                {#each jobs as {title, reference, date, paragraph}}
                    <div class="experience pb-[1rem]">
                        <h3>{title}</h3>
                        {#if reference}
                        <p class="flex justify-between">
                            <span>
                                {reference.name}

                            </span>
                            {#if reference.phone}
                                <span class="font-bold">{reference.phone}</span>
                            {/if}
                        </p>
                        {/if}
                        <p>{date}</p>
                        <ul class="pl-4">
                            {#each paragraph as p}
                                <li class="leading-3 list-disc">{p}</li>
                            {/each}
                        </ul>
                    </div>
                {/each}
                
            </div>
            <div class="extra px-4 my-auto">
                <div class="">
                    <h2>Projects</h2>
                    {#each projects as { title, description, github, link, stack}}
                    <div class="mb-2">
                        <span class="flex justify-between">
                            <a href={link}>
                                <h3 class="leading-4">{title}</h3>
                            </a>
                            <a href={github}>
                                <h3 class="leading-4">Source</h3>
                            </a>
                        </span>

                        <p class="italic leading-3 font-bold">{description}</p>
                        <p class="leading-3 flex gap-2">
                            {#each stack as software}
                                <span>{software}</span>
                            {/each}
                        </p>
                    </div>
                    
                    {/each}
                </div>

                <div class="mb-[1rem]">
                    <h2>Education</h2>
                    <h3 class="leading-4">Graduate Diploma, Computer Science</h3>
                    <p >University of Melbourne</p>
                    <p>2025—</p>
                    <h3 class="leading-4">Bachelor of Design, Digital Media</h3>
                    <p >RMIT University</p>
                    <p>2021—2024, Graduated with Distinction</p>
                </div>

                

            </div>
        </div>

        <div class="mb-[1rem] text-right">
                    <a href="">view the source code of this resume</a>
                </div>
        
    </div>



</div>

<style>
    .title {
        color: rgb(0, 47, 255);
        padding-top: 1rem;
        font-size: 8rem;
        line-height: 6rem;
        pointer-events: none;
        font-weight: lighter;
    }

    a {
        text-decoration: underline;
        cursor: pointer;
        color: rgb(74, 54, 221);
    }

    h2 {
        font-size: large;
        
    }

    h3, h2 {
        font-weight: bold;
    }

    .extra  p {
        padding-left: 1rem;
    }

    .resume {
        aspect-ratio: 1 / 1.414;
        /* border: 1px solid black; */
        margin: auto;
    }
</style>