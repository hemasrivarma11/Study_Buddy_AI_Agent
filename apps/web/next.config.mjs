import { withEve } from "eve/next";

const nextConfig = {};

// The npm scripts start Next.js from the repository root, so the agent is here.
export default withEve(nextConfig, { eveRoot: "." });
