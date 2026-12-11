# GPA Calculator

A small web app with a complete GitHub Actions CI/CD pipeline.

**Live site:** add your Vercel URL here

## Pipeline

Every push to `main` runs three jobs in order. If one fails, the next ones do not run.

1. **Test** runs the automated tests.
2. **Build** creates the website files and uploads them as the `site` artifact.
3. **Deploy** downloads the artifact, deploys it to Vercel, and checks that the live site serves this commit.

Pull requests run Test and Build only. The workflow is in `.github/workflows/ci-cd.yml`.

## Run it locally

Requires Node.js 24.

```bash
npm ci
npm run dev      # open http://localhost:5173
npm test
npm run build
npm run preview  # open http://localhost:4173
```

## Deployment settings

In **Settings > Secrets and variables > Actions**:

| Type | Name |
| --- | --- |
| Secret | `VERCEL_TOKEN` |
| Secret | `VERCEL_ORG_ID` |
| Secret | `VERCEL_PROJECT_ID` |
| Variable | `LIVE_URL` |
