import { useNavigate, useParams } from "react-router-dom";
import { Download, MapPin, ExternalLink, Train, GraduationCap, Hospital, Building2, HelpCircle, ChevronDown } from "lucide-react";
import { useEffect, useState } from "react";
import { noidaData } from "../data/noidaData";
import {
  getSlugFromTitle,
  getItemSlug,
  sanitizeSlug,
  normalizeForMatch,
} from "../../utils/slugUtils";

// =====================================================
// CLOUDINARY IMAGE OPTIMIZER
// =====================================================
const optimizeCloudinaryImage = (url, width = 1200) => {
  if (!url) return "";
  const cleanUrl = url.trim();

  // If not Cloudinary image, return clean url
  if (!cleanUrl.includes("res.cloudinary.com")) {
    return cleanUrl;
  }

  const uploadPath = "/image/upload/";
  if (!cleanUrl.includes(uploadPath)) {
    return cleanUrl;
  }

  const [beforeUpload, afterUpload] = cleanUrl.split(uploadPath);
  if (!afterUpload) {
    return cleanUrl;
  }

  const parts = afterUpload.split("/");
  const firstPart = parts[0];

  const looksLikeTransformation =
    firstPart.includes("f_auto") ||
    firstPart.includes("q_auto") ||
    firstPart.includes("w_") ||
    firstPart.includes("c_") ||
    firstPart.includes("fit") ||
    firstPart.includes("auto");

  if (looksLikeTransformation) {
    parts.shift();
  }

  const publicPath = parts.join("/");
  return `${beforeUpload}${uploadPath}f_auto,q_auto:good,w_${width}/${publicPath}`;
};

export default function NoidaDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const normalizedId = id ? decodeURIComponent(id) : "";
  const cleanId = sanitizeSlug(normalizedId);
  const matchKey = normalizeForMatch(normalizedId);
  const parsedId = Number(normalizedId);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    setIsExpanded(false);
  }, [id]);

  // =====================================================
  // FIND MAP
  // =====================================================
  const map =
    noidaData.find((item) => {
      if (!item) return false;
      const cleanSlug = getItemSlug(item);
      const rawSlug = sanitizeSlug(item?.slug);
      const titleSlug = getSlugFromTitle(item?.title);

      if (cleanSlug === cleanId || rawSlug === cleanId || titleSlug === cleanId) {
        return true;
      }
      if (
        matchKey &&
        (normalizeForMatch(cleanSlug) === matchKey ||
          normalizeForMatch(item?.slug) === matchKey ||
          normalizeForMatch(item?.title) === matchKey)
      ) {
        return true;
      }
      return false;
    }) ||
    (Number.isInteger(parsedId) && parsedId >= 0 && parsedId < noidaData.length
      ? noidaData[parsedId]
      : null);

  const displayImage = optimizeCloudinaryImage(map?.image, 1200);

  // =====================================================
  // SEO & OPEN GRAPH
  // =====================================================
  useEffect(() => {
    if (!map) return;

    const cleanTitle = (map.title || "").trim();
    const ogTitle = (map.ogTitle || `${cleanTitle}, Noida HD Map`).trim();
    const pageTitle = ogTitle;
    const canonicalSlug = getItemSlug(map);
    const canonicalUrl = `https://chhabra-properties.com/noida/${canonicalSlug}`;

    const rawDesc = (map.about || map.description || "")
      .replace(/<[^>]*>/g, " ")
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      .replace(/\s+/g, " ")
      .trim();

    const description =
      rawDesc.length >= 20
        ? rawDesc.slice(0, 200).trim()
        : `Download the latest ${cleanTitle} map with complete location, planning and connectivity details from Chhabra Properties.`;

    const image =
      (displayImage || "").trim() ||
      "https://res.cloudinary.com/bzbcmzrn/image/upload/f_auto,q_auto,w_1200/v1784890737/DELTA-II_ajsre2.png";

    document.title = pageTitle;

    const setMeta = (selector, attr, value) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        const [attrName, attrVal] = attr.split("=");
        el.setAttribute(attrName, attrVal);
        document.head.appendChild(el);
      }
      el.setAttribute("content", value);
      return el;
    };

    const setLink = (rel, href) => {
      let el = document.querySelector(`link[rel="${rel}"]`);
      if (!el) {
        el = document.createElement("link");
        el.setAttribute("rel", rel);
        document.head.appendChild(el);
      }
      el.setAttribute("href", href);
      return el;
    };

    setLink("canonical", canonicalUrl);
    setMeta('meta[name="description"]', "name=description", description);
    setMeta('meta[property="og:title"]', "property=og:title", ogTitle);
    setMeta('meta[property="og:description"]', "property=og:description", description);
    setMeta('meta[property="og:image"]', "property=og:image", image);
    setMeta('meta[property="og:image:alt"]', "property=og:image:alt", `${cleanTitle} - Noida Map`);
    setMeta('meta[property="og:url"]', "property=og:url", canonicalUrl);
    setMeta('meta[property="og:type"]', "property=og:type", "article");
    setMeta('meta[name="twitter:title"]', "name=twitter:title", ogTitle);
    setMeta('meta[name="twitter:description"]', "name=twitter:description", description);
    setMeta('meta[name="twitter:image"]', "name=twitter:image", image);
    setMeta('meta[name="twitter:image:alt"]', "name=twitter:image:alt", `${cleanTitle} - Noida Map`);

    return () => {
      const defaultTitle = "Chhabra Properties | Property Dealer in Noida & Greater Noida";
      const defaultDesc =
        "Chhabra Properties is a trusted property dealer and real estate consultant in Noida, Greater Noida and Yamuna Expressway. Explore residential flats, commercial properties, villas and plots with expert guidance.";
      const defaultImg =
        "https://res.cloudinary.com/bzbcmzrn/image/upload/f_auto,q_auto,w_1200/v1784890737/DELTA-II_ajsre2.png";
      const defaultUrl = "https://chhabra-properties.com/";

      document.title = defaultTitle;

      const restore = (selector, value) => {
        const el = document.querySelector(selector);
        if (el) el.setAttribute("content", value);
      };

      setLink("canonical", defaultUrl);
      restore('meta[name="description"]', defaultDesc);
      restore('meta[property="og:title"]', defaultTitle);
      restore('meta[property="og:description"]', defaultDesc);
      restore('meta[property="og:image"]', defaultImg);
      restore('meta[property="og:image:alt"]', "Chhabra Properties - Real Estate");
      restore('meta[property="og:url"]', defaultUrl);
      restore('meta[property="og:type"]', "website");
      restore('meta[name="twitter:title"]', defaultTitle);
      restore('meta[name="twitter:description"]', defaultDesc);
      restore('meta[name="twitter:image"]', defaultImg);
      restore('meta[name="twitter:image:alt"]', "Chhabra Properties - Real Estate");
    };
  }, [map, displayImage]);

  // =====================================================
  // DOWNLOAD IMAGE
  // =====================================================
  const downloadImage = async () => {
    if (!displayImage) return;

    try {
      const response = await fetch(displayImage);
      if (!response.ok) throw new Error("Image download failed");
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `${map.title || "Noida-Map"}.jpg`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Download failed:", error);
      window.open(displayImage, "_blank", "noopener,noreferrer");
    }
  };

  if (!map) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white text-3xl font-bold">
        Map Not Found
      </div>
    );
  }

  return (
    <div className="min-h-screen mt-10 bg-white text-black pt-20">

      {/* 1. H1 Page Title */}
      <h1 className="mt-8 text-3xl sm:text-4xl lg:text-5xl text-center font-bold leading-tight text-gray-900">
        {map.pageTitle || map.title}
      </h1>

      {/* IMAGE */}
      <div className="flex justify-center px-4 sm:px-6 lg:px-8">
        {displayImage ? (
          <img
            src={displayImage}
            alt={`${map.pageTitle || map.title} Noida Map`}
            title={map.pageTitle || map.title}
            loading="lazy"
            decoding="async"
            className="w-full max-w-6xl h-auto max-h-[75vh] object-contain rounded-2xl"
            onError={(e) => {
              console.warn("Image failed to load:", displayImage);
              e.currentTarget.style.display = "none";
            }}
          />
        ) : (
          <div className="w-full max-w-6xl h-[50vh] flex items-center justify-center bg-gray-100 rounded-2xl text-gray-400">
            Image unavailable
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 sm:justify-between">
          <button
            onClick={() => navigate(-1)}
            className="w-full sm:w-auto rounded-xl bg-gray-900 px-6 py-3 text-white font-semibold hover:bg-black transition"
          >
            ← Back
          </button>

          <button
            onClick={downloadImage}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-red-600 px-6 py-3 text-white font-semibold hover:bg-red-700 transition"
          >
            <Download size={18} />
            Download Map
          </button>
        </div>


        {/* 2. H2 Layout Plan Heading */}
        {map.layoutHeading && (
          <h2 className="mt-3 text-xl sm:text-2xl text-center font-semibold text-gray-700 leading-snug">
            {map.layoutHeading}
          </h2>
        )}

        {/* 3. H2 Explore Heading */}
        {map.exploreHeading && (
          <h2 className="mt-6 text-3xl sm:text-4xl lg:text-5xl sm:text-xl font-medium text-gray-900">
            {map.exploreHeading}
          </h2>
        )}

        {/* 4. Nearby Locality Overview Section */}
        {(map.localityHeading ||
          map.connectivity?.length > 0 ||
          map.schools?.length > 0 ||
          map.hospitals?.length > 0 ||
          map.societies?.length > 0) && (
            <div className="mt-6">
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 pb-3 border-b border-gray-200">
                {map.localityHeading || "Nearby Locality Overview"}
              </h3>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Connectivity */}
                {map.connectivity?.length > 0 && (
                  <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
                    <div className="flex items-center gap-2.5 text-red-600 font-bold text-lg mb-4">
                      <Train size={22} />
                      <span>{map.connectivityHeading || "Connectivity"}</span>
                    </div>
                    <ul className="space-y-2.5 text-gray-700 text-base">
                      {map.connectivity.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-red-500 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Schools & Colleges */}
                {map.schools?.length > 0 && (
                  <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
                    <div className="flex items-center gap-2.5 text-blue-600 font-bold text-lg mb-4">
                      <GraduationCap size={22} />
                      <span>{map.schoolsHeading || "Schools & Colleges"}</span>
                    </div>
                    <ul className="space-y-2.5 text-gray-700 text-base">
                      {map.schools.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-blue-500 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Hospitals */}
                {map.hospitals?.length > 0 && (
                  <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
                    <div className="flex items-center gap-2.5 text-emerald-600 font-bold text-lg mb-4">
                      <Hospital size={22} />
                      <span>{map.hospitalsHeading || "Hospitals"}</span>
                    </div>
                    <ul className="space-y-2.5 text-gray-700 text-base">
                      {map.hospitals.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-emerald-500 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Societies */}
                {map.societies?.length > 0 && (
                  <div className="rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
                    <div className="flex items-center gap-2.5 text-purple-600 font-bold text-lg mb-4">
                      <Building2 size={22} />
                      <span>{map.societiesHeading || "Societies"}</span>
                    </div>
                    <ul className="space-y-2.5 text-gray-700 text-base">
                      {map.societies.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-purple-500 font-bold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}

        {/* 5. About Section */}
        <div className="mt-12">
          <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-4 pb-2 border-b border-gray-200">
            {map.aboutHeading || `About ${map.title}, Noida, Uttar Pradesh`}
          </h3>

          {(() => {
            const aboutContent =
              map.about ||
              map.description ||
              `Explore detailed map information of ${map.title}.

This location map provides complete sector planning, connectivity details and area overview.`;
            const isLong = (aboutContent || "").length > 300 || (aboutContent || "").split("\n").length > 3;

            return (
              <div>
                <div className="relative">
                  <p
                    className={`mt-4 text-base sm:text-lg leading-8 text-gray-700 whitespace-pre-line transition-all duration-300 ${!isExpanded && isLong ? "line-clamp-4 overflow-hidden" : ""
                      }`}
                  >
                    {aboutContent}
                  </p>

                  {!isExpanded && isLong && (
                    <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-white via-white/80 to-transparent pointer-events-none" />
                  )}
                </div>

                {isLong && (
                  <button
                    onClick={() => setIsExpanded(!isExpanded)}
                    className="mt-3 inline-flex items-center gap-1.5 font-semibold text-red-600 hover:text-red-700 transition"
                    aria-expanded={isExpanded}
                  >
                    <span>{isExpanded ? "Read Less" : "Read More"}</span>
                    <ChevronDown
                      size={18}
                      className={`transition-transform duration-200 ${isExpanded ? "rotate-180" : ""}`}
                    />
                  </button>
                )}
              </div>
            );
          })()}
        </div>

        {/* 6. Frequently Asked Questions */}
        {map.faqs?.length > 0 && (
          <div className="mt-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-2 mb-6 pb-2 border-b border-gray-200">
              <HelpCircle className="text-red-600" size={26} />
              Frequently Asked Questions – {map.pageTitle || map.title}
            </h3>

            <div className="space-y-4">
              {map.faqs.map((faq, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-gray-200 bg-gray-50 p-6 shadow-sm"
                >
                  <h4 className="text-lg font-bold text-gray-900 mb-2">
                    {faq.question}
                  </h4>
                  <p className="text-base text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. Sector Location */}
        <div className="mt-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 pb-2 border-b border-gray-200">
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-gray-900 flex items-center gap-2">
                <MapPin className="text-red-600" size={28} />
                {map.locationHeading || "Sector Location"}
              </h3>
              <p className="mt-1 text-sm sm:text-base text-gray-600">
                Explore the live location and surrounding road network of {map.pageTitle || map.title} on Google Maps.
              </p>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${map.pageTitle || map.title}, Noida, Uttar Pradesh`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 self-start rounded-xl border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-800 shadow-sm hover:border-red-500 hover:text-red-600 hover:bg-red-50/40 transition"
            >
              <ExternalLink size={15} />
              Open in Google Maps
            </a>
          </div>

          <div className="relative w-full rounded-2xl border border-gray-200 overflow-hidden bg-gray-100 shadow-md">
            <iframe
              title={`${map.pageTitle || map.title} Sector Location Map`}
              src={`https://maps.google.com/maps?q=${encodeURIComponent(`${map.pageTitle || map.title}, Noida, Uttar Pradesh`)}&t=&z=15&ie=UTF8&iwloc=&output=embed`}
              className="w-full h-[380px] sm:h-[450px] lg:h-[480px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* 8. Chhabra Properties Footer CTA */}
        {/* <div className="mt-14 mb-6 rounded-2xl bg-gradient-to-r from-gray-900 to-black p-8 text-center text-white shadow-lg">
          <h3 className="text-xl sm:text-2xl font-bold">
            {map.dealerHeading || "Chhabra Properties Property Dealers In Greater Noida"}
          </h3>
          <p className="mt-2 text-sm sm:text-base text-gray-300 max-w-2xl mx-auto">
            Looking to buy, sell, or invest in properties in {map.pageTitle || map.title}? Get in touch with our expert real estate consultants today.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-4">
            <a
              href="tel:+919999090047"
              className="rounded-xl bg-red-600 px-6 py-2.5 text-sm sm:text-base font-semibold text-white hover:bg-red-700 transition"
            >
              📞 Call Now: +91 9999090047
            </a>
            <button
              onClick={() => navigate('/contact')}
              className="rounded-xl border border-white/20 bg-white/10 px-6 py-2.5 text-sm sm:text-base font-semibold text-white hover:bg-white/20 transition"
            >
              Contact Us
            </button>
          </div>
        </div> */}

      </div>

    </div>
  );
}