# QCM practice (static version)

Static copy of the LocalSite quizzes, for GitHub Pages. No server, no database:
the player name and scores are saved in each visitor's browser (localStorage).

- `index.html` home page with "My scores"
- `materials-qcm/` 10 Materials Science QCMs (+ `pages/` slide images)
- `pm-qcm/` 10 Project Management QCMs (+ `pages/` cleaned-up slide photos). Questions live in `tools/pm-qcm/bank*.py`; run `python3 build.py --write` there to regenerate `pm-qcm/qcm-data.js` (`slides.py` straightens and cleans the slide photos)
- `_shared/theme.css` shared design (ENSAM purple/orange, animations), `_shared/player.js` name + scores
- `.nojekyll` keeps GitHub Pages from hiding the `_shared/` folder
