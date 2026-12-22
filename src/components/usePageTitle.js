import { useEffect } from "react";

// Sets the text shown in the browser tab
export function usePageTitle(title) {
  useEffect(() => {
    document.title = `${title} | ShopEasy`;
  }, [title]);
}
