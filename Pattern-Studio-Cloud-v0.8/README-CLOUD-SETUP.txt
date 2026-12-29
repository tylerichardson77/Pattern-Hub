PATTERN STUDIO CLOUD EDITION v0.8

WHAT'S NEW
- Supabase email/password registration and sign-in.
- Save the current drafting workspace as a private cloud project.
- Load the most recently saved cloud project.
- Existing drafting, PDF/print, SVG export, and PWA shell are retained.

PUBLISHING
1. In your GitHub repository, upload the CONTENTS of this folder to the repository root.
2. Keep the icons folder intact.
3. Replace index.html, manifest.webmanifest, sw.js, and README files when prompted.
4. Add cloud.js to the repository root.
5. Commit changes to main. GitHub Pages will publish the update.

SUPABASE
- Uses the project URL and publishable key supplied by the owner.
- Uses the existing public.projects table and its row-level security policy.
- Never add a Supabase secret/service_role key to this website.
- Email confirmation may be required by the Supabase Auth settings.

IMPORTANT
- Cloud saves are manual in this first connected build. Click "Save project to cloud"
  after drafting changes. "Load latest cloud project" retrieves the newest saved copy.
- This first integration does not yet automatically merge simultaneous edits or
  synchronize changes while offline. The existing local app remains usable.
- Pattern drafting geometry is still a prototype and needs toile/fit validation.


CACHE UPDATE NOTE
- This package increments the service-worker cache to v2 so browsers can replace
  the previously cached v0.7 app shell after deployment.
- The visible app version label is v0.8.
- After publishing, close the installed app completely and reopen it while online.
  If needed, clear the website data for this site in Safari/browser settings.
