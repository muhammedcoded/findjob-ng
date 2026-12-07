# FindJobAfrica v2.6.43: Pricing page freeze fix

## Critical fix
- Fixed an infinite MutationObserver feedback loop in the local pricing display code. The observer previously watched all nested DOM and text changes inside the content area while the pricing renderer itself modified those same nodes. This could repeatedly trigger itself and freeze the browser.
- The observer now watches only direct content-area child changes, which is sufficient to detect SPA page replacement without reacting to its own price and note updates.
- Pricing note text is only updated when it actually changes.

## Preserved behaviour
- Employer pricing still renders immediately in NGN.
- IP-based local currency estimates remain asynchronous and are used only for displayed prices.
- Paystack checkout and billing remain in NGN.
- No database migration or SQL is required.

## Deployment
Replace the project files with this release and redeploy on Railway. After deployment, test `/become-an-employer`, navigate away and back to it, and switch monthly/annual billing.
