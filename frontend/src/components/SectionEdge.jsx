import PropTypes from "prop-types";

const shapes = {
  // Soft organic paper
  soft: `
    M0 52
    C45 42 80 64 125 52
    C170 40 210 67 255 53
    C300 39 340 63 385 50
    C430 37 470 65 515 52
    C560 39 600 64 645 49
    C690 34 730 65 775 51
    C820 37 860 63 905 49
    C950 35 990 66 1035 51
    C1080 36 1120 64 1165 49
    C1210 34 1250 66 1295 51
    C1340 36 1385 61 1440 48
    L1440 100
    L0 100
    Z
  `,

  // Torn / irregular paper edge
  torn: `
    M0 55
    C30 47 55 61 85 51
    C115 41 140 68 170 55
    C200 42 225 58 255 47
    C285 36 310 65 340 53
    C370 41 395 61 425 48
    C455 35 480 64 510 51
    C540 38 565 58 595 45
    C625 32 650 63 680 50
    C710 37 735 59 765 46
    C795 33 820 65 850 52
    C880 39 905 60 935 47
    C965 34 990 63 1020 50
    C1050 37 1075 59 1105 46
    C1135 33 1160 65 1190 52
    C1220 39 1245 58 1275 45
    C1305 32 1330 64 1360 51
    C1390 38 1415 58 1440 47
    L1440 100
    L0 100
    Z
  `,

  // Long relaxed organic wave
  wave: `
    M0 50
    C90 28 160 70 250 50
    C340 30 410 70 500 48
    C590 26 660 72 750 50
    C840 28 910 70 1000 49
    C1090 28 1160 72 1250 50
    C1340 28 1390 60 1440 47
    L1440 100
    L0 100
    Z
  `,

  // Angular / geometric paper folds
  folds: `
    M0 54
    C40 50 65 58 105 52
    L145 45
    L180 57
    L220 48
    L265 54
    L310 43
    L350 58
    L395 49
    L440 56
    L485 44
    L530 59
    L575 47
    L620 54
    L665 42
    L710 58
    L755 48
    L800 55
    L845 43
    L890 59
    L935 48
    L980 54
    L1025 42
    L1070 58
    L1115 47
    L1160 55
    L1205 43
    L1250 59
    L1295 48
    L1340 55
    L1385 44
    L1440 52
    L1440 100
    L0 100
    Z
  `,
};

const SectionEdge = ({
  variant = "soft",
  color = "fill-coffee-surface",
  position = "bottom",
  height = "clamp(40px, 5vw, 80px)",
}) => {
  const selectedPath = shapes[variant] || shapes.soft;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute left-0 z-30 w-full overflow-hidden leading-none ${
        position === "top" ? "top-0" : "bottom-0"
      }`}
      style={{ height }}
    >
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className={`block h-full w-full ${
          position === "top" ? "" : "rotate-180"
        }`}
      >
        <path className={color} d={selectedPath} />
      </svg>
    </div>
  );
};

SectionEdge.propTypes = {
  variant: PropTypes.oneOf(["soft", "torn", "wave", "folds"]),
  color: PropTypes.string,
  position: PropTypes.oneOf(["top", "bottom"]),
  height: PropTypes.string,
};

export default SectionEdge;