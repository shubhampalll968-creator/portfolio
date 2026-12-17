/* ===== EDIT THIS FILE TO CHANGE YOUR WEBSITE ===== */

/* Your details */
const SITE={name:"Shubham Pal",role:"AI Video Editor",whatsapp:"https://wa.me/910000000000",email:"you@example.com"};

/* 16:9 showreel at the top. Put your file in the videos folder, e.g. "videos/showreel.mp4". Leave "" to show the placeholder. */
const REEL_SRC="videos/showreel.mp4";

/* Vertical video cards. For each one set src to a file in the videos folder, e.g. src:"videos/clip1.mp4".
   t = title, s = subtitle, cap = caption pill, c = three gradient colors used while src is empty. */
const VIDEOS=[
 {t:"Skincare launch",s:"Product film, 9:16",cap:"Soft key, 85mm",c:["#6a4cff","#241a4d","#0f0c1f"],src:"videos/clip1.mp4"},
 {t:"High Altitude",s:"Travel film, 9:16",cap:"Wide, golden hour",c:["#4fb3a3","#1b4a52","#0c1d22"],src:"videos/clip2.mp4"},
 {t:"Creator intro",s:"Talking head, 9:16",cap:"Handheld, window light",c:["#ffb347","#7a3a22","#1a0d0a"],src:"videos/clip3.mp4"},
 {t:"Book launch",s:"Founder story, 9:16",cap:"Slow push-in",c:["#ff6fa5","#5a2250","#170a18"],src:"videos/clip4.mp4"},
 {t:"Interview cut",s:"Podcast clip, 9:16",cap:"Two-shot, practicals",c:["#5b8cff","#1f3566","#0a1022"],src:"videos/clip5.mp4"},
 {t:"After Hours",s:"Brand film, 9:16",cap:"Low key, laptop glow",c:["#9aa0b8","#2c3040","#0d0f16"],src:"videos/clip6.mp4"},
 {t:"Product explainer",s:"Tech, 9:16",cap:"Medium close-up",c:["#ff7a59","#6b2b2b","#1b0b0b"],src:"videos/clip7.mp4"}
];

/* Tools slide: [name, one-line description]. Colors are in the same order. Logo images live in the logos folder. */
const TOOLS=[["Higgsfield","Video generation and camera control"],["Google Flow","Video generation with Veo"],["ChatGPT","Images, scripts and prompts"],["Claude","Scripts, prompts and story structure"],["HeyGen","Avatars and video translation"],["ElevenLabs","Voice and sound"],["sync.so","Lip sync"],["Gemini","Images and reference research"],["Adobe Firefly","Generative fill and image edits"]];
const TCOL=["#c8f713","#4a86ff","#10a37f","#d97757","#4a4aff","#2a2a33","#7a2cf0","#4285f4","#e41600"];
const LOGO={
 "Higgsfield": "logos/higgsfield.png",
 "Google Flow": "logos/google-flow.png",
 "ChatGPT": "logos/chatgpt.png",
 "Claude": "logos/claude.png",
 "HeyGen": "logos/heygen.png",
 "ElevenLabs": "logos/elevenlabs.png",
 "sync.so": "logos/sync-so.png",
 "Gemini": "logos/gemini.png",
 "Adobe Firefly": "logos/adobe-firefly.png"
};

/* "How a project runs" section: [step number, title, description] */
const PROCESS=[["01","Brief","We agree on the idea, the format and the look before anything is generated."],["02","Script and prompts","Story, shot list and prompts written so every scene stays consistent."],["03","Generate and edit","Shots are generated, picked, cut and graded into one piece."],["04","Sound and delivery","Voice, music and sound design, then exports for every platform."]];
