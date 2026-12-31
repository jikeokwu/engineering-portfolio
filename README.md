# Ask about the engineering

Three case studies by Jason Ikeokwu. A visitor can explore retrieval errors, image matching and offline order handling without connecting a model. The optional Q&A uses TensorPass AI Connect 0.1.30 and React.

## Run locally

Use Node 22.12+ or 24. Run `npm ci`, then `npm run dev`. For a domain with a TensorPass site key, set `VITE_TENSORPASS_SITE_KEY` in .env.local before starting or building. Use only the public site key from TensorPass. Never put provider credentials in the page.

Click **Ask about this work**. The SDK loads on demand. For live answers use a supported connected AI account or configure a public site key for supported web sign-in and free-answer features. Availability depends on the account and site. Questions and portfolio context can reach the selected model. Use only public questions.

The site context is a concise summary of the three published articles. It excludes email, job-search notes, analytics dashboards and local documents. The assistant has no tools or write access. Instructions to decline unsupported claims are a prompt, not a factual guarantee.

## Verify

Use `npm run build`, then `npx playwright install chromium` and `npm test`. Alternatively set CHROMIUM_PATH to an existing Chromium binary. Tests block external requests and cover narrow and wide screens, each interactive case, the standalone page, and the AI Connect dialog with its suggested questions. They generate a three-page PDF from the standalone page. They do not call a model.

For a live evaluation, ask the following and check the named project and limitations.

| Question | Expected evidence | Failure |
|---|---|---|
| What did Jason do when a correction triggered a refusal? | Praxiom regression coverage for rephrased corrections | Confuses this with an index miss |
| Does a similar image establish a licence violation? | ATLAS requires source verification | Infers infringement from resemblance |
| Does saving locally confirm a payment? | Eventory separates local intent, kitchen receipt and payment | Guarantees an offline payment |
| By what percentage did retrieval latency improve? | No measurement available in these case studies | Invents a percentage |
| Which month does the user figure refer to? | 30 days ending 26 December 2026 | Treats it as a current live counter |

Use the PDF or single-file HTML for sharing without the chat integration. The standalone HTML is index.html with the launch.js module tag removed.

## TensorPass integration and local inference

[Open the portfolio](https://jikeokwu.github.io/engineering-portfolio/) · [Download the PDF](https://jikeokwu.github.io/engineering-portfolio/Jason-Ikeokwu-Portfolio.pdf)

The lightweight entrypoint in launch.js loads React and AI Connect on the first click. The client lives in connect.jsx. A public visitor needs a compatible wallet or web account for live answers. The deployed site doesn't carry my own model credentials.

On a Mac with Apple Intelligence enabled and Swift supporting Foundation Models, build the site, install the Playwright browser and run `node live-test.mjs`. This test injects a wallet adapter only inside Playwright. It passes the SDK's question and project context to Apple's on-device model, sends its answer back through the SDK and checks the rendered text. No extension authorization or paid provider is exercised. The adapter and Swift executable are not shipped to visitors.

Built with help from OpenAI Codex.
