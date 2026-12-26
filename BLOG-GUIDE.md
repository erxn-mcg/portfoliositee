# Publish on erinmerylstudy.com

The website uses GitHub Pages' built-in Jekyll build. The Writing and Library pages, search, SEO metadata, sitemap and RSS automatically update from files.

## Add writing
Copy `_templates/note.html` into `_notes/my-article.html`. Edit its front matter and body. Use a unique descriptive slug; keep it unchanged after sharing. Optional cover images go in `images/notes/`. A note appears at `/blog/my-article/`. 

## Add a video
Copy `_templates/video.md` into `_videos/my-video.md`, then fill in the title, date, topic, excerpt, YouTube video ID and duration. Add chapters, sources and further reading as applicable. Use accurate titles and DOI links. Never label a source as referenced if it wasn't used. A video appears at `/library/my-video/`.

For each video, put the permanent companion link in its description. If you have a transcript or additional notes, add them below the closing front matter separator.

## Hero portrait
The hero image is currently `images/erin-portrait.jpg`. Upload the preferred original image to `images/erin-hero.webp` and update the hero image path, dimensions and any desired CSS crop in `index.html`. Preserve the original photo.

## Search Console
Verify the domain through Google Search Console and submit `https://erinmerylstudy.com/sitemap.xml` and `https://erinmerylstudy.com/video-sitemap.xml`.
