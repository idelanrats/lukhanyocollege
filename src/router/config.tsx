
import { RouteObject } from 'react-router-dom';
import HomePage from '../pages/home/page';
import CalendarPage from '../pages/calendar/page';
import StudentHubPage from '../pages/student-hub/page';
import TeacherHubPage from '../pages/teacher-hub/page';
import AdminHubPage from '../pages/admin-hub/page';
import ResourcesPage from '../pages/resources/page';
import StudentPortalPage from '../pages/student-portal/page';
import TeacherPortalPage from '../pages/teacher-portal/page';
import AdminPortalPage from '../pages/admin-portal/page';
import ParentPortalPage from '../pages/parent-portal/page';
import NotFoundPage from '../pages/NotFound';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <HomePage />
  },
  {
    path: '/calendar',
    element: <CalendarPage />
  },
  {
    path: '/student-hub',
    element: <StudentHubPage />
  },
  {
    path: '/teacher-hub',
    element: <TeacherHubPage />
  },
  {
    path: '/admin-hub',
    element: <AdminHubPage />
  },
  {
    path: '/resources',
    element: <ResourcesPage />
  },
  {
    path: '/student-portal',
    element: <StudentPortalPage />
  },
  {
    path: '/teacher-portal',
    element: <TeacherPortalPage />
  },
  {
    path: '/admin-portal',
    element: <AdminPortalPage />
  },
  {
    path: '/parent-portal',
    element: <ParentPortalPage />
  },
  {
    path: '*',
    element: <NotFoundPage />
  }
];

export default routes;
