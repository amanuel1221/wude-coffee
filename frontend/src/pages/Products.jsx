import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { HiArrowRight } from "react-icons/hi2";
import { useTranslation } from "react-i18next";

const products = [
    {
        id: 1,
        nameKey: "products.items.fiveHundred.name",
        sizeKey: "products.items.fiveHundred.size",
        priceKey: "products.items.fiveHundred.price",
        descriptionKey: "products.items.fiveHundred.description",
        image: "/prod1.webp",
        altKey: "products.items.fiveHundred.imageAlt",
    },
    {
        id: 2,
        nameKey: "products.items.twoFifty.name",
        sizeKey: "products.items.twoFifty.size",
        priceKey: "products.items.twoFifty.price",
        descriptionKey: "products.items.twoFifty.description",
        image: "/prod2.webp",
        altKey: "products.items.twoFifty.imageAlt",
    },
];

const fadeUp = {
    hidden: {
        opacity: 0,
        y: 50,
    },
    visible: {
        opacity: 1,
        y: 0,
        transition: {
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const imageReveal = {
    hidden: {
        opacity: 0,
        scale: 0.92,
        y: 40,
    },
    visible: {
        opacity: 1,
        scale: 1,
        y: 0,
        transition: {
            duration: 1.2,
            ease: [0.22, 1, 0.36, 1],
        },
    },
};

const Products = () => {
    const { t } = useTranslation();

    return (
        <>

            <Helmet>
                <title>{t("products.seo.title")}</title>

                <meta
                    name="description"
                    content={t("products.seo.description")}
                />

                <meta
                    name="keywords"
                    content={t("products.seo.keywords")}
                />

                <link
                    rel="canonical"
                    href="https://wude-coffee.vercel.app/products"
                />

                <meta
                    property="og:type"
                    content="website"
                />

                <meta
                    property="og:title"
                    content={t("products.seo.ogTitle")}
                />

                <meta
                    property="og:description"
                    content={t("products.seo.ogDescription")}
                />

                <meta
                    property="og:url"
                    content="https://wude-coffee.vercel.app/products"
                />

                <meta
                    property="og:site_name"
                    content="Wude Coffee"
                />

                <meta
                    property="og:locale"
                    content="en_ET"
                />

                <meta
                    property="og:image"
                    content="https://wude-coffee.vercel.app/products/coffee-pour.jpg"
                />

                <meta
                    property="og:image:width"
                    content="1200"
                />

                <meta
                    property="og:image:height"
                    content="630"
                />


                <meta
                    name="twitter:card"
                    content="summary_large_image"
                />

                <meta
                    name="twitter:title"
                    content={t("products.seo.twitterTitle")}
                />

                <meta
                    name="twitter:description"
                    content={t("products.seo.twitterDescription")}
                />

                <meta
                    name="twitter:image"
                    content="https://wude-coffee.vercel.app/products/coffee-pour.jpg"
                />
            </Helmet>

            <main className="min-h-screen overflow-hidden bg-coffee-bg text-coffee-dark">

                <section className="relative px-6 pb-20 pt-28 sm:px-8 md:px-10 md:pb-32 md:pt-40">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-warm-gold/10 blur-3xl"
                    />

                    <div className="mx-auto max-w-7xl">
                        <motion.div
                            initial="hidden"
                            animate="visible"
                            variants={fadeUp}
                            className="max-w-4xl"
                        >
                            <div className="flex items-center gap-3">
                                <span
                                    aria-hidden="true"
                                    className="h-px w-8 bg-copper"
                                />

                                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-copper sm:text-xs">
                                    {t("products.hero.eyebrow")}
                                </p>
                            </div>

                            <h1 className="mt-6 font-display text-5xl leading-[0.95] tracking-[-0.03em] text-coffee-dark sm:text-6xl md:text-8xl lg:text-9xl">
                                {t("products.hero.title")}

                                <span className="block italic text-copper">
                                    {t("products.hero.italicTitle")}
                                </span>
                            </h1>

                            <p className="mt-8 max-w-2xl text-base leading-7 text-coffee-muted md:mt-10 md:text-lg md:leading-8">
                                {t("products.hero.description")}
                            </p>
                        </motion.div>
                    </div>
                </section>

                <section className="px-4 sm:px-6 md:px-8">
                    <motion.div
                        initial={{
                            opacity: 0,
                            scale: 0.96,
                        }}
                        whileInView={{
                            opacity: 1,
                            scale: 1,
                        }}
                        viewport={{
                            once: true,
                            amount: 0.2,
                        }}
                        transition={{
                            duration: 1.2,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                        className="relative mx-auto max-w-[1400px] overflow-hidden"
                    >
                        {/* Outer glow */}
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-10 -z-10 rounded-[50%] bg-copper/20 blur-3xl"
                        />

                        <div className="relative aspect-[16/10] overflow-hidden bg-coffee-surface sm:aspect-[16/9] md:aspect-[2/1]">
                            <motion.img
                                src="/prod3.webp"
                                alt={t("products.hero.imageAlt")}
                                initial={{
                                    scale: 1.08,
                                }}
                                whileInView={{
                                    scale: 1,
                                }}
                                viewport={{
                                    once: true,
                                }}
                                transition={{
                                    duration: 1.8,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                className="h-full w-full object-cover"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-coffee-dark/60 via-transparent to-transparent" />

                            <motion.div
                                initial={{
                                    opacity: 0,
                                    y: 20,
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0,
                                }}
                                viewport={{
                                    once: true,
                                }}
                                transition={{
                                    delay: 0.5,
                                    duration: 0.8,
                                }}
                                className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 md:bottom-10 md:left-10"
                            >
                                <p className="text-[10px] uppercase tracking-[0.3em] text-white/80 sm:text-xs">
                                    {t("products.hero.imageEyebrow")}
                                </p>

                                <p className="mt-2 font-display text-2xl italic text-white sm:text-3xl md:text-4xl">
                                    {t("products.hero.imageText")}
                                </p>
                            </motion.div>
                        </div>
                    </motion.div>
                </section>
                <section className="px-6 py-24 sm:px-8 md:px-10 md:py-36">
                    <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-12 md:items-end">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{
                                once: true,
                                amount: 0.3,
                            }}
                            variants={fadeUp}
                            className="md:col-span-5"
                        >
                            <div className="flex items-center gap-3">
                                <span
                                    aria-hidden="true"
                                    className="h-px w-8 bg-copper"
                                />

                                <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-copper sm:text-xs">
                                    {t("products.intro.eyebrow")}
                                </p>
                            </div>

                            <h2 className="mt-5 font-display text-4xl leading-tight text-coffee-dark md:text-6xl">
                                {t("products.intro.title")}

                                <span className="block italic text-copper">
                                    {t("products.intro.italicTitle")}
                                </span>
                            </h2>
                        </motion.div>

                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{
                                once: true,
                                amount: 0.3,
                            }}
                            variants={fadeUp}
                            className="md:col-span-5 md:col-start-8"
                        >
                            <p className="text-base leading-8 text-coffee-muted md:text-lg">
                                {t("products.intro.description")}
                            </p>
                        </motion.div>
                    </div>
                </section>

                <section
                    aria-labelledby="products-heading"
                    className="relative px-6 pb-32 sm:px-8 md:px-10 md:pb-48"
                >
                    <h2 id="products-heading" className="sr-only">
                        {t("products.list.heading")}
                    </h2>

                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-warm-gold/10 blur-[120px]"
                    />

                    <div className="relative mx-auto max-w-7xl">
                        <div className="grid grid-cols-1 gap-y-28 md:grid-cols-12 md:gap-x-16 md:gap-y-0">
                            {products.map((product, index) => (
                                <motion.article
                                    key={product.id}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{
                                        once: true,
                                        amount: 0.15,
                                    }}
                                    variants={fadeUp}
                                    className={
                                        index === 0
                                            ? "group md:col-span-5 md:col-start-1 md:mt-10"
                                            : "group md:col-span-4 md:col-start-8 md:mt-36"
                                    }
                                >

                                    <div className="relative">
                                        <motion.div
                                            animate={{
                                                scale: [1, 1.08, 1],
                                                opacity: [0.3, 0.5, 0.3],
                                            }}
                                            transition={{
                                                duration: 5,
                                                repeat: Infinity,
                                                ease: "easeInOut",
                                                delay: index * 0.7,
                                            }}
                                            aria-hidden="true"
                                            className="absolute inset-8 rounded-full bg-warm-gold/30 blur-3xl"
                                        />

                                        <motion.div
                                            variants={imageReveal}
                                            className="relative mx-auto aspect-[4/5] max-w-[520px]"
                                        >
                                            <motion.img
                                                src={product.image}
                                                alt={t(product.altKey)}
                                                loading="lazy"
                                                whileHover={{
                                                    scale: 1.035,
                                                    y: -6,
                                                }}
                                                transition={{
                                                    duration: 0.6,
                                                    ease: [0.22, 1, 0.36, 1],
                                                }}
                                                className="relative z-10 h-full w-full object-contain drop-shadow-[0_25px_35px_rgba(36,26,21,0.18)]"
                                            />
                                        </motion.div>

                                        <motion.div
                                            initial={{
                                                opacity: 0,
                                                scale: 0.7,
                                            }}
                                            whileInView={{
                                                opacity: 1,
                                                scale: 1,
                                            }}
                                            viewport={{
                                                once: true,
                                            }}
                                            transition={{
                                                delay: 0.4,
                                                duration: 0.6,
                                            }}
                                            className="absolute left-0 top-2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-coffee-dark/10 bg-coffee-white/80 text-xs font-semibold text-coffee-dark backdrop-blur-md"
                                        >
                                            0{product.id}
                                        </motion.div>
                                    </div>

                                    <div className="relative z-20 mt-8 max-w-lg md:mt-10">
                                        <div className="flex items-start justify-between gap-6">
                                            <div>
                                                <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.25em] text-coffee-muted">
                                                    {t("products.productLabel")}
                                                </p>

                                                <h3 className="font-display text-3xl leading-tight text-coffee-dark md:text-4xl">
                                                    {t(product.nameKey)}
                                                </h3>
                                            </div>

                                            <div className="shrink-0 text-right">
                                                <p className="text-[10px] uppercase tracking-[0.2em] text-coffee-muted">
                                                    {t("products.sizeLabel")}
                                                </p>

                                                <p className="mt-1 text-lg font-semibold text-coffee-dark">
                                                    {t(product.sizeKey)}
                                                </p>
                                            </div>
                                        </div>

                                        <p className="mt-5 max-w-md text-sm leading-7 text-coffee-muted md:text-base">
                                            {t(product.descriptionKey)}
                                        </p>

                                        {/* PRICE */}
                                        <div className="mt-7 flex items-center justify-between border-t border-coffee-dark/10 pt-5">
                                            <span className="text-[10px] uppercase tracking-[0.25em] text-coffee-muted">
                                                {t("products.priceLabel")}
                                            </span>

                                            <span className="font-display text-2xl text-copper md:text-3xl">
                                                {t(product.priceKey)}
                                            </span>
                                        </div>
                                    </div>
                                </motion.article>
                            ))}
                        </div>
                    </div>
                </section>

                <section className="relative overflow-hidden bg-coffee-dark px-6 py-28 text-coffee-white sm:px-8 md:px-10 md:py-40">
                    {/* Animated glow */}
                    <motion.div
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.12, 0.22, 0.12],
                        }}
                        transition={{
                            duration: 8,
                            repeat: Infinity,
                            ease: "easeInOut",
                        }}
                        aria-hidden="true"
                        className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-warm-gold blur-[120px]"
                    />

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            amount: 0.3,
                        }}
                        variants={fadeUp}
                        className="relative mx-auto max-w-6xl text-center"
                    >
                        <p className="text-[10px] uppercase tracking-[0.35em] text-coffee-surface sm:text-xs">
                            {t("products.statement.eyebrow")}
                        </p>

                        <h2 className="mx-auto mt-7 max-w-5xl font-display text-4xl leading-[1.05] sm:text-5xl md:text-7xl lg:text-8xl">
                            {t("products.statement.title")}

                            <span className="block italic text-warm-gold">
                                {t("products.statement.italicTitle")}
                            </span>
                        </h2>

                        <p className="mx-auto mt-8 max-w-xl text-sm leading-7 text-coffee-surface/80 md:text-base">
                            {t("products.statement.description")}
                        </p>
                    </motion.div>
                </section>

                <section className="bg-ethiopian-green px-6 py-24 text-coffee-white sm:px-8 md:px-10 md:py-32">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{
                            once: true,
                            amount: 0.3,
                        }}
                        variants={fadeUp}
                        className="mx-auto grid max-w-7xl items-end gap-12 md:grid-cols-12"
                    >
                        <div className="md:col-span-7">
                            <p className="text-[10px] uppercase tracking-[0.3em] text-coffee-surface sm:text-xs">
                                {t("products.cta.eyebrow")}
                            </p>

                            <h2 className="mt-5 font-display text-4xl leading-tight sm:text-5xl md:text-7xl">
                                {t("products.cta.title")}

                                <span className="block italic text-coffee-surface">
                                    {t("products.cta.italicTitle")}
                                </span>
                            </h2>
                        </div>

                        <div className="md:col-span-4 md:col-start-9">
                            <p className="mb-8 text-sm leading-7 text-coffee-surface md:text-base">
                                {t("products.cta.description")}
                            </p>

                            <Link
                                to="/visit"
                                className="group inline-flex items-center gap-3 border-b border-coffee-white pb-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-opacity duration-300 hover:opacity-70 sm:text-xs md:text-sm"
                            >
                                <span>{t("products.cta.button")}</span>

                                <HiArrowRight
                                    aria-hidden="true"
                                    className="transition-transform duration-300 group-hover:translate-x-2"
                                />
                            </Link>
                        </div>
                    </motion.div>
                </section>
            </main>
        </>
    );
};

export default Products;