import { useEffect, useState } from "react";
import { preconnect } from "react-dom";
import { isPublicBlog, maxAge, readCards, saveCards, storageKey } from "./blogCards";
export { blogImage } from "./blogCards";

const api = "https://chhhabra-1.onrender.com/api/blogs/";
const pending = new Map();
const updates = new EventTarget();
const channel = typeof BroadcastChannel === "function" ? new BroadcastChannel("public-blogs") : null;
let snapshot;

function invalidate() {
  delete window.__publicBlogList;
  delete window.__initialBlogCards;
  snapshot = undefined;
  pending.clear();
  updates.dispatchEvent(new Event("refresh"));
}

if (channel) channel.onmessage = invalidate;
else window.addEventListener("storage", event => {
  if (event.key === storageKey && !readCards()) invalidate();
});

export function invalidatePublicBlogs() {
  saveCards(null);
  invalidate();
  channel?.postMessage("refresh");
}

async function request(key) {
  for (let attempt = 0; ; attempt++) {
    try {
      const initial = !key && window.__publicBlogList;
      if (initial) delete window.__publicBlogList;
      const response = await (initial || fetch(api + encodeURIComponent(key), {
        cache: "no-store",
        signal: AbortSignal.timeout(10000),
      }));
      if (!response) throw new Error("Initial blog request failed");
      if (key && response.status === 404) return null;
      if (!response.ok) {
        throw Object.assign(new Error("Blog request failed"), { status: response.status });
      }
      const data = await response.json();
      if (key && data?.title) {
        if (!isPublicBlog(data)) throw Object.assign(new Error("Not public"), { status: 403 });
        return data;
      }
      if (!key && Array.isArray(data)) return data.filter(isPublicBlog);
      throw new Error("Unexpected blog response");
    } catch (error) {
      if (attempt || (error.status && error.status < 500 && error.status !== 408)) throw error;
      await new Promise(resolve => setTimeout(resolve, 400));
    }
  }
}

function load(key) {
  if (!pending.has(key)) {
    const task = request(key).then(data => {
      // A mutation may have invalidated this request while it was in flight.
      if (pending.get(key) === task && !key) {
        delete window.__initialBlogCards;
        snapshot = { data, time: saveCards(data).time };
      }
      return data;
    }).finally(() => {
      if (pending.get(key) === task) pending.delete(key);
    });
    pending.set(key, task);
  }
  return pending.get(key);
}

function match(list, key) {
  return list.find(item => [item.slug, item.id, item._id].some(value =>
    value != null && String(value).toLowerCase() === key.toLowerCase()
  ));
}

function cached(key) {
  if (!snapshot || Date.now() - snapshot.time >= 30000) {
    if (!key) return readCards(window.__initialBlogCards)?.data;
    return;
  }
  if (!key) return snapshot.data;
  const article = match(snapshot.data, key);
  if (article?.content) return article;
}

// Only card summaries survive reload. Full articles stay in memory for 30s.
export function usePublicBlogs(key = "") {
  preconnect("https://chhhabra-1.onrender.com", { crossOrigin: "anonymous" });
  preconnect("https://res.cloudinary.com");
  const [state, setState] = useState(() => ({ key, data: cached(key) }));
  useEffect(() => {
    let generation = 0;
    let expiry;
    function expireAt(time) {
      clearTimeout(expiry);
      expiry = setTimeout(() => {
        setState({ key, error: true });
      }, Math.max(0, time + maxAge - Date.now()));
    }
    function refresh(event) {
      const current = ++generation;
      const update = next => {
        if (generation === current) setState({ key, ...next });
      };
      if (!event || event.type === "refresh") {
        clearTimeout(expiry);
        update({ data: cached(key) });
        const saved = readCards(window.__initialBlogCards);
        if (saved) expireAt(saved.time);
      }
      const direct = load(key);
      // Reuse recent related cards on navigation. A failed direct lookup
      // must always consult a fresh list so a deleted post cannot reappear.
      const recent = key && !event && snapshot && Date.now() - snapshot.time < 30000
        ? snapshot.data : undefined;
      const list = key && !recent ? load("").catch(() => undefined) : null;
      const fallback = () => list ?? load("").catch(() => undefined);
      // The public list currently includes full bodies. Use it if it wins
      // the race, but never overwrite a completed direct lookup.
      let settled = false;
      list?.then(items => {
        const article = items && match(items, key);
        if (!settled && article?.content) update({ data: article, list: items });
      });
      direct.then(async data => {
        if (current !== generation) return;
        expireAt(Date.now());
        settled = true;
        if (key && !data) {
          const items = await fallback();
          update({ data: items ? match(items, key) ?? null : null, error: !items });
          return;
        }
        update({ data, list: recent });
        if (list) update({ data, list: await list });
      }).catch(async error => {
        if (current !== generation) return;
        if (error.status === 401 || error.status === 403) {
          snapshot = undefined;
          pending.delete("");
          delete window.__initialBlogCards;
          saveCards(null);
          update({ data: null, error: !key });
          return;
        }
        if (!key) {
          const saved = readCards(window.__initialBlogCards);
          if (saved) {
            expireAt(saved.time);
            update({ data: saved.data });
          } else update({ error: true });
          return;
        }
        const article = key && match((await fallback()) || [], key);
        if (current === generation && article?.content) expireAt(Date.now());
        update(article?.content ? { data: article } : { error: true });
      });
    }
    refresh();
    const poll = setInterval(() => {
      if (!document.hidden) refresh({ type: "poll" });
    }, 60000);
    window.addEventListener("online", refresh);
    window.addEventListener("pageshow", resume);
    function resume(event) {
      if (event.persisted) refresh();
    }
    updates.addEventListener("refresh", refresh);
    window.addEventListener("focus", refresh);
    return () => {
      generation++;
      clearInterval(poll);
      clearTimeout(expiry);
      window.removeEventListener("online", refresh);
      window.removeEventListener("pageshow", resume);
      updates.removeEventListener("refresh", refresh);
      window.removeEventListener("focus", refresh);
    };
  }, [key]);
  const result = state.key === key ? state : { data: cached(key) };
  return { ...result, loading: result.data === undefined && !result.error };
}
