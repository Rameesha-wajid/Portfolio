# Rameesha Wajid — Portfolio

A responsive personal portfolio built with plain HTML, CSS and JavaScript.

## Run locally
1. Extract the project folder.
2. Open `index.html` in a browser. (For the best development experience, use VS Code with Live Server.)
3. Update the profile avatar and project media in the `assets` folder.

## Project galleries
Click a project picture on the page to open its gallery of pictures and videos. The files live in `assets/projects/` and are listed in the `galleries` object at the bottom of `script.js`. To add a picture or video, put the file in the project folder and add one line with its file name and caption.

- `careconnect/` 2 pictures
- `aidflow/` 4 pictures and 1 video
- `emotion-detection/` 1 picture
- `travel-booking/` 1 picture and 1 video
- `smart-day-planner/` 16 pictures
- `onlineBus/` 13 pictures

GitHub rejects files over 100 MB. Keep each video under that size.

## GitHub upload
Open PowerShell in this folder and run:

```powershell
git init
git add index.html style.css script.js assets README.md
git commit -m "Finalize personal portfolio"
git branch -M main
git remote add origin https://github.com/Rameesha-wajid/my-portfolio.git
git push -u origin main