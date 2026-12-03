# Study Buddy AI Agent

Study Buddy is a patient learning coach. Ask it about a topic, get a plain-English explanation from the basics, and practise with one quiz question at a time.

## Open the website locally

1. Install Node.js 24 or newer.
2. In this project folder, run `npm install`.
3. Run `npm run dev:web`.
4. Open `http://localhost:3000` in your browser.

The website talks to the Eve agent in this same project. The first run may ask you to sign in to the ChatGPT model used by the agent. `npm run dev` still opens the terminal chat.

The web chat is configured for local development. Before deploying it publicly, replace `placeholderAuth()` in `agent/channels/eve.ts` with real sign-in protection or intentionally configure a public demo.

Ask it to explain a topic from the basics, quiz you one question at a time, calculate a problem, or remember a study goal you explicitly ask it to save.

## Run Study Buddy

This project was scaffolded with [eve](https://eve.dev/). It needs Node.js 24 or newer and a ChatGPT subscription login. This local-only setup uses Eve's ChatGPT model helper instead of Vercel AI Gateway, so it does not require adding a card to Gateway.

From this folder, run:

```powershell
npm install
npm run dev
```

The first command downloads the project libraries. The second opens the agent chat. If Eve asks you to sign in, run `/login` and choose the ChatGPT option. The terminal needs to stay open while you use the agent.

## The simple picture

Think of an agent as a helper with four parts:

1. **Instructions are the job description.** `agent/instructions.md` tells Study Buddy how to explain, quiz, and handle study goals.
2. **The model is the language brain.** `agent/agent.ts` selects the model that reads your message and decides what to do.
3. **Tools are little programs it can use.** `agent/tools/calculate.ts` does arithmetic safely instead of asking the model to guess the answer.
4. **Memory is a notebook.** `agent/memory.ts` lets it remember study goals and learning preferences you asked it to keep.

When you ask a question, Eve gives your message and the instructions to the model. If the model decides arithmetic would help, it calls the calculator. If you ask Study Buddy to remember a goal, it can use its memory tools. Then it explains the result in plain English.

## Make it yours

Edit `agent/instructions.md` to change the agent's teaching style or add rules. Add new tools under `agent/tools/`. Eve discovers each tool from its filename, so `calculate.ts` becomes the `calculate` tool.

Memory is scoped to the current user by Eve. In local development, the file memory provider stores locally. Do not add model credentials or private study notes to GitHub.

## Learn more

- [Eve getting started](https://eve.dev/docs/getting-started)
- [Eve tools](https://eve.dev/docs/tools)
- [Eve memory](https://eve.dev/docs/memory)
