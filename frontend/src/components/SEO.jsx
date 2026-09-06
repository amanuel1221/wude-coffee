import PropTypes from "prop-types";
import { Helmet } from "react-helmet-async";
import { useTranslation } from "react-i18next";

const SITE_NAME = "Wude Coffee";
const SITE_URL = "https://wude-coffee.vercel.app";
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