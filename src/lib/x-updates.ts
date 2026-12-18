import snapshot from "@/data/x-updates.json";

export type XPost = {
  id: string;
  text: string;
  createdAt: string;
  url: string;
  likeCount?: number;
  repostCount?: number;
  replyCount?: number;
};

export type XUpdatesFeed = {
  username: string;
  profileUrl: string;
  displayName: string;
  updatedAt: string;
  source: "live-api" | "snapshot";
  posts: XPost[];
};

const USERNAME = "USAPatriotProjt";
const USER_ID = "2120606964938076160";

function mapApiPost(post: {
  id: string;
  text: string;
  created_at?: string;
  public_metrics?: {
    like_count?: number;
    retweet_count?: number;
    reply_count?: number;
  };
}): XPost {
  return {
    id: post.id,
    text: post.text,
    createdAt: post.created_at ?? new Date().toISOString(),
    url: `https://x.com/${USERNAME}/status/${post.id}`,
    likeCount: post.public_metrics?.like_count,
    repostCount: post.public_metrics?.retweet_count,
    replyCount: post.public_metrics?.reply_count,
  };
}

async function fetchLiveUpdates(token: string): Promise<XUpdatesFeed | null> {
  const url = new URL(`https://api.x.com/2/users/${USER_ID}/tweets`);
  url.searchParams.set("max_results", "10");
  url.searchParams.set("exclude", "retweets,replies");
  url.searchParams.set("tweet.fields", "created_at,public_metrics,text");

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    next: { revalidate: 300 },
  });

  if (!res.ok) {
    console.error("X API timeline fetch failed", res.status);
    return null;
  }

  const json = (await res.json()) as {
    data?: Array<{
      id: string;
      text: string;
      created_at?: string;
      public_metrics?: {
        like_count?: number;
        retweet_count?: number;
        reply_count?: number;
      };
    }>;
  };

  const posts = (json.data ?? []).map(mapApiPost);
  if (posts.length === 0) return null;

  return {
    username: USERNAME,
    profileUrl: `https://x.com/${USERNAME}`,
    displayName: "USA Patriot Project",
    updatedAt: new Date().toISOString(),
    source: "live-api",
    posts,
  };
}

export async function getXUpdates(): Promise<XUpdatesFeed> {
  const token =
    process.env.X_BEARER_TOKEN?.trim() ||
    process.env.TWITTER_BEARER_TOKEN?.trim();

  if (token) {
    try {
      const live = await fetchLiveUpdates(token);
      if (live) return live;
    } catch (error) {
      console.error("X API timeline fetch error", error);
    }
  }

  return {
    username: snapshot.username,
    profileUrl: snapshot.profileUrl,
    displayName: snapshot.displayName,
    updatedAt: snapshot.updatedAt,
    source: "snapshot",
    posts: snapshot.posts,
  };
}

/** Link @handles and http(s) URLs in post text for display. */
export function linkifyPostText(text: string): Array<string | { href: string; label: string }> {
  const parts: Array<string | { href: string; label: string }> = [];
  const pattern =
    /https?:\/\/[^\s]+|@[A-Za-z0-9_]{1,15}/g;
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) {
      parts.push(text.slice(last, match.index));
    }
    const token = match[0];
    if (token.startsWith("@")) {
      parts.push({
        href: `https://x.com/${token.slice(1)}`,
        label: token,
      });
    } else {
      parts.push({ href: token.replace(/[),.;!?]+$/, ""), label: token });
    }
    last = match.index + token.length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

export function formatPostDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}
