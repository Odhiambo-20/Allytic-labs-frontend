'use client';

import { usePathname } from 'next/navigation';
import NextShell from '../../components/NextShell';
import Home from '../../views/Home';
import About from '../../views/About';
import Careers from '../../views/Careers';
import CookiePolicy from '../../views/CookiePolicy';
import Contact from '../../views/Contact';
import Demo from '../../views/Demo';
import Drones from '../../views/Drones';
import LatestModels from '../../views/LatestModels';
import Login from '../../views/Login';
import News from '../../views/News';
import OAuthRedirect from '../../views/OAuthRedirect';
import Order from '../../views/Order';
import Partnerships from '../../views/Partnerships';
import PrivacyPolicy from '../../views/PrivacyPolicy';
import Robots from '../../views/Robots';
import RobotsCatalog from '../../views/RobotsCatalog';
import Signup from '../../views/Signup';
import SolarPanels from '../../views/SolarPanels';
import Support from '../../views/Support';

const routes: Record<string, React.ComponentType> = {
  '/': Home, '/about': About, '/company': About, '/careers': Careers,
  '/cookies': CookiePolicy, '/contact': Contact, '/demo': Demo,
  '/drones': Drones, '/latest-models': LatestModels, '/login': Login,
  '/news': News, '/oauth2/redirect': OAuthRedirect, '/order': Order,
  '/partners': Partnerships, '/partnerships': Partnerships, '/privacy': PrivacyPolicy,
  '/robots': Robots, '/robots/catalog': RobotsCatalog, '/signup': Signup,
  '/solarpanels': SolarPanels, '/support': Support,
};

export default function RoutePage() {
  const pathname = usePathname();
  const Page = routes[pathname] || Home;
  return <NextShell><Page /></NextShell>;
}
