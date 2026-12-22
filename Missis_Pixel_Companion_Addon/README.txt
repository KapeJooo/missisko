MISSIS PIXEL COMPANION — I MISS YOU OS
======================================

INSTALL ON YOUR EXISTING GITHUB WEBSITE
1. Extract this ZIP.
2. Upload js/missis-companion.js into your repository's js/ folder.
3. Upload img/Missis_Pixel_Sprite_Sheet.png into your repository's img/ folder (skip if the identical PNG is already there).
4. Edit your EXISTING index.html. Add this line immediately before </body>:

   <script src="js/missis-companion.js?v=1"></script>

5. Commit your changes and wait for GitHub Pages to deploy, then reload the website.
   If the old page stays cached, use Ctrl+F5. If your existing service worker still
   serves an older index.htm, update its cache version or unregister it in DevTools
   and reload. Do not remove your existing HTML scripts or overwrite your diary/music.

The pet stays behind the desktop icons and app windows. She peeks from the
right edge, waves, walks left, peeks from the left edge, and walks back.
Tap or click her to make her wave and pop a heart. She adjusts her size
to the viewport, stops progressing when the page is hidden, and respects
the device's reduced-motion preference.

STANDALONE LIVE WALLPAPER
Open Missis_Live_Wallpaper.html in a browser to preview the exact animated
sprite against the pink hills. The file is self-contained, and can be imported
into a wallpaper application that supports local HTML wallpapers. No internet
connection is needed. This is not a Windows executable or an always-on-top
desktop pet, and ordinary Windows wallpapers do not run JavaScript.

OPTIONAL CUSTOMIZATION
Before the script tag in index.html, add:
<script>window.MISSIS_PET_CONFIG={size:156,speed:95};</script>
size: preferred square sprite size in CSS px (70–240).
speed: walking speed in CSS pixels per second (35–250).
Use static:true to disable automatic movement.

No third-party resources, no tracking, no audio, no website changes beyond
this little companion. The source photo is not included.
