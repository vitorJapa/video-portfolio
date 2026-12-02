// Edit your video list here.
// type: "long" for regular videos, "short" for Shorts (vertical format)
// youtubeId: the YouTube video ID (the part after "v=" or "youtu.be/")
//   Ex: https://www.youtube.com/watch?v=dQw4w9WgXcQ  -> id is "dQw4w9WgXcQ"
//   Ex: https://youtu.be/dQw4w9WgXcQ                  -> id is "dQw4w9WgXcQ"
//   Ex: https://www.youtube.com/shorts/dQw4w9WgXcQ     -> id is "dQw4w9WgXcQ"
// Self-hosted video (downloaded into the "videos" folder):
//   file: "videos/NAME.mp4", poster: "videos/NAME.jpg"  (no youtubeId needed)
// TikTok: platform: "tiktok", videoId: "the number in the TikTok link"
//   poster: "videos/NAME.jpg" -> cover image shown on the card
// embed: false -> use this if the video can't play inside the site
//   (embedding disabled on YouTube); clicking it opens YouTube in a new tab

const VIDEOS = [
  {
    title: "Long Video",
    youtubeId: "Lb0WUAjaG4g",
    embed: false, // embedding is disabled on YouTube, so it opens in a new tab
    type: "long",
    description: "Talking head video with fast pace, good hook and precise cuts."
  },
  {
    title: "Long Video",
    youtubeId: "KeV8fSbF9UE",
    embed: false, // embedding is disabled on YouTube, so it opens in a new tab
    type: "long",
    description: "Vlog-style edit covering the best spots to watch soccer games in Vancouver — fast cuts, dynamic captions, and a 20-30s hook to keep viewers hooked from the start."
  },
  {
    title: "Long Video",
    youtubeId: "H2Z0A2zjZ0M",
    type: "long",
    embed: false, // embedding is disabled on YouTube, so it opens in a new tab
    description: "Travel vlog through Kamloops and Lac Le Jeune — cinematic shots, smooth pacing and storytelling that makes the viewer feel the trip."
  },
  {
    title: "Short",
    youtubeId: "7B5qzAltKA8",
    type: "short",
    description: "Cinematic short covering the World Cup opening ceremony — bold captions and viral hook to grab attention in the first 3 seconds."
  },
  {
    title: "Short",
    youtubeId: "15pMutfWFtg",
    type: "short",
    description: "Talking Head video, with atenttion grabbing captions, fast pace and precise cuts."
  },
  {
    title: "Short",
    youtubeId: "RrWmsH3Q41o",
    embed: false, // embedding is disabled on YouTube, so it opens in a new tab
    type: "short",
    description: "Talking-head short with animated captions and split-screen to simplify information and keep viewers watching."
  },
  {
    title: "Short",
    youtubeId: "gkIyc_bDhDQ",
    type: "short",
    description: "Fast-paced soccer highlight edit with dynamic captions, color correction and sound effects to maximize engagement."
  },
  {
    title: "TikTok",
    platform: "tiktok",
    videoId: "7672487777254034709",
    poster: "videos/tiktok-7672487777254034709.jpg",
    type: "short",
    description: "AI-powered edit recreating an iconic soccer moment — blending real match footage with AI to bring a legendary play back to life."
  },
  {
    title: "Reel",
    file: "videos/DbybYe2pj6S.mp4",
    poster: "videos/DbybYe2pj6S.jpg",
    type: "short",
    description: "Slow-motion effect breakdown — speed ramping and clean captions that make a simple moment feel cinematic."
  },
  {
    title: "Reel",
    file: "videos/DbgOjHVKKJE.mp4",
    poster: "videos/DbgOjHVKKJE.jpg",
    type: "short",
    description: "Meme edit: a lightning strike can't wake him up, but a bag of chips does. Comedic timing and well-placed cuts make the punchline land."
  },
  {
    title: "Reel",
    file: "videos/DY5W5B5qbGr.mp4",
    poster: "videos/DY5W5B5qbGr.jpg",
    type: "short",
    description: "Mortal Kombat-inspired meme: Caleb picks the champion in the ultimate toy fight, with fighting-game scoreboards, a tournament bracket and epic \"FIGHT!\" and \"YOU WIN!\" moments."
  },
  {
    title: "TikTok",
    platform: "tiktok",
    videoId: "7652221320582663432",
    poster: "videos/tiktok-7652221320582663432.jpg",
    type: "short",
    description: "TikTok edit with strong hook, on-screen text, and fast cuts built for the For You Page algorithm."
  }
];
