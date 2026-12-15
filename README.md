# QCM practice (static version)

Static copy of the LocalSite quizzes, for GitHub Pages. No server, no database:
the player name and scores are saved in each visitor's browser (localStorage).

- `index.html` home page with "My scores"
- `materials-qcm/` 10 Materials Science QCMs (+ `pages/` slide images)
- `_shared/theme.css` shared design (ENSAM purple/orange, animations), `_shared/player.js` name + scores
- `calendar/` ENSAM timetable; `calendar/feed.ics` is refreshed every 3 h by `.github/workflows/refresh-calendar.yml` (feed URL in the LISE_FEED_URL secret)
- `.nojekyll` keeps GitHub Pages from hiding the `_shared/` folder
