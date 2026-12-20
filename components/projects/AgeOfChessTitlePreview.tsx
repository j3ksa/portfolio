import React, { useEffect, useRef, useState } from "react";
import { Box, Text } from "@chakra-ui/react";
import localFont from "next/font/local";

const ageOfChessFont = localFont({
  src: "../../public/fonts/aoc-imfep.ttf",
  display: "swap",
});

const BASE_W = 1920;
const BASE_H = 1080;

const titleLineStyle = {
  fontSize: "128px",
  letterSpacing: "14.08px",
  lineHeight: "108.8px",
  textShadow: "-8px 5px 8px rgba(87, 33, 33, 0.5)",
  WebkitTextStroke: "2px #1A0A0A",
  paintOrder: "stroke fill",
} as const;

interface Props {
  /** Show the large Figma title screen (default) or a smaller title for menu-style layouts */
  variant?: "title" | "compact";
}

/**
 * Static reconstruction of the Age of Chess main menu from AgeOfChess.uss (Figma 1920×1080).
 * Uses the same texture paths exported from the Unity UI Toolkit project — not a Game View capture.
 */
export const AgeOfChessTitlePreview = ({ variant = "title" }: Props) => {
  const outerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.25);

  useEffect(() => {
    const el = outerRef.current;
    if (!el) return;
    const update = () => setScale(el.clientWidth / BASE_W);
    update();
    const ro = new ResizeObserver(() => update());
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const compact = variant === "compact";
  const titleLines = compact
    ? { fontSize: "80px", letterSpacing: "8.8px", lineHeight: "68px" }
    : titleLineStyle;

  return (
    <Box
      ref={outerRef}
      position="relative"
      width="100%"
      aspectRatio={16 / 9}
      overflow="hidden"
      bg="#1E1E1E"
      className={ageOfChessFont.className}
    >
      <Box
        position="absolute"
        left="50%"
        top={0}
        width={`${BASE_W}px`}
        height={`${BASE_H}px`}
        transform={`translateX(-50%) scale(${scale})`}
        transformOrigin="top center"
        backgroundImage="url(/projects/games/aoc/bg_tile.png)"
        backgroundRepeat="repeat"
        backgroundSize="275.5px 275.5px"
      >
        <Box
          position="absolute"
          left="-86.76px"
          top="430.98px"
          width="447px"
          height="757px"
          transform="rotate(6.74deg)"
          backgroundImage="url(/projects/games/aoc/queen_white.png)"
          backgroundSize="100% 100%"
          pointerEvents="none"
        />
        <Box
          position="absolute"
          left="1512.39px"
          top="401.2px"
          width="477px"
          height="815px"
          transform="rotate(-12.39deg)"
          backgroundImage="url(/projects/games/aoc/queen_black.png)"
          backgroundSize="100% 100%"
          pointerEvents="none"
        />

        <Box
          position="absolute"
          left={0}
          top={compact ? "92px" : "104px"}
          width="100%"
          textAlign="center"
          pointerEvents="none"
        >
          {(["AGE", "OF", "CHESS"] as const).map((line) => (
            <Text
              key={line}
              color="white"
              fontWeight="normal"
              m={0}
              sx={titleLines}
            >
              {line}
            </Text>
          ))}
        </Box>

        {variant === "title" && (
          <Box
            position="absolute"
            left="968.5px"
            top="588px"
            width={0}
            height={0}
          >
            <Box
              position="absolute"
              left={0}
              top={0}
              width="622px"
              height="408px"
              transform="translate(-50%, -50%)"
              backgroundImage="url(/projects/games/aoc/pawn_default.png)"
              backgroundSize="100% 100%"
              display="flex"
              alignItems="center"
              justifyContent="center"
              paddingRight="58px"
            >
              <Text
                color="white"
                fontWeight="bold"
                fontSize="96px"
                letterSpacing="6px"
                textShadow="0 0 8px rgba(0, 0, 0, 0.9)"
                sx={{ WebkitTextStroke: "2px #000" }}
              >
                Play
              </Text>
            </Box>
          </Box>
        )}

        <Box
          position="absolute"
          inset={0}
          backgroundImage="url(/projects/games/aoc/vignette.png)"
          backgroundSize="100% 100%"
          pointerEvents="none"
        />
      </Box>
    </Box>
  );
};