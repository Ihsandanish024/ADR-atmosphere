import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Activities & Sessions | HCDR",
  description:
    "Explore HCDR activities, sessions, workshops, and video highlights.",
};

const activities = [
  {
    number: "01",
    label: "Activity",
    title: "Mediation support",
    description:
      "Structured support that helps people explore their concerns and consider practical ways forward.",
  },
  {
    number: "02",
    label: "Activity",
    title: "Training & workshops",
    description:
      "Learning opportunities focused on dialogue, negotiation, conflict awareness, and dispute resolution.",
  },
  {
    number: "03",
    label: "Activity",
    title: "Community engagement",
    description:
      "Outreach and conversations that make alternative dispute resolution more accessible and understandable.",
  },
];

const sessions = [
  {
    number: "01",
    label: "Session",
    title: "Dialogue session",
    description:
      "A guided conversation designed to help participants listen, clarify issues, and identify useful next steps.",
  },
  {
    number: "02",
    label: "Session",
    title: "ADR information session",
    description:
      "An introduction to the available dispute resolution options and when each approach may be useful.",
  },
];

const facebookPostSamples = [
  {
    type: "picture post",
    title:"Modren city court visit",
    discription:"",
    href: "https://web.facebook.com/photo/?fbid=122110816635570842&set=pcb.122110816815570842",
    icon: "▧",
    embed: "post",
    previewImage: "/images/facebook-modern-city-court.jpg",
  },
  {
    type: "Video post",
    title:"divorce impact on children and family",
    discription:"",
    href: "https://web.facebook.com/reel/1774867730271676",
    icon: "▶",
    embed: "video",
    previewImage: "/images/facebook-divorce-impact-reel.jpg",
  },
  {
    type: "Picture post",
    title:"ADR session with Mufti Noman Khalid",
    discription:"",
    href: "https://web.facebook.com/photo/?fbid=122112675573570842&set=pcb.122112675771570842",
    icon: "▧",
    embed: "post",
    previewImage: "/images/facebook-mufti-noman-session.jpg",
  },
   {
    type: "Picture post",
    title:"Is the court order solution?",
    discription:"",
    href: "https://web.facebook.com/photo/?fbid=122108676843570842&set=a.122108676897570842",
    icon: "▧",
    embed: "post",
    previewImage: "/images/facebook-court-order.jpg",
  },
];

const youtubeContentSamples = [
  {
    title: "What is HCDR?",
    description:
      "in this video you can know about HCDR Hudaybiyah center for dispute resolution and its ectivities.",
    href: "https://youtu.be/OGoqw66rHK0",
    previewImage: "/images/youtube-hcdr-thumbnail.jpg",
  },
  {
    title: "YouTube video 02",
    description:
      "Add another YouTube video link and preview image here.",
    href: "https://www.youtube.com/@HudaibiyahAdr",
    previewImage: "/images/adr%202.jpg",
  },
  {
    title: "YouTube video 03",
    description:
      "Add another YouTube video link and preview image here.",
    href: "https://www.youtube.com/@HudaibiyahAdr",
    previewImage: "/images/adr%203.jpg",
  },
];

export default function ActivitiesPage() {
  return (
    <>
      <header className="site-header">
        <a
          className="brand"
          href="/"
          aria-label="HCDR Hudaibiyah center for dispute resolution home"
        >
          <span className="brand-mark" aria-hidden="true">
            <img
              src="/images/Gemini_Generated_Image_4qqpye4qqpye4qqp%20(1).png"
              alt=""
              className="brand-logo-image"
            />
          </span>
          <span className="brand-name">
            <strong>HCDR Hudaibiyah center for dispute resolution</strong>
            <span>Practical dispute resolution</span>
          </span>
        </a>

        <nav className="main-nav" aria-label="Main navigation">
          <a href="/#about">About ADR</a>
          <a href="/#methods">ADR methods</a>
          <a href="/#why-adr">Why ADR</a>
          <a href="/#process">How it works</a>
          <a href="/activities" aria-current="page">
            Activities
          </a>
        </nav>

        <a className="header-cta" href="/">
          Back home <span aria-hidden="true">↗</span>
        </a>
      </header>

      <main>
        <section className="activities-hero section-wrap">
          <div>
            <p className="eyebrow">
              <span className="eyebrow-line" />
              Our work in practice
            </p>
            <h1>
              Activities &amp; <em>sessions.</em>
            </h1>
          </div>
          <p>
            Discover how HCDR brings people together through practical
            programmes, guided conversations, learning opportunities, and
            community engagement.
          </p>
        </section>

        <section className="activities-section" aria-labelledby="activities-title">
          <div className="section-wrap">
            <div className="activities-heading">
              <div>
                <p className="eyebrow">
                  <span className="eyebrow-line" />
                  What we do
                </p>
                <h2 id="activities-title">
                  Our <em>activities.</em>
                </h2>
              </div>
              <p>
                Every activity is designed to make dispute resolution clearer,
                more approachable, and more useful for the people involved.
              </p>
            </div>

            <div className="activities-grid">
              {activities.map((activity) => (
                <article className="activity-card" key={activity.number}>
                  <div className="activity-card-top">
                    <span>{activity.number}</span>
                    <span>{activity.label}</span>
                  </div>
                  <h3>{activity.title}</h3>
                  <p>{activity.description}</p>
                  <span className="activity-arrow" aria-hidden="true">
                    ↗
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="sessions-section section-wrap" aria-labelledby="sessions-title">
          <div className="sessions-intro">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              Guided conversations
            </p>
            <h2 id="sessions-title">
              Sessions built around <em>people.</em>
            </h2>
            <p>
              Sessions create space for participants to understand the issues,
              hear different perspectives, and consider a constructive way
              forward.
            </p>
          </div>

          <div className="sessions-list">
            {sessions.map((session) => (
              <article className="session-card" key={session.number}>
                <span className="session-number">{session.number}</span>
                <div>
                  <span className="session-label">{session.label}</span>
                  <h3>{session.title}</h3>
                  <p>{session.description}</p>
                </div>
                <span className="session-arrow" aria-hidden="true">
                  ↗
                </span>
              </article>
            ))}
          </div>
        </section>

        <section className="video-section" aria-labelledby="videos-title">
          <div className="section-wrap">
            <div className="video-heading">
              <div>
                <p className="eyebrow eyebrow-light">
                  <span className="eyebrow-line" />
                  Watch &amp; learn
                </p>
                <h2 id="videos-title">
                  Read and watch about us
                </h2>
              </div>
              <p>
                Follow HCDR on Facebook and YouTube for activity clips,
                programme recordings, and updates from our sessions.
              </p>
            </div>

            <div className="video-platform-grid">
              <a
                className="video-platform-card"
                href="https://web.facebook.com/HudaibiyahADR"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit the HCDR Facebook page for activity videos"
              >
                <span className="video-platform-icon facebook-icon" aria-hidden="true">
                  f
                </span>
                <span>
                  <strong>Facebook Page</strong>
                  <span>Watch activity clips and session highlights.</span>
                </span>
                <span className="video-platform-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>

              <a
                className="video-platform-card"
                href="https://www.youtube.com/@HudaibiyahAdr"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit the HCDR YouTube channel"
              >
                <span className="video-platform-icon youtube-icon" aria-hidden="true">
                  ▶
                </span>
                <span>
                  <strong>YouTube channel</strong>
                  <span>Watch programmes, sessions, and learning videos.</span>
                </span>
                <span className="video-platform-arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>

            <div className="post-links-heading">
              <div>
                <span>Facebook content links</span>
                <h3>Video posts &amp; picture posts</h3>
              </div>
            </div>

            <div className="post-link-grid">
              {facebookPostSamples.map((post) => (
                <article
                  className={`post-link-card ${post.type === "Video post" ? "video-post" : "picture-post"}`}
                  key={post.title}
                >
                  <div className="post-link-top">
                    <span className="post-type">{post.type}</span>
                    <span className="post-icon" aria-hidden="true">
                      {post.icon}
                    </span>
                  </div>
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`post-preview ${post.embed === "video" ? "post-preview-video" : "post-preview-picture"}`}
                    aria-label={`Open ${post.title} on Facebook`}
                  >
                    <img
                      src={post.previewImage}
                      alt=""
                      loading="lazy"
                    />
                    <span className="post-preview-overlay" aria-hidden="true">
                      <span>{post.icon}</span>
                    </span>
                    <span className="post-preview-label">
                      {post.embed === "video" ? "Watch on Facebook" : "View picture post"}
                    </span>
                  </a>
                  <h3>{post.title}</h3>
                  <p>{post.discription}</p>
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="post-link"
                  >
                    Open on Facebook
                    <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>

            <div className="post-links-heading youtube-links-heading">
              <div>
                <span>YouTube content links</span>
                <h3>YouTube videos</h3>
              </div>
              <p>
                Replace each sample channel link and preview image with your
                YouTube video link and its own thumbnail.
              </p>
            </div>

            <div className="post-link-grid youtube-link-grid">
              {youtubeContentSamples.map((video) => (
                <article className="post-link-card youtube-link-card" key={video.title}>
                  <div className="post-link-top">
                    <span className="post-type">YouTube video</span>
                    <span className="post-icon youtube-icon" aria-hidden="true">
                      ▶
                    </span>
                  </div>
                  <a
                    href={video.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="post-preview post-preview-video"
                    aria-label={`Watch ${video.title} on YouTube`}
                  >
                    <img
                      src={video.previewImage}
                      alt={`${video.title} preview`}
                      loading="lazy"
                    />
                    <span className="post-preview-overlay" aria-hidden="true">
                      <span>▶</span>
                    </span>
                    <span className="post-preview-label">Watch on YouTube</span>
                  </a>
                  <h3>{video.title}</h3>
                  <p>{video.description}</p>
                  <a
                    href={video.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="post-link"
                  >
                    Open YouTube video
                    <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand brand-footer" href="/">
          <span className="brand-mark" aria-hidden="true">
            <img
              src="/images/Gemini_Generated_Image_4qqpye4qqpye4qqp%20(1).png"
              alt=""
              className="brand-logo-image"
            />
          </span>
          <span className="brand-name">
            <strong>HCDR Hudaibiyah center for dispute resolution</strong>
            <span>Practical dispute resolution</span>
          </span>
        </a>
        <p>Clearer conversations. Constructive possibilities.</p>
        <a href="/activities" className="back-to-top">
          Back to top ↑
        </a>
      </footer>
    </>
  );
}
