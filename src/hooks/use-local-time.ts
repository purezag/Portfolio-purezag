"use client";

import { useSyncExternalStore } from "react";

const PLACEHOLDER = "--:--:--";

const clock = new Intl.DateTimeFormat("pt-BR", {
  timeZone: "America/Sao_Paulo",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

function subscribe(onTick: () => void) {
  const id = window.setInterval(onTick, 1000);
  return () => window.clearInterval(id);
}

function readTime() {
  return clock.format(new Date());
}

function readServerTime() {
  return PLACEHOLDER;
}

export function useLocalTime() {
  return useSyncExternalStore(subscribe, readTime, readServerTime);
}
