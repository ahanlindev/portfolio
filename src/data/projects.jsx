import {faItchIo, faSteam} from "@fortawesome/free-brands-svg-icons";
import {faExternalLink} from "@fortawesome/free-solid-svg-icons";

// export type ProjectData = {
//     title: string,
//     organization: string,
//     date: string,
//     brief: string,
//     roleBrief: string,
//     description: string | JSX.Element,
//     roleDescription: string | JSX.Element,
//     roleBullets: (string | JSX.Element)[],
//     results: string | JSX.Element,
//     keywords: string[],
//     link: string | null,
//     linkLabel: string | null,
//     linkIcon: IconDefinition | null,
//     embed: JSX.Element,
// }
export const PROJECTS = [
    {
        title: "Draggin",
        organization: "Dragon Fractal Games",
        date: "2025",
        brief: "Click-n-drag roguelite. Drag boxes to capture dragons!",
        roleBrief: "Architected all gameplay systems, built developer tools, and integrated platform features",
        description: "Draggin centers around a simple core mechanic and builds a strong loop around it. The player clicks and drags a magic selection box across the screen to defeat waves of enemies.",
        roleDescription: "I was the systems architect and lead engineer for Draggin. Some of my accomplishments have been:",
        roleBullets: [
            "Designed robust event-driven gameplay systems to allow flexible implementation and quick iteration of new gameplay features.",
            "Built versatile save management tools to allow efficient developer testing and debugging.",
            "Created a decoupled platform integration framework to enable seamless porting between multiple platforms and storefronts"
        ],
        results: "Draggin currently maintains a \"Very Positive\" user rating on Steam, with reviews praising the game's visual appeal, unique mechanics, and addictive gameplay.",
        link: "https://store.steampowered.com/app/3475110/Draggin/",
        linkLabel: "Steam page",
        linkIcon: faSteam,
        keywords: ["Roguelike", "Indie Game", "Indie Studio", "Dragon", "Dragon Fractal", "Dragon Fractal Games", "PC Game"],
        embed: <iframe src="https://www.youtube.com/embed/kTU3hfiExk4?si=aQmVmclXsozqeHsH"
                       title="YouTube video player"
                       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                       referrerPolicy="strict-origin-when-cross-origin"
                       allowFullScreen></iframe>
    },
    {
        title: "Bubble Punks",
        organization: "Merge Conflict Studio",
        date: "2024",
        brief: "Momentum-based 3D action platformer inspired by Jet Set Radio and Splatoon.",
        roleBrief: "Architected and implemented major gameplay systems",
        description: "In Bubble Punks, the player uses bubbles to bounce through levels and capture enemies. Currently still in development, the game is not yet publicly available.",
        roleDescription: "As a technical contractor for the project, I worked alongside a small team of engineers to architect and implement major gameplay systems. My accomplishments were:",
        roleBullets: [
            "Created a configurable and extensible state machine system for the player package in Unity, encompassing both traversal and combat behavior",
            "Set up and maintained version control for the project using GitHub",
            "Iterated upon systems as needs evolved to increase effectiveness and ease of use for the studio's designers and artists"
        ],
        results: "The studio showcased a vertical slice of the game at GDC Play 2024, where it was praised for its fluid movement, engaging combat, and unique mechanics. Further development on the project is in progress.",
        link: "https://mergeconflictstudio.com",
        linkLabel: "Merge Conflict Studio website",
        linkIcon: faExternalLink,
        keywords: ["Platformer", "Merge Conflict", "Merge Conflict Studio", "Engineering", "Gameplay", "Game Architecture"],
        embed: <img src={`${import.meta.env.BASE_URL}/project-images/bubblepunks.png`} alt="Bubble Punks splash screen"/>
    },
    {
        title: "Omni One SDK",
        organization: "Virtuix",
        date: "2023-2024",
        brief: "360° VR treadmill platform, allowing users to convert physical movement into ingame action.",
        roleBrief: "Built Unity and Unreal SDK plugins to allow porting games to the platform",
        description: "Omni One is a VR platform that includes a 360 degree treadmill harness. The Omni One SDK is the set of plugins that game developers use to port their Unity or Unreal projects onto the platform.",
        roleDescription: "When I was a software engineer at Virtuix, I was responsible for implementing the SDK plugins for Omni One alongside my team of two fellow developers. My accomplishments on this project were:",
        roleBullets: [
            "Implemented new features within the Unreal and Unity versions of the SDK, including movement input integration, achievement and leaderboard tracking, and in-app purchases",
            "Collaborated with client users of the SDK to assist development and troubleshoot issues",
            "Built and maintained a publicly-accessible documentation website using Docusaurus and Doxygen"
        ],
        results: "When the SDK was released to the public, we recieved positive feedback that noted the intuitiveness of implementation and thorough documentation",
        link: "https://virtuix.com/omni-one",
        linkLabel: "Virtuix website",
        linkIcon: faExternalLink,
        keywords: ["Virtuix", "VR", "Porting", "SDK", "Documentation", "Tools engineering"],
        embed: <img src={`${import.meta.env.BASE_URL}/project-images/omni-one.jpg`} alt="Omni One demo"/>
    },
    {
        title: "Puncherman!",
        organization: "University of Texas at Austin",
        date: "2023",
        brief: "Open-world \"Comedy Physics Dad Simulator\"",
        roleBrief: "Designed modular behavior scripts, refined game mechanics, and oversaw playtesting",
        description: "Puncherman! is a \"Comedy Physics Dad Simulator\" inspired by OctoDad, where the player completes fatherly chores in an open environment, equipped only with the ability to punch. Will the dishes survive your attempt to wash them?",
        roleDescription: "I developed this game alongside two other engineers and a 3D environment artist. My primary responsibilities were:",
        roleBullets: [
            "Implemented the core punching mechanic including physics, animation, and VFX.",
            "Designed a modular hierarchy of scriptable behaviors for the player to act upon to allow dynamic environmental interactions.",
            "Oversaw playtesting and incorporated feedback into gameplay."

        ],
        results: "We released Puncherman! on Steam and garnered positive reviews which cited fun gameplay and charming tone.",
        link: "https://store.steampowered.com/app/2364050/PUNCHERMAN_First_Day/",
        linkLabel: "Steam page",
        linkIcon: faSteam,
        keywords: ["Comedy", "Physics Game", "Punch", "Punching", "Exploration"],
        embed: <iframe src="https://www.youtube.com/embed/cV7QRhozLWw?si=CtOHn-eb4gUTG_-w"
                       title="YouTube video player" frameBorder="0"
                       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                       referrerPolicy="strict-origin-when-cross-origin"
                       allowFullScreen></iframe>
    },
    {
        title: "HeartStrung",
        organization: "University of Texas at Austin",
        date: "2023",
        brief: "3D puzzle platformer capstone project with novel movement dynamics.",
        roleBrief: "Built player package, managed version control, and oversaw playtesting.",
        description: "HeartStrung is a 3D puzzle platformer centered around novel movement dynamics, with a charming comicbook narrative. The player is tethered to another immobile character, which can only move by being thrown. This movement constraint allows for interesting platforming and puzzle dynamics to arise.",
        roleDescription: " I made this game as the capstone project of my bachelors degree in computer science at the University of Texas, Austin. I was a member of a 6-person team and my main accomplishments were:",
        roleBullets: [
            "Designed and iterated upon the “throw” mechanic central to the game’s puzzles.",
            "Developed a modular event-driven state machine used for the player character and their immobile companion.",
            "Created and maintained the team’s version control using GitHub.",
            "Oversaw playtesting and iterated upon gameplay based on player feedback."
        ],
        results: "When the project was complete, we uploaded Windows and Android versions to Itch.io and displayed it at a student games showcase. The game received positive feedback on its story, puzzle design, and smooth game feel.",
        linkLabel: "Itch.io page",
        linkIcon: faItchIo,
        link: "https://gluethulhu.itch.io/heartstrung",
        keywords: ["Platformer", "Student Game", "Capstone", "UT Austin", "University of Texas"],
        embed: <iframe width="560" height="315" src="https://www.youtube.com/embed/7V30tVNeGaI?si=RxDxHiZ6VRBKRjdi"
                       title="YouTube video player" frameBorder="0"
                       allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                       referrerPolicy="strict-origin-when-cross-origin"
                       allowFullScreen></iframe>
    },
]
