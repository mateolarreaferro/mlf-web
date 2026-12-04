/*
  The REML talk (/reml): Mateo's introduction to the Responsive
  Environments group at the MIT Media Lab. This file is the whole talk. It is
  not a run of slides (he asked for that first and then dropped it,
  2026-12-03): it is one contents screen where everything is in view, and
  each project opens full screen, the way attractor.world/elor works. The
  buckets are the four places of his story, in order (he asked for exactly
  these; grouping by research theme was tried and replaced the same day).
  A bucket lists records. A record is either a project slug from
  content/projects (what opens is the project exactly as the site shows it)
  or a record of the talk's own: a title, a subtitle, and optionally a cover
  and a project to open. To change the talk, edit this list:
  no component needs to know.
*/

export const TITLE = {
  name: "Mateo Larrea",
  line: "MIT Responsive Environments meet and greet", // his words, 2026-12-04; was "MIT Media Lab, Responsive Environments"
};

/** A record written for the talk, not taken from a project file. */
export type OwnRecord = {
  title: string;
  subtitle?: string;
  /** a picture under public/ for the sleeve */
  cover?: string;
  /** a project slug: the record then opens that project */
  project?: string;
  /**
   * A YouTube video for the record: its id, and where to start, in seconds.
   * By default the record shows the cover with a button that opens YouTube
   * at that moment; `embed: true` plays it in the page instead, which only
   * works if the video's owner allows playback on other sites.
   */
  youtube?: { id: string; start?: number; embed?: boolean };
  /** any other page that plays in a frame, e.g. a Google Drive video's /preview link */
  embed?: string;
  /** a video file under public/, played in the page with its own controls and sound */
  video?: string;
};

/** One bucket: a place, when, what it was about, and the records that open under it. */
export type Chapter = { years: string; place: string; about: string; records: (string | OwnRecord)[] };

export const CHAPTERS: Chapter[] = [
  {
    years: "2018-2022",
    place: "Berklee" /* was "Berklee / MIT"; he shortened it, 2026-12-04 */,
    about: "algorithmic composition, psychoacoustics, virtual reality and interactive media",
    // Mateo's own records for this period (2026-12-03, reordered 2026-12-04). He will send what goes
    // inside each; until then a record opens on its title alone.
    records: [
      {
        title: "MARE(A/O)",
        subtitle: "how my music sounded when I arrived",
        cover: "/reml/mareao.jpg", // the video's own thumbnail
// Starts at 0:28, as he asked (2026-12-04). It replaced a first video,
        // HcTpUdM1miQ at 30:45, whose owner settings refused playback on other
        // sites. If a video ever says that, drop `embed` and the record links
        // out to YouTube at the same moment.
        youtube: { id: "_EUvotQ6z_E", start: 28, embed: true },
      },
      {
        // Second, not last: he moved it up on 2026-12-04. The track
        // "Action Potential I" on his SoundCloud, in SoundCloud's own player;
        // the cover is the track's artwork.
        title: "Action Potential",
        subtitle: "how my music sounded when I left",
        cover: "/reml/action-potential.jpg",
        embed:
          "https://w.soundcloud.com/player/?visual=true&url=https%3A%2F%2Fapi.soundcloud.com%2Ftracks%2F1319268214&show_artwork=true&show_comments=false&show_teaser=false&hide_related=true",
      },
      // Third to fifth (2026-12-04): three pieces brought here from Stanford so
      // the talk tells them as Berklee work, his call. They open as the site's
      // own projects, with the project's year left off (page.tsx does that for
      // any record that names a project), since the year would say 2024.
      { title: "Rats & Children", project: "rats-and-children" },
      {
        // Fourth (2026-12-04): his Vimeo video 774857913 ("X_.mp4"), told as
        // algorithmic composition. The cover is the video's own thumbnail.
        title: "Algorithmic Composition",
        cover: "/reml/algorithmic-composition.jpg",
        embed: "https://player.vimeo.com/video/774857913?title=0&byline=0&portrait=0",
      },
      { title: "Sketches", project: "computational-sketches" },
      { title: "HeadWave", project: "headwave" }, // fifth, brought from Stanford the same way
      { title: "Synchronicity", project: "synchronicity" },
      // BPM Lab closes the period (he moved it last on 2026-12-04).
      {
        title: "BPM Lab",
        cover: "/projects/statistical-learning.png",
        // BPM-SMPC-Final.mp4 on his Drive (the lab's SMPC talk, 496 MB, so it
        // is played from Drive and not copied into the repo). The file must
        // stay shared as "anyone with the link" or the frame asks to sign in.
        embed: "https://drive.google.com/file/d/11sk9AwgsQZY3rt0Mm_UXnbrxCGVXLBvS/preview?t=85", // t is seconds: starts at 1:25, as he asked
      },
    ],
  },
  {
    years: "2022-2024",
    place: "Prisms VR",
    about: "experiential learning, multimodal grammars",
    records: [
      {
        // The period opens on this video (2026-12-04): YouTube _V0st2bDMV0,
        // from 0:29 as he asked. It replaced a Vimeo video (815680454 at 1:32)
        // the same day. The cover is the Prisms project's picture, which
        // he asked for in place of the video's thumbnail.
        title: "Prisms VR",
        subtitle: "video",
        cover: "/projects/prisms.png",
        youtube: { id: "_V0st2bDMV0", start: 29, embed: true },
      },
      {
        // Second (2026-12-04): his Vimeo video 1104624892, "Germanium -
        // Multimodal Grammars" (55 s). It took the place of the site's Prisms
        // project card. The cover is the video's own thumbnail.
        title: "Multimodal Grammars",
        subtitle: "Germanium",
        cover: "/reml/multimodal-grammars.jpg",
        embed: "https://player.vimeo.com/video/1104624892?title=0&byline=0&portrait=0",
      },
    ],
  },
  {
    years: "2024-2026",
    place: "Stanford",
    about: "auditory neuroscience, calm technology, tools for creativity",
    // His own list for Stanford (2026-12-04): Periphery, Theo and SacredVis
    // came out, and five videos went in after the EEG studies. Covers are each
    // video's own thumbnail, except three he asked better ones for, cut square
    // from the videos with ffmpeg: Sonic Prompter (1:17, the trajectories),
    // Dr. C (1:33, the sound map) and Hidden Texture (0:21, the singing bowl).
    // Holodeck's is from the local copy in attractor-world (media/elor, 0:36).
    // Vimeo refuses automated access, so DSGL keeps Vimeo's thumbnail.
    records: [
      "eeg-studies",
      {
        // "Sonic Prompter" on his Drive. Like BPM Lab's, the file must stay
        // shared as "anyone with the link".
        title: "Sonic Prompter",
        cover: "/reml/sonic-prompter.jpg",
        embed: "https://drive.google.com/file/d/1cNT6T96CDTAwK0X8E6Q8flKsw-TF1qf8/preview",
      },
      {
        // Vimeo 1145665713, "Satie - Audio Holodeck Prototype"
        title: "Holodeck",
        subtitle: "Satie, audio holodeck prototype",
        cover: "/reml/holodeck.jpg",
        embed: "https://player.vimeo.com/video/1145665713?title=0&byline=0&portrait=0",
      },
      {
        // His promo, DRC-Promo.mp4 (3 min, 4K, 950 MB on his Desktop),
        // re-encoded to 720p for the site: ffmpeg scale=1280:720, libx264
        // CRF 27, AAC 128k, faststart, 12 MB.
        title: "Dr. C",
        subtitle: "human-in-the-loop generative agent",
        cover: "/reml/dr-c.jpg",
        video: "/reml/dr-c-promo.mp4",
      },
      {
        // "TWINS.mp4" on his Drive (88 s), added after Dr. C on 2026-12-04.
        // The file must stay shared as "anyone with the link". The cover is
        // the avatar at 0:19, cut square from the video.
        title: "Twins",
        cover: "/reml/twins.jpg",
        embed: "https://drive.google.com/file/d/1zzdTuWpPHGGaI1hDb4siU9lk7OhAFWHm/preview",
      },
      {
        // A second Twins video (2026-12-04): twin.mp4 from his Desktop, a
        // visitor talking to the twin on its screen (37 s, portrait, 3.5 MB,
        // copied as is with faststart). He asked to "add this video to twin
        // too"; a record plays one thing, so it is its own sleeve next to
        // Twins. The title and subtitle are mine. Cover: the frame at 0:07.
        title: "Twins II",
        subtitle: "a visitor talking to the twin",
        cover: "/reml/twins-room.jpg",
        video: "/reml/twins-room.mp4",
      },
      {
        // Vimeo 1206693894, "SATIE - Intro to Domain-Specific Generative Languages"
        title: "DSGL",
        subtitle: "domain-specific generative languages",
        cover: "/reml/dsgl.jpg",
        embed: "https://player.vimeo.com/video/1206693894?title=0&byline=0&portrait=0",
      },
      {
        // YouTube iljyo47oBtw, "Reperceiving Everyday Sounds with Hidden
        // Texture | Stanford SHAPE Lab". He sent the link with no name; the
        // title here is taken from the video's.
        title: "Hidden Texture",
        subtitle: "reperceiving everyday sounds",
        cover: "/reml/hidden-texture.jpg",
        youtube: { id: "iljyo47oBtw", embed: true },
      },
    ],
  },
  {
    years: "2026",
    place: "Attractor Labs",
    about: "audio world models: SATIE and LUDWIG",
    records: [
      {
        // The Satie demo from the Attractor deck (2026-12-04): demo.mp4 in
        // the attractor-world app (api/_pitch, 72 s, 63 MB), re-encoded for
        // the site at 1080p: libx264 CRF 25, AAC 160k, faststart, 23 MB. The
        // cover is its rainforest dock at 0:09, cut square.
        title: "SATIE",
        subtitle: "demo",
        cover: "/reml/satie-demo.jpg",
        video: "/reml/satie-demo.mp4",
      },
    ],
  },
];

/*
  Cover pictures for projects whose card on the site is the running piece, so
  they have no image of their own: frames of the two pieces as they play on
  the site, captured headless on 2026-12-03 (public/reml/).
*/
export const STILLS: Record<string, string> = {
  "rats-and-children": "/reml/rats.jpg",
  sacredvis: "/reml/sacredvis.jpg",
};
