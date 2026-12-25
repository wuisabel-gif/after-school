# AFTER SCHOOL

An English, single-player anime styling game inspired by romantic and punk fashion magazines. Original generated character, dressing-room and wardrobe art.

## Play
Pick from nine coordinated outfits, with Punk and Romantic wardrobe filters. Change lipstick, blush, eyeliner, hairstyle, hair color and boot finish. Mix six necklaces with three earring styles and three bracelets. Choose Relaxed, Hand on hip or Weight shift, then select Neutral, Soft gaze, Eyes closed or Smile for the character's face. Both characters are animated like paper puppets: they breathe, blink, shift their weight and turn their heads toward your pointer, while hair and hems swing and settle after every change. New outfits sweep on from head to toe, and the two trade places when you switch between them (all paused for reduced-motion users). Style two characters, Nana and Hachi: switch between them at the top of the stage or tap the one standing behind, and each keeps her own look. Hachi has her own illustrated face in every hairstyle and expression. Play the Story, a five-chapter homage to Ai Yazawa's NANA: style both Nanas from the snowy train to Tokyo, through apartment 707 and Blast's first live, to a night when Trapnest is in town. Earning four stars on each scene unlocks the next chapter. Follow one of five optional styling briefs; the stage note shows your stars live as you style, and completed briefs are remembered. One brief is highlighted as today's, and finishing briefs on consecutive days builds a streak. Undo and redo (Cmd/Ctrl+Z and Shift+Z) or randomize, save up to 12 looks in your browser, download styled portraits, or copy a share link that opens any look in another browser.

This edition uses complete outfit sprites, rather than freely mixing every top and bottom. Hair controls offer a tousled bob, long waves, high ponytail and twin braids, each with four colors. Punk looks offer three platform-boot finishes; romantic looks have coordinated shoes. Makeup, hair, jewelry, pose and facial expression are reflected in the close-up, saved look and downloaded portrait.

**日本語:** The whole game is available in Japanese. Use the 日本語 / EN button in the header, or open the game with `?lang=ja`. Your choice is remembered.

**Voices:** Story chapters are narrated, and Nana and Hachi each say a line when you switch to them or earn four stars, in English or Japanese. The 🔊 button mutes them. Lines are prerecorded with macOS voices; regenerate them with `node scripts/make-voices.mjs`. For natural-sounding voices, run `node scripts/make-voices.mjs --export` to get `scripts/voice-lines.csv` (every line, speaker and file name), generate the audio with a voice service such as ElevenLabs, save each file under the name in the `file` column, then run `node scripts/make-voices.mjs --import <folder>`. The game picks the new files up without code changes.

**Play together:** Choose Play together on the stage, pick Nana or Hachi, and send the invite link. Each friend styles one Nana, sees the other change live, sends quick cheers, and speaks her own lines in the scenes. The chapter's lead follows its brief and the other Nana gets her own; eight stars between you play the ending. The two browsers connect directly (WebRTC). The free public PeerJS server introduces them and a Google STUN server helps them find each other; no looks or messages pass through either, and there is no chat or account. Your own saved looks come back when you leave. Very strict networks may block the direct link.

**Story scenes:** Each chapter plays on its own moving set: the night train, room 707, Blast's basement club, a street at dusk and the Trapnest arena, all painted in code. Nana and Hachi walk in wearing the looks you gave them, talk in voiced lines, and you choose how to reply; your choice changes the ending. The camera leans toward whoever is speaking. Four stars plays the ending as a scene, and finished chapters can be watched again. Press Skip or Escape to jump straight to styling.

**Record your look:** In the save dialog, Record video captures six seconds of your styled character on the set, with her voice line, and downloads it (MP4 where the browser supports it, otherwise WebM).

## Run
Serve `dist/` with any static server, for example `python3 -m http.server 5174 --directory dist`. No build, API key, backend or account is required by the game. Hosting access may depend on the site's sharing settings. Saved data stays in localStorage; clearing browser data removes the album.

## Structure
- `dist/index.html`: semantic app layout
- `dist/style.css`: responsive editorial design
- `dist/app.js`: controls, challenges, undo and saved-look storage
- `dist/art.js`: generated sprite atlas rendering and makeup compositing
- `dist/sets.js`: the five animated story locations
- `dist/duo.js`: the two-player room and the checks on everything a friend's browser sends
- `dist/fx.js`: particles for ambience, outfit changes, stars and cutscene weather
- `dist/puppet.js`: WebGL shader that bends the finished sprite for idle motion, swing and outfit transitions
- `dist/assets/`: original generated production artwork

External fonts are optional; Georgia and system sans-serif fallbacks are supplied. No analytics or uploaded photos.

## Play online

[Play AFTER SCHOOL](https://wuisabel-gif.github.io/after-school/)

![AFTER SCHOOL studio](docs/studio.png)

## More screenshots

### Punk styling and makeup

![Leather jacket look with makeup controls](docs/punk-studio.png)

### Romantic wardrobe and hairstyles

![Floral outfit with long waves and the weight-shift pose](docs/romantic-studio.png)

### Jewelry collection

![Necklace choices alongside the styled character](docs/jewelry-studio.png)

### Styling challenges

![The three optional styling briefs](docs/styling-challenges.png)

### On your phone

<img src="docs/mobile-studio.png" alt="AFTER SCHOOL studio on a phone" width="390">

## Deployment

GitHub Actions publishes `dist/` to GitHub Pages after every push to `main`. All asset and module paths are relative, so the game runs under the repository's Pages path. There are no server-side services or secrets.

## Fan homage

The Story mode is an unofficial fan tribute to *NANA* by Ai Yazawa. It is not affiliated with or endorsed by the creator or publishers. All text and artwork here are original.
