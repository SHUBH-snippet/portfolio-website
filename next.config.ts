import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // Nothing here needs a server at request time: the home page and all four case
  // studies are prerendered, and MDX is compiled during the build.
  //
  // shiki and the rehype/remark chain run inside Server Components only, so they
  // never reach a client bundle — see scripts/measure-route-js.mjs, which reads
  // what the served HTML actually asks for rather than trusting that claim.
}

export default nextConfig
