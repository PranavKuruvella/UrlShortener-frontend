import { createRoute } from '@tanstack/react-router'
import { rootRoute } from './routeTree'
import DashBoardPage from '../pages/DashBoardPage.jsx'
import { checkAuth } from '../utils/healper.js'

export const dashBoardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/dashBoard',
  component: DashBoardPage,
  beforeLoad : checkAuth
})