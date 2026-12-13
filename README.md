# DAXON PHARMA website

This project preserves the visual language of the uploaded design: white/pale-blue backgrounds, navy and blue accents, restrained gold, DM Sans/Manrope typography, sticky navigation, CSS-built hero bottle, reversible scroll reveals, product cards and floating chatbot.

## Pages
- `index.html` — Home
- `about.html` — About Us
- `products.html` — Products; click any product card for details
- `careers.html` — Careers
- `contact.html` — Contact
- `enquiry.html` — Enquiry form
- `preview.html` — combined design preview

## Preview in GitHub Codespaces
In the Codespaces terminal run:
```bash
python3 -m http.server 8000
```
Open the Ports tab, select port 8000 and click Open in Browser. View `/preview.html` for the combined design or `/index.html` for Home. No npm install is required for the visual preview.

## Launch with chatbot and enquiry backend
GitHub Pages hosts static files only; it does not run the `/api` functions. For chatbot and form delivery, connect this GitHub repository to Cloudflare Pages:
1. Upload all files and folders to your GitHub repository.
2. Create a Cloudflare Pages project connected to that repository.
3. Choose Framework preset **None**, leave build command blank, set output directory to `/`.
4. In Pages → Settings → Variables and Secrets, add `GROQ_API_KEY` as a Secret. Optionally set `GROQ_MODEL`.
5. Set `ENQUIRY_WEBHOOK_URL` as a Secret after deploying the email webhook below, then redeploy.

## Groq key security
The key is used only inside `functions/api/chat.js` on the server. It is not in HTML or browser JavaScript.
- Revoke the Groq key previously pasted into chat and create a new one.
- Add the new key directly in Cloudflare Pages as secret `GROQ_API_KEY`.
- Never commit it to GitHub or paste it into public HTML.
- `.dev.vars.example` is a template only. For local Wrangler development, copy it to `.dev.vars`, replace the placeholder locally, and keep `.dev.vars` untracked.

## Enquiry email
The form calls `/api/enquiry`. To email `daxonpharmaceuticals@gmail.com`:
1. Open `email-webhook/Code.gs` in Google Apps Script and paste it into a new project.
2. Deploy as a Web App, executing as you. Copy the `/exec` URL.
3. Save that URL in Cloudflare Pages as secret `ENQUIRY_WEBHOOK_URL`, then redeploy.
Until configured, the form displays a contact email/phone fallback.

## RAG data
`data/rag-data.json` contains company, five-product, career, enquiry and chatbot-safety information. The Pages Function retrieves matching data and supplies it to Groq. If the secret is missing or the API is unavailable, the chatbot uses a basic local knowledge fallback.

## Product content review
The portfolio contains Odocid 40, Odocid DSR, Jutro 40, Jutro D40 and Citofizz. The old OK RAFT card has been removed. Citofizz's active salt composition was not supplied and has not been invented. User-supplied indications and promotional taglines are retained as draft reference data and are not shown by the chatbot; review against approved labels and applicable regulations before publication. The chatbot does not diagnose, prescribe, recommend medicines for individual symptoms or provide dosage/treatment advice.

## Logo note
The uploaded PDF itself contains the temporary `✺` logo mark rather than the original logo artwork, so that mark is preserved as it appears in the supplied source. If the original logo image is supplied separately, replace only the `.logo-mark` element.
