# Your website: a simple guide

This is the guide for **小光芒心靈見證** (www.sunbeamspirit.com).
The English site Gospel Attract works exactly the same way.

**簡單說明：** 您不用打任何指令。在 `C:\Sunbeams\sunbeam-chinese` 資料夾打開 Claude，用自己的話說您想做甚麼，例如「請加一篇新文章，題目是……，內容是……」。Claude 會先準備好、給您看，等您說「publish」（發佈）才會放上網站。出了問題可以說「取消上一次發佈」。您的文字會原封不動，繁體和簡體都照您寫的樣子。請不要在對話中輸入任何密碼。

## The short version

You do not need to type any commands. Open Claude (the Code tab) in the folder
`C:\Sunbeams\sunbeam-chinese` and say what you want in your own words. For example:

- "Please add a new article. The title is … Here is the text: …"
- "Add this sermon. The speaker is … The recording is in my Downloads folder: talk.mp3"
- "Make a photo gallery called 'Spring 2027' with the photos in Pictures\Spring."
- "Show me how it looks."
- "Publish it."
- "Something is wrong with the last change. Please undo it."

Claude does the work, shows you what will change, and **waits for you** before anything goes on the internet.

## What happens, step by step

1. **You give Claude the words, photos or recording.**
   Your words are used exactly as you wrote them (Traditional or Simplified, as you wrote it). Nothing is rewritten or corrected
   unless you ask for a specific change.
2. **Claude prepares the page on your computer.** Nothing is online yet.
3. **You look at it.** Claude can open a preview of the website on your computer.
4. **Recordings are uploaded first.** If there is new audio, Claude asks before uploading it
   to the audio storage (Cloudflare).
5. **Claude checks the whole website** (links, photos, counts) and shows you a short list of what will change.
6. **You say "publish".** Only then does Claude send it to GitHub.
   The website updates by itself in about 2 to 5 minutes.

## If something goes wrong

- Say **"undo the last publish"**. Claude shows you what will be undone and waits for you to say **"undo"**.
  The website goes back to how it was before that publish. Nothing is lost: the old version is kept in the history.
- If Claude says "STOPPED", it means a check found a problem and **nothing was sent**. Claude will explain it.

## Good to know

- **Text:** Paste the text in the chat, or give Claude a plain text (.txt) file. Claude keeps your words exactly.
  (From Word: File › Save As › "Plain Text".)
  A blank line starts a new paragraph. Line breaks in poems are kept.
- **Photos:** Any normal phone or camera photo works. They are made smaller for the web, and location data (GPS) is removed.
- **Recordings:** MP3 is best. WAV, WMA and M4A are changed into MP3 automatically.
- **Categories and speakers:** Claude uses the ones you already have. A new category is only made if you agree.
- **Removing an article:** Claude shows you exactly what would be removed and waits for your "yes".

## Safety rules (for you and for Claude)

- **Never type a password or key into the chat.** If a key is needed (for example for audio storage),
  Claude tells you where to type it yourself. It goes in the file `C:\Sunbeams\.env`, which never goes online.
- Do not delete or move the backup file in `C:\Sunbeams` (the big `.tar.gz` file).
- Keep `C:\Sunbeams\work` on your computer: it holds the original recordings and the website's raw material.
- Claude always asks before publishing, uploading, deleting, installing anything, or changing the domain or email.

## Where things are (only if you are curious)

| Folder | What is in it |
|---|---|
| `C:\Sunbeams\sunbeam-chinese` | This website (Chinese) |
| `C:\Sunbeams\sunbeam-english` | The English website |
| `C:\Sunbeams\work\media\chi\audio` | Your Chinese recordings (a copy is online on Cloudflare) |
| `C:\Sunbeams\PROGRESS.md` | Notes on what has been done |
