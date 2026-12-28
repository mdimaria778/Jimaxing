# Working on this project

- The owner wants every finished change pushed straight to `main`, not left on a separate branch or in a pull request.
- After `main`, push the same commit to `gh-pages`, which the live app is served from. Keep the two identical, and never force-push either.
- Raise the cache number (`gym-log-N`) in `sw.js` whenever an app file changes, or phones keep the old version.
