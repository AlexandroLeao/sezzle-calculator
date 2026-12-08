# AI usage disclosure

AI assistance is expressly allowed in the assignment. ChatGPT was used for planning, design, generating the initial Go implementation and tests, executing local checks, and authoring the first Codex task. The candidate's review, decisions and validation should be recorded only when they have actually occurred. Do not claim independent manual authorship of AI-generated code. Exact prompts below are in the original language; keep the record accurate and append future implementation, correction and review requests.

## ChatGPT — project planning and implementation prompts (actual user messages)

### 1. Workflow and scope
> ok chat, o meu plano é realizar os 2 testes primeiro e depois partiremos para o projeto, acho que ele vai ser tranquilo com base nos projetos que já desenvolvemos, gostaria de trabalhar da seguinte maneira, eu apenas gerencio o que está sendo feito, você me auxilia e gera os prompts para fazermos pelo codex, como o codex tem um limite de uso precisamos ser eficientes nos prompts para não perder tempo, e quando ele travar eu vou precisar que você realize os trabalhos, vamos seguir a base de engenharia de software profissional que já realizamos em outros projetos, o que acha?

### 2. Stack and simplicity
> chat não preciso esclarecer só pode ser uma vaga home office, mesmo que não seja vai servir de experiencia então vamos fazer sim, vamos focar em utilizar as stacks pedidas no projeto e as que você viu que a empresa costuma usar, sem prolongar nem dificultar demais o projeto

### 3. Engineering and design direction
> Perfeito chat monte nosso padrão de trabalho completo e as Stacks que serão usadas conforme o combinado e a exigência do projeto, e gostaria que o projeto tivesse um diferencial no design dele, sendo parecido com calculadoras antigas mas daremos um tom moderno ao mesmo tempo, dando um aspecto futurista com espelhamento e de um jeito moderno elegante, estou mandando as referências visuais de como quero o estilo antigo combinado com elementos modernos

Four owner-provided reference images accompanied this prompt; they are not redistributed in the repository. The design interpretation is in docs/DESIGN.md.

### 4. Start implementation
> chat terminei os testes vamos iniciiar o projeto e focar para finalizar ele hoje mesmo, faça um checkup completo no planejamento e vamos iniciar, veja qual deve ser nosso primeiro passo se puder iniciar diremtamente tem minha autorização, se eu tiver que realizar diremtente pode me passar o passo a passo e se já formos utilizar o codex pode mandar o prompt extremamente detalhado e lembrando de seguirmos um padrão de produção profissional de engenharia de software

Result: ChatGPT reread the original assessment requirements, checked GitHub repository availability, reviewed engineering conventions, produced the initial backend, ran its tests and wrote project instructions. See docs/CHECKPOINT.md. Candidate code review pending.

### 5. Refine the Codex implementation contract
> Chat antes de eu começar veja só se pode criar um prompt mais completo e detalhado e profissional, que seja extremamente completo e detalhado para não cometer erros e seguir o padrão profissional do projeto de engenharia de software

Result: ChatGPT inspected the existing starter archive, API contract, Go implementation, engineering rules and previous task, then expanded the Codex execution contract. No new implementation or test execution is claimed in this revision.

### 6. Import the starter directly to GitHub
> chat eu criei o repositorio, pode conferir se está tudo ok. eu não coloquei o zip que você criou ainda, você não consegue realizar essas questões diretamente e ver somente o que eu realmente devo fazer e o codex?

Result: ChatGPT verified the private repository, imported the exact v2.0 starter files into GitHub, verified Git blob hashes and reran local backend tests, coverage, vet and build. No frontend implementation or human review is claimed.

## Codex — SZ-01 execution

Codex used the [exact launch prompt](docs/SZ-01-launch.md) and the [Engineering Execution Contract v2.0](docs/CODEX_PROMPT_01.md). Codex implemented the React interface, calculator state transitions, API client, CSS styling, frontend tests, smoke script, Compose packaging and GitHub Actions workflow. Codex reran the original Go tests, verified the live integration and updated the documentation. See [verification evidence](docs/VERIFICATION.md) and the [handoff checkpoint](docs/CHECKPOINT.md). Candidate review was pending at this historical stage.

## ChatGPT — SZ-02 independent review

> aqui chat veja se está tudo ok e lembre de manter nosso padrão profissional de produção de engenharia de software, o que você puder adiantar te mminha autorização para realizar diretamente, e o que o codex puder fazer faça o prompt extremamente completo e profissional para ele, e o que eu puder fazer veja o passo apasso para me auxiliar, veja se esta tudo certo

The user appended the Codex implementation handoff (see PR #1 and docs/VERIFICATION.md); the private preview link is not reproduced here. ChatGPT inspected the implementation and screenshots, independently checked the two GitHub Actions runs and job logs for the reviewed SHA, documented the findings in docs/REVIEW.md and clarified the pending-request interaction in README.md. No new runtime tests, source changes, candidate approval or submission are claimed in this review.

## ChatGPT — SZ-04 hosted demo

> chat o que você puder fazer diretamente tem minha autorização, pode executar o que for necessario apenas se certifique de seguir o padrão profissional de engenharia de software do projeto, o que você não conseguir realizar diretamente pode me passar o passo a passo, e oque fazer sentido para o codex realizar você passa o prompt completo e detalhado

Context: the private preview returned 403 and the candidate requested a hosted demo. ChatGPT verified previous CI, implemented optional static hosting, Docker packaging, routing tests, hosted smoke CI and deployment documentation; ran local Go and fixture HTTP checks. Workspace confirmation and actual image/live/browser verification pending. No human implementation or approval claimed.

## ChatGPT — SZ-05 short-viewport refinement

> muito bom chat, podemos corrigir só para que não seja necessário rolar para baixo, que todo o conteudo já apareça na tela sem precisar rolar para baixo, veja se está tudo ok realize o que puder realizar, tem minha autorização para merge se necessario e para atualizar o que for necessário, o que eu puder fazer diretamente você me passa o passo a passo e o que o codex puder fazer você cria o prompt completo para ele executar seguindo nosso padrão profissional de engenharia de software

Owner supplied a screenshot of the live application, approved its visual direction and identified vertical overflow. ChatGPT inspected the live deployment and CSS and implemented a compact height-based layout plus browser regression checks. No arithmetic change or unobserved test result claimed. Final acceptance is pending.

## ChatGPT — SZ-06 final UI polish

> muito bom chat, mas para que está escrito embaixo Keyboard 0–9 Enter Esc ? é necessário isso ou podemos remover? e chat seria interessante colocar um faviacon que seja uma calculadora pequena em pixel arte bem minimalista nas cores do projeto, bem minimalista mesmo com design moderno de logo profissional minimalista em pixel arte, veja oque faz sentido você fazer diretamente e o que faz sentido o codex realizar com um prompt completo e detalhado e o que seria necessario eu realizar diretamente se for necessario, veja se está tudo ok e adiante o que puder adiantar, tem minha autorização para merge se necessário, veja se esta tudo no padrão que combinamos antes se está tudo certo utilize o faviacon que você acabou de criar chat bote no padrão de projeto profissional e realize o que eu pedi

> chat mas voce tem minha autorização para realizar diretamente veja o que faz sentido realizarmos de fato

ChatGPT image generation produced the approved calculator icon. ChatGPT optimized the supplied image to a 32×32 transparent PNG, removed the visible hint while preserving keyboard functionality, updated packaging, HTTP/browser checks and documentation. No Codex execution for this change and no new human implementation claimed. Actual CI and deployment results will be linked in the PR.

## ChatGPT — additional project prompts recovered during final review

> chat não consigo abrir a calculadora para ver

> chat acho melhor na verdade hospedarmos o projeto em algum lugar não seria melhor? ou não faz sentido?gar por exemplo?

> Confirmo o workspace My Workspace do Render e autorizo a criação de um único Web Service Free para a calculadora, sem recursos pagos. Confira o CI mais recente e prossiga com o deployment e as validações.

The first included an access-denied screenshot; the next two motivated and authorized free hosting. Screenshots and internal preview URLs are not redistributed.

### Image generation — favicon

> Create a clean favicon/logo asset for the calculator project. Image A is a screenshot of the current app and is a style/color reference only. Design a small, professional, minimal pixel-art calculator icon that matches the project’s visual identity: dark graphite body, soft olive-green LCD display, subtle retro-futuristic feel, modern and elegant, very simple and recognizable at tiny sizes. Keep it square, centered, with crisp pixel-art geometry, minimal shading, and no text. Make it look like a tiny calculator with a simple screen and a few understated buttons, using the same muted green and charcoal palette inspired by Image A. Output as a standalone favicon-ready icon on a transparent background.

The resulting icon was optimized to 32×32 PNG. Original references and internal asset paths are omitted.

## ChatGPT — SZ-07 closing review

> chat por mim está tudo ok, pode dar merge se for necessário vou pedir só que faça um checkup completo tem minha autorização para ver diretamente no github e o que for necessário, veja se conseguimos implementar tudo o que foi pedido no desafio do projeto, se está tudo ok se a documentação está correta, se o readme está ok se está em um padrão profissional e moderno baseado em readmes reais, a questão do prompt só utilizamos um veja se está tudo ok com isso, faça uma analise completa e minuciosa e critica do projeto e se estiver tudo ok podemos finalizar

ChatGPT reread the assessment, inspected source and tests, verified main CI and Render state, reviewed README organization against real project READMEs and GitHub documentation, and updated reviewer documentation. Candidate gave general approval; no invented manual test results or effort duration. One Codex execution task was reported by the candidate, with its exact launch prompt and referenced contract preserved. Contingency prompts proposed but not executed are not presented as actual executions. No further Codex task, source publication or submission.
