(() => {
  const SITE_URL = "https://multiassist.vjpro.in";
  const GTM_ID = "GTM-T4GFWQGQ";
  const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/og-multiassist.png`;

  const SEO_MAP = {
    "index.html": {
      title: "MultiAssist – Free Client-Side HTML5 Utility Suite & Offline PWA",
      description:
        "Zero-backend HTML5 utility suite running 100% locally in your browser. Finance calculators, PDF tools, OCR, document redaction, converters, and dev labs.",
      category: "UtilitiesApplication"
    },
    "Converter.html": {
      title: "FX & Metric Converter – Live Currency & Land Units | MultiAssist",
      description:
        "Convert currencies, Indian land units (Guntha, Bigha, Biswa, Kanal), power, pressure, length, mass, and temperature locally.",
      category: "FinanceApplication"
    },
    "DataCleansing.html": {
      title: "Data Cleansing Pro – Browser CSV & Excel Cleaner | MultiAssist",
      description:
        "Profile columns, trim text, normalize dates, detect IQR outliers, validate PAN/GSTIN, and export clean Excel/CSV locally.",
      category: "UtilitiesApplication"
    },
    "DateDiff.html": {
      title: "Date, Age & Business Day Calculator – Client-Side | MultiAssist",
      description:
        "Calculate exact durations between dates and add or subtract Mon–Fri business days in your browser.",
      category: "UtilitiesApplication"
    },
    "DocRedactor.html": {
      title: "DocRedactor – Local PDF & Image Redaction Tool | MultiAssist",
      description:
        "Mask PAN, Aadhaar, and sensitive fields with solid or pixelated redaction and export flattened PDFs or PNGs locally.",
      category: "SecurityApplication"
    },
    "FDRateCalc.html": {
      title: "FD Rate Calculator – Maturity, APY & TDS Estimator | MultiAssist",
      description:
        "Calculate Fixed Deposit maturity value, compounding yield, TDS estimate, and export CSV schedules client-side.",
      category: "FinanceApplication"
    },
    "ImgTools.html": {
      title: "Image Compressor & Format Converter – Zero Upload | MultiAssist",
      description:
        "Compress, resize, auto-fit KB limits, and convert WebP, JPEG, and PNG images locally in your browser.",
      category: "MultimediaApplication"
    },
    "LoanSim.html": {
      title: "EMI & Loan Prepayment Simulator – CSV Schedule | MultiAssist",
      description:
        "Compare baseline EMI amortization vs. monthly and lump-sum prepayments and export the full CSV schedule.",
      category: "FinanceApplication"
    },
    "OCRTool.html": {
      title: "Multilingual OCR & Image to Text – Offline Browser | MultiAssist",
      description:
        "Extract editable text from scanned documents, JPG, PNG, and PDFs directly in your browser.",
      category: "UtilitiesApplication"
    },
    "PDFToExcel.html": {
      title: "PDF to Excel Converter – Local Browser Extraction | MultiAssist",
      description:
        "Extract PDF tables into editable XLSX and CSV spreadsheets locally with zero server uploads.",
      category: "UtilitiesApplication"
    },
    "PDFToolkit.html": {
      title: "Free Browser PDF Toolkit – Merge, Split & Edit | MultiAssist",
      description:
        "Merge, split, compress, watermark, and export PDF files locally in your browser.",
      category: "UtilitiesApplication"
    }
  };

  function currentFile() {
    const path = window.location.pathname || "/";
    if (path === "/" || path.endsWith("/")) return "index.html";
    return path.split("/").pop() || "index.html";
  }

  function upsertMeta(attr, key, content) {
    let el = document.querySelector(`meta[${attr}="${key}"]`);
    if (!el) {
      el = document.createElement("meta");
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertCanonical(href) {
    let link = document.querySelector('link[rel="canonical"]');
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = href;
  }

  function injectJsonLd(data) {
    let script = document.querySelector('script[data-multiassist-ld="1"]');
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.multiassistLd = "1";
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(data);
  }

  function injectGtm(id) {
    if (!id || window.__maGtmLoaded) return;
    window.__maGtmLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
    document.head.appendChild(s);
  }

  function injectHubBar(isHub) {
    if (isHub || window.self !== window.top || document.querySelector("[data-ma-hub-bar]")) return;
    const bar = document.createElement("nav");
    bar.setAttribute("data-ma-hub-bar", "1");
    bar.setAttribute("aria-label", "Breadcrumb");
    bar.style.cssText =
      "font:600 13px/1.4 system-ui,-apple-system,sans-serif;padding:8px 14px;background:#ffffff;border-bottom:1px solid #e2e8f0;";
    bar.innerHTML = `<a href="${SITE_URL}/" style="color:#1a73e8;text-decoration:none;">← Back to MultiAssist Hub</a>`;
    document.body.prepend(bar);
  }

  const file = currentFile();
  const isHub = file === "index.html";
  const canonicalUrl = isHub ? `${SITE_URL}/` : `${SITE_URL}/${file}`;
  const meta = SEO_MAP[file] || {
    title: `${file.replace(/\.html$/i, "")} – Client-Side Tool | MultiAssist`,
    description: "Free zero-backend HTML5 utility running 100% locally in your browser.",
    category: "UtilitiesApplication"
  };

  document.title = meta.title;
  upsertCanonical(canonicalUrl);
  upsertMeta("name", "description", meta.description);
  upsertMeta("name", "robots", "index, follow");
  upsertMeta("property", "og:type", "website");
  upsertMeta("property", "og:site_name", "MultiAssist");
  upsertMeta("property", "og:url", canonicalUrl);
  upsertMeta("property", "og:title", meta.title);
  upsertMeta("property", "og:description", meta.description);
  upsertMeta("property", "og:image", DEFAULT_OG_IMAGE);
  upsertMeta("name", "twitter:card", "summary_large_image");
  upsertMeta("name", "twitter:title", meta.title);
  upsertMeta("name", "twitter:description", meta.description);

  injectJsonLd({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: meta.title.split("–")[0].trim(),
    url: canonicalUrl,
    applicationCategory: meta.category,
    operatingSystem: "All",
    browserRequirements: "HTML5, JavaScript, Service Worker PWA",
    offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
    description: meta.description
  });

  injectGtm(GTM_ID);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => injectHubBar(isHub), { once: true });
  } else {
    injectHubBar(isHub);
  }
})();
