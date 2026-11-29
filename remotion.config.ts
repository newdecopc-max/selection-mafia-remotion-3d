import { Config } from "@remotion/cli/config";

// Required for Three.js / WebGL rendering on headless cloud servers (GitHub Actions / Linux CI)
Config.setChromiumOpenGlRenderer("swangle");
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
