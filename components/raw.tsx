import type { ReactNode, SVGProps } from "react";

/**
 * An SVG whose insides are rendered to a string on the server.
 * React then hydrates one element per drawing instead of dozens, which keeps pages full of cats quick.
 */
export async function RawSvg({ art, ...props }: SVGProps<SVGSVGElement> & { art: ReactNode }) {
  const { renderToStaticMarkup } = await import("react-dom/server");
  return <svg {...props} dangerouslySetInnerHTML={{ __html: renderToStaticMarkup(<>{art}</>) }} />;
}
