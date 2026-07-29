import * as React from "react"

const MOBILE_BREAKPOINT = 768

const mobileQuery = `(max-width: ${MOBILE_BREAKPOINT - 1}px)`

// React calls this function whenever the browser crosses the mobile breakpoint.
function subscribeToScreenSize(onChange: () => void) {
  const mediaQuery = window.matchMedia(mobileQuery)
  mediaQuery.addEventListener("change", onChange)
  return () => mediaQuery.removeEventListener("change", onChange)
}

function getIsMobile() {
  return window.matchMedia(mobileQuery).matches
}

export function useIsMobile() {
  // false is used during server rendering because the server has no screen size.
  return React.useSyncExternalStore(subscribeToScreenSize, getIsMobile, () => false)
}
