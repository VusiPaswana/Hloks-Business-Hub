Hloks Business Hub — Wix Astro build runner
This is a GitHub Actions build-runner add-on, not a completed website or a production build.
It gives the existing repository a network-enabled GitHub runner that can install npm packages
and run the Wix Astro build.
Important current status
The existing Wix site is still live at:
https://headless-otnthqrofhr-paswanavc-1409.wix-site-host.com/
This kit does not change or publish that site. The recovered Code Store project was plain
HTML/CSS/JavaScript and did not contain an Astro project manifest, Astro configuration, or
Wix Astro build output. The current execution environment could not reach npmjs.org, so the
Astro conversion/build could not be completed here.
Add this runner to the existing project
Download and extract this ZIP.
In the existing Hloks Business Hub source repository, copy
`.github/workflows/wix-build.yml` into the same path.
Do not replace the existing site files or `wix.config.json`.
The repository still needs to be converted to a Wix-managed Astro project. In particular,
it needs a valid `package.json`, `astro.config.mjs`, Astro page source, the Wix Astro
integration and Wix hosting adapter, plus the existing Hub pages/assets migrated into
Astro (or retained under `public/` where appropriate).
Commit and push to the `main` branch. GitHub Actions will run automatically, or you can
start it from the repository's Actions tab using Build Hloks Business Hub for Wix.
If the build succeeds, download the artifact named
`hloks-business-hub-wix-build` from that workflow run and upload it in this chat.
What the workflow does
Runs on GitHub's hosted Ubuntu runner with Node.js 22.
Installs dependencies using `npm ci` when a lockfile exists, otherwise `npm install`.
Runs `npx astro build`.
Checks for both `dist/` and `.wix/build-metadata.json`.
Packages those two Wix deployment inputs as `hloks-wix-build.zip`.
What it does not do
It does not deploy or publish to Wix.
It does not contain Wix credentials or request secrets.
It does not configure tenant isolation, payments, or SaaS modules.
It does not replace the current live website.
After you upload the successful build artifact here, I can continue with the Wix upload/release
against the existing site, using the existing Code Store revision as the concurrency guard.
The release will replace the live frontend at the same URL, so it will only be done after the
build is verified and you explicitly confirm the release.
GitHub repository
The repository URL has not yet been supplied, so this runner has not been installed into GitHub.
