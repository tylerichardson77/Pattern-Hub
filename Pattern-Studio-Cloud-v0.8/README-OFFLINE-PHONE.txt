PATTERN STUDIO - DESKTOP + PHONE PWA PACKAGE

This version is prepared as an installable Progressive Web App (PWA).
It includes:
- A web app manifest and app icons
- A service worker that caches the app shell for offline reopening
- A responsive phone layout that keeps the garment library, drafting canvas,
  piece editor, and sewing guide available on small screens

IMPORTANT INSTALLATION NOTES
1. A PWA must first be served from an HTTPS website (or localhost). Opening
   index.html directly as a file will NOT enable phone installation or the
   service worker. This is a browser security requirement.
2. Publish the contents of this folder to a static HTTPS host. A free static
   hosting tier can be used. Then open that HTTPS address on the desktop and
   phone and choose Install app / Add to Home Screen in the browser menu.
3. After the first successful load while online, the app shell is cached and
   the application can reopen offline. Printing may depend on the device's
   installed print/PDF support.
4. This package does NOT yet synchronize projects automatically between
   devices. Projects remain local to each browser unless exported and moved
   manually. True automatic cross-device sync requires a secure cloud database
   and user accounts or another shared storage service.

The pattern drafting geometry remains a prototype and requires toile and fit
validation before cutting final fabric.
