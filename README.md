# Explain Mode — portfolio of Md. Musa Islam Fahad

A portfolio where visitors can switch on **Explain** and see the evidence behind each claim.

## Run
    npm install
    npm run dev      # http://localhost:3000

Deploy by pushing to GitHub and importing the repository in Vercel. No environment variables are needed.

## Update
All text, links and numbers are in `src/content.ts`. The FlyRank experiment is in `src/components/Guard.tsx`.

Evidence levels: `open` (a visitor can check it), `measured` (a number with its test conditions), `stated` (your own account).
