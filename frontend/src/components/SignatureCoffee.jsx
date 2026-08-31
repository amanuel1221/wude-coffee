import PropTypes from "prop-types";
import { motion } from "framer-motion";
import { HiArrowRight } from "react-icons/hi2";
import { NavLink } from "react-router-dom";
import SectionEdge from "./SectionEdge";

const signatureDrinks = [
  {
    id: "ethiopian-coffee",
    name: "Ethiopian Coffee",
    category: "Traditional",
    description:
      "Traditional Ethiopian coffee, rich, aromatic, and made to share.",
    price: "120 ETB",
    numericPrice: "120",
    image: "/Hero-sign/image1.webp",
  },
  {
    id: "wude-latte",
    name: "Wude Latte",
    category: "Signature",
    description:
      "Smooth espresso and silky milk, balanced and comforting.",
    price: "180 ETB",
    numericPrice: "180",
    image: "/Hero-sign/image2.webp",
  },
  {
    id: "signature-espresso",
    name: "Signature Espresso",
    category: "Espresso Bar",
    description:
      "A bold, concentrated shot with a clean finish.",
    price: "140 ETB",
    numericPrice: "140",
    image: "/Hero-sign/image3.webp",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 45,
  },

  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.75,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const SignatureCoffee = ({
  edgeVariant = "soft",
  showEdge = true,
}) => {
  return (
    <section
      aria-labelledby="signature-coffee-heading"
      className="
        relative
        overflow-hidden
        bg-coffee-surface
        px-5
        py-24

        sm:px-6
        sm:py-28

        md:px-8
        md:py-32

        lg:px-10
        lg:py-36
      "
    >

      {/* ================================================
          BACKGROUND DETAILS
      ================================================= */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-40
          top-20
          h-80
          w-80
          rounded-full
          bg-warm-gold/10
          blur-3xl
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -left-40
          bottom-20
          h-96
          w-96
          rounded-full
          bg-copper/5
          blur-3xl
        "
      />


      {/* ================================================
          CONTENT
      ================================================= */}

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* ==============================================
            SECTION INTRO
        =============================================== */}

        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.3,
          }}
          variants={containerVariants}
          className="
            mb-14
            text-center

            md:mb-18
          "
        >

          {/* Eyebrow */}

          <motion.div
            variants={itemVariants}
            className="
              mb-5
              flex
              items-center
              justify-center
              gap-3
            "
          >

            <span
              aria-hidden="true"
              className="
                h-px
                w-8
                bg-copper/70
              "
            />

            <span
              className="
                text-[10px]
                font-medium
                uppercase
                tracking-[0.35em]
                text-coffee-muted

                sm:text-[11px]
              "
            >
              From the Bar
            </span>

            <span
              aria-hidden="true"
              className="
                h-px
                w-8
                bg-copper/70
              "
            />

          </motion.div>


          {/* Heading */}

          <motion.h2
            id="signature-coffee-heading"
            variants={itemVariants}
            className="
              mx-auto
              max-w-4xl
              font-display
              text-[2.8rem]
              font-medium
              leading-[1]
              tracking-[-0.03em]
              text-coffee-dark

              sm:text-5xl

              md:text-6xl

              lg:text-7xl
              lg:text-center
              
            "
          >
            A few Wude favorites.
          </motion.h2>


          {/* Description */}

          <motion.p
            variants={itemVariants}
            className="
              mx-auto
              mt-6
              max-w-md
              text-sm
              leading-6
              text-coffee-muted

              sm:text-base
              sm:leading-7
            "
          >
            Coffee we love. Made the way we like it.
          </motion.p>

        </motion.header>



        {/* ================================================
            DRINK CARDS
        ================================================= */}

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.15,
          }}
          variants={containerVariants}
          className="
            grid
            grid-cols-1
            gap-6

            md:grid-cols-3
            md:gap-5

            lg:gap-7
          "
          role="region"
          aria-label="Wude coffee favorites"
        >

          {signatureDrinks.map((drink, index) => {
            const drinkTitleId = `drink-title-${drink.id}`;

            return (
              <motion.article
                key={drink.id}
                variants={itemVariants}
                whileHover={{
                  y: -8,
                }}
                transition={{
                  duration: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                itemScope
                itemType="https://schema.org/MenuItem"
                className="
                  group
                  relative
                  flex
                  flex-col
                  justify-between
                  overflow-hidden
                  rounded-coffee-lg
                  bg-coffee-white
                  shadow-coffee-soft
                  transition-shadow
                  duration-500
                  hover:shadow-coffee-medium
                "
              >

                {/* ========================================
                    IMAGE
                ========================================= */}

                <div>

                  <div
                    className="
                      relative
                      aspect-[4/5]
                      overflow-hidden
                    "
                  >

                    <motion.img
                      src={drink.image}
                      alt={`${drink.name} - ${drink.category} at Wude Coffee`}
                      itemProp="image"
                      loading="lazy"
                      decoding="async"
                      className="
                        h-full
                        w-full
                        object-cover
                      "
                      whileHover={{
                        scale: 1.06,
                      }}
                      transition={{
                        duration: 0.8,
                        ease: "easeOut",
                      }}
                    />


                    {/* Image overlay */}

                    <div
                      aria-hidden="true"
                      className="
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-black/45
                        via-transparent
                        to-transparent
                        opacity-60
                        transition-opacity
                        duration-500
                        group-hover:opacity-80
                      "
                    />


                    {/* Category */}

                    <div
                      className="
                        absolute
                        left-4
                        top-4
                      "
                    >

                      <span
                        className="
                          rounded-full
                          bg-white/90
                          px-3
                          py-1.5
                          text-[9px]
                          font-semibold
                          uppercase
                          tracking-[0.2em]
                          text-coffee-dark
                          backdrop-blur-sm
                        "
                      >
                        {drink.category}
                      </span>

                    </div>


                    {/* Number */}

                    <div
                      aria-hidden="true"
                      className="
                        absolute
                        bottom-4
                        right-4
                        select-none
                        font-display
                        text-4xl
                        text-white/40
                      "
                    >
                      0{index + 1}
                    </div>

                  </div>


                  {/* ======================================
                      CARD CONTENT
                  ======================================= */}

                  <div
                    className="
                      p-5

                      sm:p-6
                    "
                  >

                    <div
                      className="
                        flex
                        items-start
                        justify-between
                        gap-4
                      "
                    >

                      <h3
                        id={drinkTitleId}
                        itemProp="name"
                        className="
                          font-display
                          text-2xl
                          font-medium
                          leading-tight
                          text-coffee-dark
                        "
                      >
                        {drink.name}
                      </h3>


                      {/* Price */}

                      <div
                        itemProp="offers"
                        itemScope
                        itemType="https://schema.org/Offer"
                      >

                        <meta
                          itemProp="priceCurrency"
                          content="ETB"
                        />

                        <meta
                          itemProp="price"
                          content={drink.numericPrice}
                        />

                        <span
                          className="
                            shrink-0
                            pt-1
                            text-sm
                            font-semibold
                            text-copper
                          "
                        >
                          {drink.price}
                        </span>

                      </div>

                    </div>


                    <p
                      itemProp="description"
                      className="
                        mt-3
                        text-sm
                        leading-6
                        text-coffee-muted
                      "
                    >
                      {drink.description}
                    </p>

                  </div>

                </div>


                {/* ========================================
                    CARD FOOTER
                ========================================= */}

                <div
                  className="
                    px-5
                    pb-5

                    sm:px-6
                    sm:pb-6
                  "
                >

                  <div
                    className="
                      flex
                      items-center
                      justify-between
                      border-t
                      border-coffee-dark/10
                      pt-4
                    "
                  >

                    <NavLink
                      to="/menu"
                      aria-describedby={drinkTitleId}
                      className="
                        text-[10px]
                        font-semibold
                        uppercase
                        tracking-[0.2em]
                        text-coffee-muted
                        transition-colors
                        duration-300
                        hover:text-copper
                        focus:outline-none
                        focus:ring-2
                        focus:ring-copper
                        focus:ring-offset-2
                      "
                    >
                      View Menu
                    </NavLink>


                    <NavLink
                      to="/menu"
                      aria-label={`View ${drink.name} in the full menu`}
                      className="
                        flex
                        h-9
                        w-9
                        items-center
                        justify-center
                        rounded-full
                        border
                        border-coffee-dark/10
                        text-coffee-dark
                        transition-all
                        duration-300

                        hover:border-copper
                        hover:bg-copper
                        hover:text-white

                        focus:outline-none
                        focus:ring-2
                        focus:ring-copper
                        focus:ring-offset-2
                      "
                    >

                      <HiArrowRight
                        aria-hidden="true"
                        className="
                          text-sm
                          transition-transform
                          duration-300
                          group-hover:translate-x-0.5
                        "
                      />

                    </NavLink>

                  </div>

                </div>

              </motion.article>
            );
          })}

        </motion.div>



        {/* ================================================
            FULL MENU CTA
        ================================================= */}

        <motion.div
          initial={{
            opacity: 0,
            y: 25,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.5,
          }}
          transition={{
            duration: 0.8,
            delay: 0.2,
          }}
          className="
            mt-12
            flex
            justify-center

            md:mt-16
          "
        >

          <NavLink
            to="/menu"
            className="
              group
              inline-flex
              items-center
              gap-3
              rounded-coffee-md
              bg-coffee
              px-6
              py-3.5
              text-sm
              font-semibold
              text-coffee-white
              shadow-coffee-soft
              transition-all
              duration-300

              hover:bg-coffee-dark
              hover:shadow-coffee-medium

              focus:outline-none
              focus:ring-2
              focus:ring-copper
              focus:ring-offset-2
            "
          >

            <span>
              Explore Full Menu
            </span>

            <HiArrowRight
              aria-hidden="true"
              className="
                transition-transform
                duration-300
                group-hover:translate-x-1
              "
            />

          </NavLink>

        </motion.div>

      </div>


      {/* ================================================
          SECTION EDGE
      ================================================= */}

      {showEdge && (
        <SectionEdge
          variant={edgeVariant}
          color="fill-coffee-bg"
          position="bottom"
        />
      )}

    </section>
  );
};

SignatureCoffee.propTypes = {
  edgeVariant: PropTypes.oneOf([
    "soft",
    "torn",
    "wave",
    "folds",
  ]),
  showEdge: PropTypes.bool,
};

export default SignatureCoffee;