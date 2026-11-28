# Verification record

Checked locally on November 27, 2026.

## Layout

- Browser inspected at 1440 × 950, 768 × 1024, 390 × 844 and 320 × 800.
- No horizontal document overflow at the checked sizes.
- Fixed the narrow phone header, then reloaded and visually confirmed separated brand and CTA.
- Original local photographs and icons loaded successfully; local font loading completed.
- Email form and FAQ inspected on mobile. FAQ expansion confirmed.
- CTA navigation to the offer anchor confirmed.

## Files and form code

- JavaScript syntax checks passed.
- Referenced local assets and fonts exist and are nonempty.
- Anchor destinations exist; HTML IDs are unique.
- Only one visitor-facing input: email.
- Browser confirmed the unconfigured endpoint displays an error instead of a false success.
- Isolated form-handler checks passed for successful API acceptance, rejected requests, network failure, an unsuccessful JSON result, and a missing endpoint. Request method and JSON Accept header checked. The input resets only after API success, and the submit button recovers.

## Still required

- Real endpoint is now configured in `js/config.js`. A submission from the local browser was accepted and its notification was confirmed in the recipient Gmail inbox. Repeat this test after publication.
- Publish to GitHub Pages and repeat checks using the actual deployed URL.
- If campaign dates change, update every instance in `index.html`.
