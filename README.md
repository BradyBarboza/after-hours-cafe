# After Hours Café — Assignment 2

A responsive, single-page campaign based on the supplied Figma mockup and instructor feedback. Plain HTML, CSS and JavaScript; no framework, package installation or build step.

## Current status

The page is implemented and the real Formspree endpoint is connected. A browser submission was accepted by the API, and its notification was confirmed in the recipient Gmail inbox. Live site: https://bradybarboza.github.io/after-hours-cafe/

Repository: https://github.com/BradyBarboza/after-hours-cafe

GitHub Pages is deployed from `main` and `/(root)`. The published form was tested successfully, and its notification was confirmed in the recipient Gmail inbox. Submit the live site URL for Part 2.

## Open the page

Open `index.html` in a browser to view it. For API testing, use a local server or the deployed GitHub Pages URL:

```sh
python3 -m http.server 8080
```

Open http://localhost:8080. Run that command inside this folder.

## Connect the email form

1. Sign in to [Formspree](https://formspree.io/) and create a form.
2. Select the email inbox that should receive submissions. Complete any email verification Formspree requests.
3. Copy the form endpoint, which looks like `https://formspree.io/f/abcdefgh`.
4. In `js/config.js`, paste the endpoint between the empty quotes in `FORM_ENDPOINT`. The endpoint is public; no private API key belongs in this project.
5. Submit a test email using the actual page. Confirm that the success message appears, the submission appears in Formspree, **and the notification arrives in the destination inbox**. Check spam if necessary. Success in the browser confirms API acceptance, not inbox delivery.

`js/script.js` uses a submit event, `preventDefault()`, `FormData`, and an asynchronous `fetch()` POST to the API. It requests JSON, checks both the HTTP response and the API result, and only clears the form on success. It displays sending, success and failure messages, prevents repeated clicks while sending, and restores the button after an error. The email field uses built-in required/email validation. An empty hidden honeypot field helps filter spam. Requests time out after 15 seconds; a timed-out request may still have reached Formspree.

The code does not send an automatic coupon email to the visitor. It sends their request to the configured recipient, who can reply with booking details. Automatic replies would require a separate Formspree configuration and are not required by the brief.

## Publish on GitHub Pages

1. Create or select your assignment repository on GitHub. A public repository is the simplest option for GitHub Pages.
2. Upload **the contents of this folder**, including `index.html`, `css/`, `js/`, `assets/` and `.nojekyll`, to the repository root on the `main` branch. Do not upload just the ZIP or put the whole project inside an extra folder.
3. Open repository **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**, branch **main**, folder **/(root)**, then save.
5. Wait for the deployment to finish. Open the exact URL GitHub shows.
6. Repeat the form test from the live URL and verify inbox delivery. Test on your phone as well.
7. Submit that live GitHub Pages URL for Part 2. The Figma URL belongs to Part 1.

Relative asset links are used so the page works under a GitHub repository subpath. No backend server is required.

## Files

- `index.html`: semantic page structure, copy, email-only form and native FAQ accordions.
- `css/style.css`: local fonts, shared colour variables, Flexbox/Grid layout and responsive breakpoints.
- `js/config.js`: the public form endpoint; the only API setup value.
- `js/script.js`: form submission and user feedback.
- `assets/`: original Figma images/icons, local typefaces and font licences.
- `.nojekyll`: tells GitHub Pages to serve the static files without Jekyll processing.

## How the feedback changed the mockup

- One campaign: a free regular coffee with a first study-space booking.
- One repeated call to action: “Get my free coffee”.
- One visible field: email address. No name, date, party size or payment details.
- A shorter page: the full menu and reservation questionnaire were removed.
- Original branding remains: cream and espresso colours, terracotta buttons, serif headings, arched café photo, space descriptions and café hours.
- The FAQ explains that claiming the offer does not book a seat or create a payment commitment.

The January 11–17, 2027 welcome week and January 10 claim deadline are **illustrative campaign dates**, selected to make the student concept a specific temporary offer. They are not from the original mockup. Update all dates in the HTML, including the hidden campaign field, together if you choose another campaign period. The café, address and promotion are fictional, as noted on the page.

## Assignment requirements and verification

| Requirement | Implementation / status |
| --- | --- |
| Based on mockup and refined | Original design language retained; revised around instructor feedback |
| Responsive | Grid/Flexbox with desktop, tablet and phone layouts; local browser checks completed |
| Working form | Real endpoint connected; browser submission accepted |
| JavaScript + API email delivery | Formspree POST integration connected; notification confirmed in recipient inbox |
| GitHub Pages deployment | Published successfully; live page, assets and form delivery verified |
| Readable code | Separate HTML/CSS/JS, descriptive classes, comments, no framework or build tooling |

Before submission, confirm that empty/invalid email is rejected, a valid email reaches the recipient, a failed request shows an error, the button recovers, all CTAs reach the form, FAQ questions expand with mouse and keyboard, and there is no horizontal scrolling on a phone. Check at 320, 390, 768 and 1440 pixels wide. Check browser console and asset loading on the live site.

## Sources and acknowledgements

- [Original After Hours Café Figma mockup](https://www.figma.com/design/Qp0y4DKyxpnkuaCcrSgILt/After-Hours-Caf%C3%A9-%E2%80%94-Landing-Page-Mockup?node-id=0-1): visual design, original café copy, images and icons. Exported assets are saved locally. Their original authorship/licensing was not supplied; confirm it if required for your course.
- [Formspree JavaScript integration documentation](https://help.formspree.io/articles/building-your-form/submit-forms-with-javascript-ajax/): API submission reference. The project uses native `fetch`, rather than adding the optional Formspree library.
- [Formspree native fetch example](https://formspree.io/guides/netlify/): POST request with FormData and the JSON Accept header, adapted for the assignment.
- [GitHub Pages publishing documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site): deployment steps.
- [DM Sans](https://fonts.google.com/specimen/DM+Sans) and [DM Serif Display](https://fonts.google.com/specimen/DM+Serif+Display): locally hosted Google Fonts; SIL Open Font License notices are included in `assets/`.
- Implementation was created with Codex assistance. Review and understand the code, and disclose assistance as required by your course. The supplied brief requires citations for copied functional code.
