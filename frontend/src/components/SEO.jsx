import PropTypes from "prop-types";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const SITE_NAME = "Wude Coffee";
const SITE_URL = "https://wudecoffee.com";
const DEFAULT_IMAGE = `${SITE_URL}/wude-og.jpg`;

const SEO = ({
  title,
  description,
  keywords = "",
  image = DEFAULT_IMAGE,
  url = SITE_URL,
  type = "website",
}) => {
  const { i18n } = useTranslation();

  const language = i18n.language?.startsWith("am") ? "am" : "en";
  const locale = language === "am" ? "am_ET" : "en_ET";

  const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;

  const canonicalUrl = url.startsWith("http")
    ? url
    : `${SITE_URL}${url.startsWith("/") ? url : `/${url}`}`;

  const imageUrl = image.startsWith("http")
    ? image
    : `${SITE_URL}${image.startsWith("/") ? image : `/${image}`}`;

  const imageAlt =
    language === "am"
      ? "ዉዴ ኮፊ — የኢትዮጵያ ቡና እና ጥሩ ጊዜዎች"
      : "Wude Coffee — Ethiopian coffee and good moments";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    "@id": `${SITE_URL}/contact`,

    name: "Wude Coffee",

    url: SITE_URL,

    image: `${SITE_URL}/wude-og.jpg`,

    description:
      "Wude Coffee is a coffee house in Bahir Dar, Ethiopia, serving Ethiopian coffee, handcrafted drinks, breakfast, and house favorites.",

    address: {
      "@type": "PostalAddress",
      addressLocality: "Bahir Dar",
      addressRegion: "Amhara",
      addressCountry: "ET",
    },

    geo: {
      "@type": "GeoCoordinates",
      latitude: 11.59786879354895,
      longitude: 37.38323720933467,
    },

    hasMap:
      "https://www.google.com/maps/search/?api=1&query=11.59786879354895,37.38323720933467",

    areaServed: {
      "@type": "City",
      name: "Bahir Dar",
    },

    servesCuisine: [
      "Coffee",
      "Ethiopian",
      "Breakfast",
    ],

    menu: `${SITE_URL}/menu`,

    priceRange: "$$",

    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "07:00",
        closes: "21:00",
      },
    ],

    sameAs: [
      "https://www.instagram.com/wudecoffee27",
      "https://www.facebook.com/Bahirdarcoffee",
      "https://www.tiktok.com/@wudecoffee21",
    ],
  };

  return (
    <Helmet>
      <html lang={language} />

      <title>{fullTitle}</title>

      <meta name="description" content={description} />

      {keywords && <meta name="keywords" content={keywords} />}

      <meta name="author" content={SITE_NAME} />

      <meta
        name="robots"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />

      <meta
        name="googlebot"
        content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
      />

      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content={locale} />

      <meta
        property="og:locale:alternate"
        content={language === "am" ? "en_ET" : "am_ET"}
      />

      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:secure_url" content={imageUrl} />
      <meta property="og:image:type" content="image/jpeg" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={imageAlt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={imageAlt} />

      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>
    </Helmet>
  );
};

SEO.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string.isRequired,
  keywords: PropTypes.string,
  image: PropTypes.string,
  url: PropTypes.string,
  type: PropTypes.string,
};

export default SEO;