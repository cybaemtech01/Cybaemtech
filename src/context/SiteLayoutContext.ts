import { createContext } from "react";

// Page components may still contain their own navigation and footer.
// The site layout renders these once around the router.
export const PageLayoutContext = createContext(false);
