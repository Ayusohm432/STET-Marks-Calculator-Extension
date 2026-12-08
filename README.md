# STET Marks Sidebar
 
An unofficial Chrome/Edge extension that calculates your score from the Bihar STET answer key page open in your browser.
 
> Not affiliated with or endorsed by the Bihar School Examination Board (BSEB). Scores are estimates, not official results.
 
## Features
 
- Score, percentage and right, wrong and blank counts
- Split for Q1–100 and Q101 onwards
- Category cut-off check
- Sidebar with filters, question links and a "Next wrong" button
- Color-marked answer key
- Score card (PNG) with student details
- Marked answer key (PDF, through the print dialog)
 
## Installation
 
1. Download and extract the extension files into a folder.
2. Open `chrome://extensions` or `edge://extensions`.
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select the folder containing `manifest.json`.
 
## Usage
 
1. Sign in and open your answer key.
2. Wait for all questions to load.
3. Click the extension icon.
4. Enter your roll or application number and category before downloading.
5. For the PDF, choose **Save as PDF** and turn on **Background graphics**.
 
## Scoring
 
Each correct answer gets 1 mark, with no negative marking. Dropped or bonus questions in a revised key may need a manual check.
 
Cut-offs used: General 50%, BC 45.5%, EBC 42.5%, SC/ST/PwD/Women 40%. These come from unofficial online sources, so confirm them with the BSEB notification.
 
## Files
 
| File | Purpose |
|---|---|
| `manifest.json` | Extension configuration |
| `bg.js` | Handles the icon click |
| `content.js` | Scoring, sidebar and downloads |
| `style.css` | Page, sidebar and print styles |
| `icon*.png` | Extension icons |
 
## Limitations
 
The extension depends on the answer key page's table layout. If the website changes, it may stop working or count incorrectly. Compare a few answers by hand.
 
## Privacy
 
Data is processed in your browser and is not sent anywhere by the extension. See [PRIVACY.md](PRIVACY.md).
 
