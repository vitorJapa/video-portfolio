// Edit your video list here.
// type: "long" for regular videos, "short" for Shorts (vertical format)
// youtubeId: the YouTube video ID (the part after "v=" or "youtu.be/")
//   Ex: https://www.youtube.com/watch?v=dQw4w9WgXcQ  -> id is "dQw4w9WgXcQ"
//   Ex: https://youtu.be/dQw4w9WgXcQ                  -> id is "dQw4w9WgXcQ"
//   Ex: https://www.youtube.com/shorts/dQw4w9WgXcQ     -> id is "dQw4w9WgXcQ"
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
    title: "Reel",
    platform: "instagram",
    videoId: "DZI6L7yKFD9",
    type: "short",
    description: "Instagram Reel edit — scroll-stopping hook and dynamic pacing to maximize reach and saves."
  },
  {
    title: "Reel",
    platform: "instagram",
    videoId: "DbbchKJynp5",
    type: "short",
    description: "Instagram Reel with a strong opening hook, dynamic captions and fast cuts built to keep viewers watching."
  },
  {
    title: "TikTok",
    platform: "tiktok",
    videoId: "7652221320582663432",
    type: "short",
    description: "TikTok edit with strong hook, on-screen text, and fast cuts built for the For You Page algorithm."
  }
];
