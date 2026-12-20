import { AppProps } from "next/app";
import { ChakraProvider } from "@chakra-ui/react";
import { theme } from "../styles/theme";
import { Rubik } from "next/font/google";

const rubik = Rubik({
  weight: ["400", "700"],
  subsets: ["latin"],
});

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <style jsx global>
        {`
          :root {
            --font-rubik: ${rubik.style.fontFamily};
          }

          @media print {
            html,
            body {
              height: auto !important;
              overflow: visible !important;
            }

            * {
              -webkit-print-color-adjust: exact;
              print-color-adjust: exact;
            }

            /* Framer Motion Reveal stays opacity:0 until scrolled into view */
            .print-reveal {
              opacity: 1 !important;
              transform: none !important;
              filter: none !important;
            }
          }
        `}
      </style>
      <ChakraProvider theme={theme}>
        <Component {...pageProps} />
      </ChakraProvider>
    </>
  );
}
