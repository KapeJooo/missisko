# I Miss You OS
Host on GitHub Pages (upload this folder's contents, Settings > Pages > main / root). Locally: `python -m http.server`.
Edit js/data.js (messages, photos, songs, diary, notifications, Christmas gift). The secret letter is js/letter.js.
Songs: put MP3s in music/ and list them in data.js. Photos: put pictures in photos/ and list them. Regenerate pixel art: `python make_assets.py`.
The secret letter is found by clicking the tiny heart on the green hills. URL options: ?skip, ?open=hug,xmas, ?gift=1.

## Personal Christmas update
- Includes the four supplied memory screenshots and three MP3 tracks.
- My Daily Diary contains four drafted entries; edit `js/data.js` to personalize them.
- The notebook uses the previously approved secret letter and preserves its exact spelling. To replace the notebook with the original long letter later, change the notebook content in `js/gift-update.js` or define a separate letter in `js/letter.js`.
- Christmas Gift is now an interactive bouquet builder with seven flower slots and four ribbon choices. The final card unlocks on December 25; use `?skip&open=xmas&gift=1` for preview.
- Preview locally from the project folder: `python -m http.server 8000`; open http://localhost:8000/?skip
- GitHub Pages: extract this ZIP and upload the contents (not the enclosing folder). Existing files may be replaced. Review personal images and music rights before uploading to a public repository.
- If a browser shows the old version, reload once after the service worker update (or use Ctrl+F5).
