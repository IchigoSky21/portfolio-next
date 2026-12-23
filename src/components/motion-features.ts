// Loaded after the page is interactive (see LazyMotion in page.tsx), so animation code
// does not block the first render. domMax includes layout and drag features.
import { domMax } from "motion/react";
export default domMax;
