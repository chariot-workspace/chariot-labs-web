# Chariot Labs website

Source for [chariotlabs.in](https://chariotlabs.in), built with React, Vite and Tailwind CSS.

```bash
npm install
npm run dev      # local development
npm run lint
npm run build    # output in dist/
npm run deploy   # build and publish to Cloudflare Pages
```

## Contact form

The form posts to `functions/api/contact.js`, which emails `admin@chariotlabs.in` through [Resend](https://resend.com). Before it can send:

1. Verify `chariotlabs.in` as a domain in Resend.
2. Add the API key to Cloudflare: `npx wrangler pages secret put RESEND_API_KEY --project-name=chariot-labs-web`
3. Deploy.

`npm run dev` does not run the function. To test it locally, put `RESEND_API_KEY=...` in `.dev.vars` (never commit it), then run `npm run build` and `npx wrangler pages dev dist`.
