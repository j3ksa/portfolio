import NextLink, { LinkProps as NextLinkProps } from "next/link";
import {
  Link as ChakraLink,
  LinkProps as ChakraLinkProps,
} from "@chakra-ui/react";
import { forwardRef } from "react";

export type LinkProps = ChakraLinkProps & NextLinkProps;

export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link(
  { href, ...props },
  ref,
) {
  return <ChakraLink as={NextLink} href={href} ref={ref} {...props} />;
});