// Shared by the build, the pre-React listing and the client cache.
export const storageKey = "chhabra.public-cards.v1";
export const maxAge = 5 * 60 * 1000;

export function isPublicBlog(post) {
  const slug = post?.slug || post?.id;
  return post?.published === true && !post.private && !post.isPrivate &&
    !post.deleted && !post.isDeleted && !post.deletedAt && !post.draft && !post.isDraft &&
    (!post.visibility || post.visibility === "public") &&
    (!post.status || post.status === "published") &&
    typeof post.title === "string" && post.title.trim() &&
    (typeof slug === "string" || typeof slug === "number") &&
    /^[^/\\?#\p{Cc}]+$/u.test(slug) && ![".", ".."].includes(slug);
}

// Never persist rich text, article bodies, arbitrary server fields or signed URLs.
export function publicCards(posts) {
  return posts.filter(isPublicBlog).slice(0, 24).map(post => ({
    published: true,
    slug: String(post.slug || post.id),
    title: post.title,
    image: typeof post.image === "string" && /^https:\/\/res\.cloudinary\.com\/[\w-]+\/image\/upload\/v\d+\/[^?#]+$/.test(post.image)
      ? post.image : "",
    createdAt: typeof post.createdAt === "string" ? post.createdAt : "",
    category: typeof post.category === "string" ? post.category : "",
    author: typeof post.author === "string" ? post.author : "",
  }));
}

export function readCards(build) {
  let stored;
  try {
    stored = JSON.parse(localStorage.getItem(storageKey));
    if (stored && Date.now() - stored.time >= maxAge) {
      localStorage.removeItem(storageKey);
      stored = null;
    }
  } catch {
    // Private browsing or disabled storage.
  }
  const saved = stored && (!build || stored.time >= build.time) ? stored : build;
  const age = Date.now() - saved?.time;
  if (age >= 0 && age < maxAge && Array.isArray(saved.data)) {
    return { time: saved.time, data: publicCards(saved.data) };
  }
}

export function saveCards(data) {
  // Keep a timestamp even for deletion/invalidation so an older build cannot win.
  const saved = { time: Date.now(), data: data ? publicCards(data) : null };
  try {
    localStorage.setItem(storageKey, JSON.stringify(saved));
  } catch {
    try { localStorage.removeItem(storageKey); } catch { /* storage disabled */ }
  }
  return saved;
}

export function blogImage(url, width) {
  return url?.replace(
    /^(https:\/\/res\.cloudinary\.com\/[\w-]+\/image\/upload\/)(?=v\d+\/)/,
    `$1f_auto,q_auto,c_limit,w_${width}/`
  );
}
