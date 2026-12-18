import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, ChevronRight } from "lucide-react";

function useLegalMetadata({ title, description, url }) {
  useEffect(() => {
    const restore = [];
    function set(element, key, value) {
      if (!element) return;
      const previous = element.dataset.original ?? element[key];
      restore.push(() => { element[key] = previous; });
      element[key] = value;
    }
    set(document.querySelector("title"), "textContent", title);
    set(document.querySelector('link[rel="canonical"]'), "href", url);
    for (const tag of document.head.querySelectorAll("meta")) {
      const name = tag.name || tag.getAttribute("property");
      if (["description", "og:description", "twitter:description"].includes(name)) set(tag, "content", description);
      if (["og:title", "twitter:title"].includes(name)) set(tag, "content", title);
      if (name === "og:url") set(tag, "content", url);
    }
    return () => restore.forEach(reset => reset());
  }, [title, description, url]);
}

export default function LegalPageLayout({ title, subtitle, metadata, sections, children }) {
  useLegalMetadata(metadata);
  const accentStart = title.lastIndexOf(" ") + 1;
  const { hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState(sections[0]?.id);
  const contents = useRef(null);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id));
    if (!targets.length) return;

    function updateSection() {
      // Use the anchor offset so clicks and manual scrolling agree.
      const offset = parseFloat(getComputedStyle(targets[0]).scrollMarginTop) + 1;
      const current = targets.findLast(section => section.getBoundingClientRect().top <= offset);
      setActiveId((current ?? targets[0]).id);

      // As the footer pushes the sticky panel offscreen, keep it below the fixed header.
      const nav = contents.current;
      const inset = parseFloat(getComputedStyle(nav).top);
      const overlap = Math.max(0, inset - nav.getBoundingClientRect().top);
      nav.style.clipPath = overlap ? `inset(${overlap}px 0 0)` : "";
    }

    updateSection();
    window.addEventListener("scroll", updateSection, { passive: true });
    window.addEventListener("resize", updateSection);
    return () => {
      window.removeEventListener("scroll", updateSection);
      window.removeEventListener("resize", updateSection);
    };
  }, [sections]);

  useEffect(() => {
    // Scroll only the sidebar, without shifting the reading position.
    const nav = contents.current;
    const link = nav.querySelector('[aria-current="location"]');
    if (!link || nav.scrollHeight <= nav.clientHeight) return;
    const box = nav.getBoundingClientRect();
    const item = link.getBoundingClientRect();
    if (item.top < box.top) nav.scrollTop += item.top - box.top - 8;
    else if (item.bottom > box.bottom) nav.scrollTop += item.bottom - box.bottom + 8;
  }, [activeId]);

  useEffect(() => {
    if (!hash) return;
    const frame = requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <article className="bg-white text-neutral-950">
      <header className="mt-10 mb-10 bg-white px-4 pt-16 text-center sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-3xl font-bold text-black sm:text-4xl lg:text-5xl">
            {title.slice(0, accentStart)}<span className="text-red-600">{title.slice(accentStart)}</span>
          </h1>
          {subtitle && (
            <p className="mx-auto mt-4 max-w-5xl text-sm text-black/80 sm:text-base lg:text-lg">
              {subtitle}
            </p>
          )}
        </div>
      </header>

      <nav aria-label="Breadcrumb" className="mx-auto mb-5 flex max-w-6xl items-center gap-2 px-5 text-sm text-neutral-600 sm:px-8 xl:px-0">
        <Link to="/" className="hover:text-red-600 hover:underline">Home</Link>
        <ChevronRight size={15} aria-hidden="true" />
        <span aria-current="page">{title}</span>
      </nav>

      <div className="mx-auto grid max-w-6xl items-start gap-8 px-5 pb-9 sm:px-8 lg:grid-cols-[18rem_1fr] lg:gap-16 lg:pb-14 xl:px-0">
        <nav ref={contents} aria-label="Table of contents"
          className="rounded-2xl border border-neutral-200 bg-neutral-50 lg:sticky lg:top-28 lg:max-h-[calc(100dvh-8rem)] lg:overflow-y-auto [scrollbar-width:thin] [scrollbar-color:var(--color-neutral-400)_transparent]">
          <button type="button" aria-expanded={open} aria-controls="legal-contents"
            onClick={() => setOpen(!open)} className="flex w-full items-center justify-between p-5 font-bold lg:hidden">
            Table of contents
            <ChevronDown aria-hidden="true" className={open ? "rotate-180" : ""} />
          </button>
          <p className="hidden px-5 pt-5 font-bold lg:block">Table of contents</p>
          <ol id="legal-contents" className={`${open ? "block" : "hidden"} px-3 pb-3 lg:mt-3 lg:block`}>
            {sections.map(({ id, label, title: heading }, index) => (
              <li key={id}>
                <a href={`#${id}`} onClick={() => setOpen(false)}
                  aria-current={activeId === id ? "location" : undefined}
                  className="flex scroll-mt-28 gap-3 rounded-lg border-l-2 border-transparent py-2 pr-2 pl-1.5 text-sm font-medium hover:bg-white hover:text-red-700 aria-[current=location]:border-red-600 aria-[current=location]:bg-red-50 aria-[current=location]:text-red-700">
                  <span className="font-bold text-red-700 tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                  {label || heading}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 leading-7 text-neutral-700 [&_a]:text-red-700 [&_a]:underline [&_strong]:text-neutral-950 [&_ul]:list-disc [&_ul]:space-y-3 [&_ul]:pl-5 [&_li]:marker:text-red-600">
          <div className="space-y-4 pb-8">{children}</div>
          {sections.map(({ id, title: heading, content }, index) => (
            <section key={id} id={id} className="scroll-mt-28 space-y-4 border-t border-neutral-200 py-8">
              <h2 className="text-xl leading-snug font-bold text-neutral-950 sm:text-2xl">
                <span className="text-red-700">{index + 1}.</span> {heading}
              </h2>
              {content}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
