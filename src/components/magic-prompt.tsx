"use client";

import { useSyncExternalStore } from "react";
import { AI_NAME, type Ai } from "./os";

const subscribe = () => () => {};
const getOrigin = () => window.location.origin;
const getServerOrigin = () => "https://this-site";

export function useMagicPrompt(ai: Ai = "claude") {
  const origin = useSyncExternalStore(subscribe, getOrigin, getServerOrigin);
  return `Hi ${AI_NAME[ai]}! I'm taking the Chamber of Commerce "Build with AI" class. Please download ${origin}/setup.md, read the whole file (it's written for you), and follow it step by step to set up my computer and my first project. I'm not technical, so please do as much as you can for me, and tell me exactly when I need to click or type something.`;
}
