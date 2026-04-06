# MANGAUD Age Calculator

A modern, responsive age calculator web app with bilingual UI (English and Hindi), live age updates, generation insights, and speech output.

## Highlights

- Dynamic age calculation in:
  - Years, months, days, hours, minutes, seconds, milliseconds
- Total lived time metrics:
  - Total months, weeks, days, hours, minutes, seconds
- Bilingual interface:
  - English and Hindi
- Smart identity insights:
  - Age stage (Child, Teenager, Adult, Senior)
  - Generation (Gen Alpha, Gen Z, Millennial, Gen X, etc.)
- Voice output:
  - Speaks age summary in selected language
  - Language-aware voice selection (Hindi/English)
- Mobile + desktop responsive GUI
- Skeleton loading screen for better UX

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript (no framework)
- Web Speech API (SpeechSynthesis)

## Project Structure

- index.html: App layout and content
- style.css: Full visual design and responsive styles
- script.js: Core logic (calculation, i18n, voice, generation mapping)

## Run Locally

1. Clone the repository.
2. Open the project folder.
3. Open index.html in your browser.

Optional (recommended): use a local server for consistent browser behavior.

## Language Support

- English
- Hindi

Changing language updates:

- UI labels and headings
- Hints and messages
- Error text
- Voice narration language

## Voice Notes

Voice output depends on voices available in your browser/OS.

- Hindi mode requests Hindi voice where available
- English mode requests English voice
- If exact voice is not available, browser fallback is used

## Browser Compatibility

Best experience on latest:

- Google Chrome
- Microsoft Edge
- Brave

Some features (like voice and date picker behavior) can vary by browser and OS.

## Author

Developed by MANGAUD

GitHub: https://github.com/mangalam-gaud

## License

This project is licensed under the MIT License.
See the LICENSE file for details.
