import "./App.css";
import { useState, useMemo } from "react";

export default function App() {
  const videos = useMemo(() => generateVideos(24), []);

  const [iframeSrc, setIframeSrc] = useState(
    "https://www.youtube.com/embed/dQw4w9WgXcQ"
  );

  const [video, setVideo] = useState({
    title: "Embedded Content",
    channel: "External Source",
    description: "Playing content from an iframe URL",
  });

  const [searchValue, setSearchValue] = useState("");

  function handleSearch() {
    if (!searchValue.trim()) return;

    setIframeSrc(searchValue.trim());

    setVideo({
      title: "Different types of milks",
      channel: "SodiePoppi",
      description: "2025 was the year everything finally caught up. In Part 2 of Amberlynn Reid’s 2025 recap, we move deeper into the chaos. From content removals to lawsuits to monetization issues. What started as another year online quickly turned into consequences, contradictions, and moments that reshaped how her audience, and the platform, responded. This video continues the timeline where Part 1 left off, breaking down the key moments, claims, and outcomes that defined the second half of 2025, with context, receipts, and commentary along the way."
    });

    setSearchValue("");
  }

  function handleSignIn() {
  setIframeSrc("https://www.youtube.com/embed/VGXTcXIY_ss");

    setVideo({
      title: "MILK SODA? (5 Weird Stuff Online Part 23)",
      channel: "PewDiePie",
      description: `Thank you Loot Crate for sponsoring this video
        http://www.lootcrate.com/pewds
        Save 10% with code Pewds
        Click Here To Become A Bro! ► http://bit.ly/JoinBroArmy
        Trade your CS:GO Skins on G2A.COM! https://www.g2a.com/?g=15`,
    });
}


  return (
    <div className="min-h-screen bg-base-100">
      <Navbar
        searchValue={searchValue}
        setSearchValue={setSearchValue}
        onSearch={handleSearch}
        onSignIn={handleSignIn}
      />


      <div className="grid grid-cols-12 gap-4 p-4">
        <div className="col-span-12 lg:col-span-8">
          <VideoPlayer src={iframeSrc} />
          <VideoInfo video={video} />
          <Comments />
        </div>

        <div className="col-span-12 lg:col-span-4 lg:row-span-2">
          <Sidebar videos={videos} />
        </div>
      </div>
    </div>
  );
}

/* ---------------- NAVBAR ---------------- */
function Navbar({ searchValue, setSearchValue, onSearch, onSignIn }) {
  return (
    <div className="navbar bg-base-100 shadow">
      <div className="navbar-start">
        <button className="btn btn-ghost btn-circle text-xl">☰</button>
        <span className="ml-2 text-xl font-bold text-error">Youtube</span>
      </div>

      <div className="navbar-center w-1/2 hidden md:flex gap-2">
        <input
          className="input input-bordered w-full"
          placeholder="Search"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && onSearch()}
        />
        <button className="btn btn-outline" onClick={onSearch}>
          Search
        </button>
      </div>

      <div className="navbar-end">
        <button
          className="btn btn-outline btn-sm"
          onClick={onSignIn}
        >
          Sign in
        </button>
      </div>
    </div>
  );
}

/* ---------------- VIDEO PLAYER ---------------- */
function VideoPlayer({ src }) {
  return (
    <div className="card bg-base-200 shadow">
      <div className="aspect-video rounded overflow-hidden">
        <iframe
          key={src}
          className="w-full h-full"
          src={src}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </div>
  );
}

/* ---------------- VIDEO INFO ---------------- */
function VideoInfo({ video }) {
  return (
    <div className="mt-4 space-y-3">
      <h1 className="text-xl font-bold">{video.title}</h1>

      <div className="flex flex-wrap justify-between items-center gap-3">
        <div className="flex items-center gap-3">
          <Avatar />
          <div>
            <p className="font-semibold">{video.channel}</p>
            <p className="text-sm text-gray-500">
              {rand(900) + 100}K subscribers
            </p>
          </div>
          <button className="btn btn-error btn-sm">Subscribe</button>
        </div>

        <div className="flex gap-2">
          <button className="btn btn-outline btn-sm">👍 {rand(90)}K</button>
          <button className="btn btn-outline btn-sm">👎</button>
          <button className="btn btn-outline btn-sm">Share</button>
        </div>
      </div>

      <div className="card bg-base-200 p-4">
        <p className="text-sm">{video.description}</p>
      </div>
    </div>
  );
}

/* ---------------- SIDEBAR ---------------- */
function Sidebar({ videos }) {
  return (
    <div className="space-y-3">
      {videos.map((v, i) => (
        <div key={i} className="card card-side bg-base-100 shadow">
          <figure className="w-40 h-24">
            <img
              src={v.thumbnail}
              alt={v.title}
              className="w-full h-full object-cover rounded"
            />
          </figure>

          <div className="card-body p-3">
            <h2 className="card-title text-sm line-clamp-2">{v.title}</h2>
            <p className="text-xs text-gray-500">{v.channel}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ---------------- COMMENTS ---------------- */
function Comments() {
  const comments = useMemo(() => generateComments(412), []);

  return (
    <div className="mt-2">
      <h2 className="text-lg font-bold mb-4">
        {comments.length} Comments
      </h2>

      <div className="flex gap-3 mb-6">
        <Avatar />
        <input
          className="input input-bordered w-full"
          placeholder="Add a comment..."
        />
      </div>

      <div className="space-y-5 pr-2">
        {comments.map((c, i) => (
          <div key={i} className="flex gap-3">
            <div>
              <div className="flex items-center gap-2">
                <Avatar />
                <p className="font-semibold ml-2">{c.user}</p>
                <span className="text-xs text-gray-500">{c.time}</span>
              </div>
              <p className="text-sm mt-1 ml-14">{c.text}</p>
              <div className="flex gap-2 mt-2 ml-14">
                <button className="btn btn-ghost btn-xs">👍</button>
                <button className="btn btn-ghost btn-xs">👎</button>
                <button className="btn btn-ghost btn-xs">Reply</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- HELPERS ---------------- */
function Avatar() {
  const colors = ["bg-primary", "bg-secondary", "bg-accent", "bg-neutral"];
  return (
    <div className="avatar">
      <div
        className={`w-10 rounded-full ${
          colors[rand(colors.length)]
        } text-neutral-content flex items-center justify-center font-bold`}
      >
        {randomLetter()}
      </div>
    </div>
  );
}

function generateVideos(count) {
  const titles = [
    "I Tried Living Without My Phone for a Week",
    "The Most Beautiful Places on Earth",
    "Trying Viral Food Hacks",
    "This Song Is Everywhere Right Now",
    "A Day in the Life of a Pilot",
  ];

  const channels = ["Daily Vibes", "WanderHub", "Fresh Finds"];

  return Array.from({ length: count }).map((_, i) => ({
    title: titles[rand(titles.length)],
    channel: channels[rand(channels.length)],
    thumbnail: `https://picsum.photos/seed/${i}/320/180`,
  }));
}

function generateComments(count) {
  const pool = [
    "This was so relaxing to watch",
    "Why did I watch this twice",
    "Instant subscribe",
    "GUYS! My Soberversary is the 11th of May, so be sure you don't get married on that day!!!!",
    `"I'd rather have my sanity."

    Now she's going to the LCU. 🤣 `,
    "She's different, y'all. Her teeth fall out because she brushes TOO much. Her veins are dainty and aren't buried under massive layers of fat. Her cat didn't run away, she EXPLORED too hard.",
    "If amber can’t even do a live stream twice a week for her members only she wont survive doing lolcows live everyday, especially if everyone caller her out on her bs",
    "The Doordash texts are soooo funny. I'll never understand her need to convince internet strangers that other strangers find her attractive.",
    "She always gives away how little human contact she has when she tries to tell us about conversations she's had (with strangers, door dash drivers, etc) .... she is completely unaware that people don't talk like that!😂",
    "2 and a half hours?! Stoked...but will have to watch in parts as i can only take so much of amber at a time",
    "Maybe the LCU people will convince Emily to share the rage video",
    "I perfectly synced with her for “the cold bree hee hee heeze” and cracked myself up",
    "She is a 12 year old lying about how many people are so in love with her. Unbelievable 😆",
    "a soft and gentle 2hrs and 30mins??? love u apathetic ❤",
    "… I need to start watching history documentaries and reading books again 😂 the way I knew her history well enough to call bs and picture the clips that would prove her lies in the lolcow live meltdowns… my poor brain",
    `“‘What was that thing in the background last time?’ 🤔 that THING? 🤨 I have no idea 😮 there wasn’t a THING behind me.”
    “I’m pretty sure u can say kitten on here 🤷‍♀️”
    “‘Wherefore art thou Romeo’ I used to say that all the time 😂”
    I hate when she plays DUMB`,
    "But doesn’t Amber defend ppl who are attracted to minors bc they’re different just like her & they can’t help how they feel?! SMDH. 😡😳🙄",
    "I really can't state strongly enough how much I loathe her childish tears to garner sympathy. She 💯 knows Rarity isn't going to be found, she didn't even wait 6 to 8 months. A year would have maybe been decent before replacing Rarity. She always pulls out the tears like a toddler demanding her own way. She is already pulling that crap on the short bus 🚌. When being called out for the abvser she is. FFS she is 35 suck it up and grow up. She doesn't deserve pets.",
    "Not a weight loss channel, but a lying, gaslighting, narcissistic person who keeps getting away with it all.   And now she claims that none of us can make up our own minds about her, because we only know what reaction channels show.  No Darling, many of us have watched it all and know who you are!",
    "Imagine the hell it must be to be Amber’s mother. You feel guilty cuz you birthed an eternal toddler who is also narcissistic, smug, selfish, and helpless…while trying to maintain recovery from addiction. Her mom is also cool and likable, and Amber is just so embarrassing.",
    "I'm so excited for the next month. Big Al is going to be set straight. None of the LolCow panelists are going to compliment her, ask her out, tell her she is beautiful and ask for her number, ask her what her lip color is or what her favorite color is--they are going to rip her to shreds!",
  ];

  return Array.from({ length: count }).map(() => ({
    user: `User${rand(9999)}`,
    text: pool[rand(pool.length)],
    time: randomTime(),
  }));
}

function rand(max) {
  return Math.floor(Math.random() * max);
}

function randomLetter() {
  return "ABCDEFGHIJKLMNOPQRSTUVWXYZ"[rand(26)];
}

function randomTime() {
  const times = ["1 hour ago", "1 day ago", "1 week ago"];
  return times[rand(times.length)];
}


