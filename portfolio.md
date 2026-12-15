# CheesyLabs Portfolio Website — Project Brief & AI Handoff

## 1. Project Overview

I am building a personal portfolio website under my name **Nacho Colorado**.

Website: https://nachocolorado.me/

The primary purpose is to present me as a capable, multidisciplinary game developer, showcase my strongest technical and creative work, and help me find employment or freelance opportunities.

The website should function as both:
- A professional portfolio for recruiters and game studios.
- A showcase of personal, freelance, and collaborative projects for potential clients and other developers.

My strongest specialization is **Unity and C# game development**, particularly gameplay programming, systems implementation, AI, UI, and technical problem-solving.

I also develop Minecraft Java mods and modpacks, and have an interest in XR/VR development and interactive experiences.

The site should communicate technical competence without making me appear limited to one particular discipline.

## 2. Professional Background

I recently completed a degree in **Diseño de Productos Interactivos at U-Tad**, a Spanish university specializing in digital entertainment and interactive experiences.

My background includes:
- Unity and C# programming.
- Gameplay mechanics and systems development.
- Enemy AI and state machines.
- UI implementation and animation.
- Unity optimization and ECS/DOTS.
- Minecraft Java mod development.
- Modpack design, configuration, and compatibility.
- Game mechanics and narrative design.
- Basic 3D modelling using Blender.
- FMOD and Steamworks SDK experience.
- Some Unreal Engine experience with Blueprints.

I am a native Spanish speaker and have C2-level English proficiency.

I have several years of freelance experience through Fiverr, primarily developing Minecraft mods and helping clients with game-development projects.

I am looking for junior game-development opportunities, particularly Unity/C# gameplay or systems programming. I am also interested in VR/XR development and would like to expand into that field.

Important: Do not present me as an experienced professional XR developer. I own a Meta Quest 3 and have transferable Unity skills, but I have not yet completed a substantial XR project.

## 3. Website Structure and Content

The website should have a clear, professional structure, with the following main sections:

### Home / Landing Page
The landing page should immediately communicate:
- Who I am.
- What I develop.
- My technical specializations.
- A selection of my strongest projects.
- Links to the portfolio, contact information, GitHub, and LinkedIn.

It should be visually distinctive and immediately recognizable as CheesyLabs.

### Game Development
This is the most important professional section.

It should showcase my Unity/C# work, focusing on what I personally implemented rather than simply describing the games.

Each project should have its own detailed presentation, ideally including:
- Project overview.
- My role and responsibilities.
- Team size and development context.
- Technologies and tools.
- Specific systems and mechanics I implemented.
- Technical challenges and solutions.
- Screenshots, gameplay videos, GIFs, or other visual evidence.
- Links to playable builds or repositories when available.

The goal is to demonstrate that I understand how to build actual game systems, not merely that I have participated in game projects.

### Minecraft Mod Development
A separate section for my Minecraft Java modding work.

This should showcase:
- Custom mods.
- Gameplay mechanics and systems.
- Modding technologies and loaders.
- Technical implementations.
- Modpack projects and configuration work.
- Screenshots and gameplay demonstrations.

This section is also relevant to my freelance work, since I have several years of experience working with Minecraft clients.

### XR & Interactive Experiences
A section dedicated to VR/XR and other interactive projects.

This can initially be a smaller section, growing as I develop more projects.

It should eventually demonstrate:
- Unity XR development.
- OpenXR and XR Interaction Toolkit.
- VR interaction systems.
- Spatial interfaces.
- Interactive simulations and prototypes.

Do not invent projects or imply that unfinished ideas are completed products.

### About
A short introduction explaining my background, interests, development philosophy, and technical skills.

The visual treatment can be more playful and personality-driven, potentially using the brand's cartoon-inspired identity.

### Contact
Include:
- Professional email: contact@nachocolorado.me
- GitHub: https://github.com/Mr-ConQueso
- LinkedIn: https://www.linkedin.com/in/nacho-colorado-gonz%C3%A1lez-149190251/

The site should support both English and Spanish, with proper translations rather than mixing both languages in the same content. Use the approach of using different subpaths for each language.

---

## 4. Projects to Showcase

The following projects are the most relevant to my portfolio. They should not all receive equal prominence: prioritize technical depth, personal contribution, and the strength of the available evidence.

### Project 1 — Symbiosis

**Recommended position: Featured technical case study.**

Symbiosis was a university team project. I originated the idea, helped produce the project, and was one of the two developers responsible for its more complex Unity systems.

It was developed over approximately eight months of production, following four months of preproduction.

The project was ambitious and was not completed as a finished game due to time and resource constraints. It should therefore be presented as a technical development case study, not as a completed commercial release.

My contributions included:

**ECS/DOTS Flow-Field Pathfinding**
- Implemented custom flow-field pathfinding using Unity ECS/DOTS.
- Tested navigation with approximately 2,000 entities simultaneously on screen.
- Worked on large-scale microorganism movement and navigation.

**Distance-Based Simulation and Optimization**
- Implemented systems that simplify simulation when the player moves away.
- Distant conveyors and crafting systems use simplified mathematical calculations instead of fully simulating every visual interaction.
- For example, conveyor throughput can be calculated mathematically while the player is away.
- When the player returns, the visual simulation synchronizes with the calculated state.
- Worked on rendering and performance optimizations, including frustum culling, occlusion culling, batch rendering, and reducing unnecessary system updates.

**Other Contributions**
- Conveyor systems.
- Microorganism crafting and movement.
- Animated UI with tweening.
- Complex gameplay systems built around ECS.

The strongest presentation would be a technical breakdown of two major topics:
1. Large-scale ECS navigation.
2. Distance-based simulation LOD.

Use recorded footage, code examples, architecture diagrams, and measurable performance evidence where available. Do not invent FPS improvements or other performance figures.

### Project 2 — Mouse Game

**Recommended position: Featured playable project and gameplay programming case study.**

Public page:
https://pro-historic.itch.io/mouse-game

Mouse Game is a small game about a computer mouse attempting to build a gaming setup.

The player moves around a closed room, collecting objects and delivering them through a hole in the wall before time runs out.

The game has short levels, generally lasting between one and three minutes, with additional mechanics introduced as progression continues.

My role:
- Systems programmer.
- UI programmer.
- Level builder.
- Part of a four-person team consisting of two programmers and two artists.

A particularly interesting technical contribution was the Roomba enemy AI:
- Implemented using a state machine.
- Uses Unity NavMesh for navigation.
- Uses NavMesh Links to support navigation between different height levels and jumping-style transitions.

This project is useful for demonstrating practical gameplay programming, enemy AI, navigation, and implementation within a complete playable game.

### Project 3 — Crop Guardian

**Recommended position: Featured project demonstrating end-to-end Unity development.**

Public page:
https://pro-historic.itch.io/crop-guardian

Crop Guardian is an arcade game in which the player defends crops against waves of alien enemies.

This was the first team project, and I was the sole programmer and Unity developer. The artists created the visual assets.

My contributions included:
- Integrating pixel-art assets into Unity.
- Implementing gameplay systems.
- Enemy spawning and wave management.
- Object pooling for enemies.
- Level-based and infinite game modes.
- Shop and weapon upgrade systems.
- Currency and progression.
- Save data.
- Particle effects and sound integration.
- Music implementation.
- Boss encounters.
- Visual effects such as decals for enemy holes.

The player earns money by defeating enemies and bosses, then spends it on weapons and upgrades.

This is particularly valuable because it demonstrates ownership of the programming side of a complete game, from core gameplay to progression, UI, and supporting systems.

### Project 4 — Masked Approval

**Recommended position: Secondary featured project.**

Public page:
https://pro-historic.itch.io/masked-approval

A 3D game with a digital/matrix-inspired setting, centered around a bot interacting with influencer posts.

The gameplay features fast combat and an upgrade loop built around increasingly large numbers.

I worked as:
- Systems programmer.
- UI programmer.
- Level builder.

It was another four-person team project with two programmers and two artists.

Use this project to demonstrate additional collaborative game-development experience, UI implementation, and gameplay systems.

### Project 5 — Friendly Fire

A cooperative strategy game that reverses the concept of games like Buckshot Roulette.

Players take turns shooting each other in a saw-like environment, with the objective being to avoid killing one another. Power-ups and strategic decisions influence the outcome.

The project is not publicly available.

It can be included later if I can provide suitable screenshots, video, or permission to show the work.

Do not invent a public link or imply that it is publicly released.

### Project 6 — Minecraft Mod Development

I have several years of Minecraft Java modding experience, including freelance work for clients and YouTubers.

My experience includes:
- Custom blocks and items.
- Gameplay mechanics.
- Custom interactions and abilities.
- Entity behaviour.
- Integration with existing mods.
- Fabric, Forge, and NeoForge ecosystems.
- Modpack creation and configuration.
- Recipe and progression customization.
- Compatibility troubleshooting.

I have worked primarily with Minecraft versions such as 1.20.1 and 1.21.1.

Some client projects cannot be publicly shown, so the portfolio should focus on work I have permission to demonstrate.

I am also developing larger personal modding projects, but unfinished projects should be clearly identified as works in progress.

One mod previously called Via Equina needs to be renamed because of a naming conflict. Do not use that name or invent publication links until I provide the updated title and URLs.

---

## 5. Portfolio Priorities

The website should not simply be a gallery of every project I have ever touched.

The goal is to curate the strongest evidence of my capabilities.

Suggested order:

1. **Symbiosis** — Technical case study demonstrating advanced ECS/DOTS, pathfinding, simulation architecture, and optimization.
2. **Mouse Game** — Playable game demonstrating enemy AI, NavMesh, and practical gameplay systems.
3. **Crop Guardian** — Demonstrates end-to-end Unity programming ownership.
4. **Minecraft Mod Development** — Demonstrates additional technical specialization and freelance experience.
5. **Masked Approval** — Additional collaborative game-development experience.
6. **Friendly Fire** — Optional, depending on available media and permissions.
7. **XR projects** — To be added as I develop completed prototypes.

The first three should receive the most detailed presentations.

The portfolio should make it easy for a recruiter to understand exactly what I personally built.

Avoid vague statements such as "worked on gameplay" when a specific implementation can be explained instead.

---

## 7. Technical and Content Design Principles

The portfolio should prioritize clarity, evidence, and usability.

### Project Pages

Each project should communicate:
- What the project is.
- What I personally contributed.
- How it was implemented.
- What technologies were used.
- What technical challenges I solved.
- What the result looks and feels like.

Use visual material wherever possible:
- Gameplay videos.
- Screenshots.
- GIFs.
- Architecture diagrams.
- Code snippets.
- Before-and-after comparisons.
- Performance measurements, when genuinely available.

Avoid excessive text. A recruiter should be able to understand the project and my contribution quickly, while technical readers should be able to explore more detailed breakdowns.

### Accuracy

Never:
- Claim that an unfinished project is complete.
- Invent performance figures.
- Claim technologies or responsibilities I did not use.
- Present team achievements as entirely individual work.
- Publish client work without permission.
- Invent project URLs.
- Claim professional XR experience that I do not have.

Clearly distinguish between:
- Personal projects.
- University projects.
- Collaborative team projects.
- Freelance/client work.
- Work in progress.

### Professional Positioning

The website should primarily position me as a **Unity/C# Game Developer specializing in gameplay and systems programming**.

Minecraft modding is a complementary specialization that demonstrates technical versatility and freelance experience.

XR/VR is an area of professional interest and future development.

The website should not make me look like a general-purpose web developer simply because I can build websites. The primary audience is game studios, recruiters, indie developers, and potential game-development clients.

---

## 8. What I Want the Website to Achieve

Ultimately, the website should answer three questions for anyone visiting it:

1. **Who am I?**  
   A multidisciplinary game developer specializing in Unity and C#, with experience in gameplay programming, systems, AI, UI, optimization, and Minecraft modding.

2. **What can I actually build?**  
   Complete gameplay features, interconnected game systems, AI behaviours, UI, optimized simulations, custom Minecraft mechanics, and playable prototypes.

3. **Why should someone work with me?**  
   I can take a technical requirement or gameplay idea, understand how it fits into the larger experience, and implement it in a practical, maintainable way.

The end result should be a distinctive, polished, technically credible portfolio that feels unmistakably like CheesyLabs.
