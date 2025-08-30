import RootLayout from "../RootLayout.jsx"
import { createRootRoute } from "@tanstack/react-router"
import { homePageRoute } from "./homePage.route.js"
import { authRoute } from "./auth.route.js"
import { dashBoardRoute } from "./dashboard.route.js"

export const rootRoute = createRootRoute({
  component: RootLayout 
})

export const routeTree = rootRoute.addChildren([
  homePageRoute, authRoute, dashBoardRoute
])