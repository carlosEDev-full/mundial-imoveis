import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetails from './pages/PropertyDetails';
import MapView from './pages/MapView';
import About from './pages/About';
import Contact from './pages/Contact';
import Advertise from './pages/Advertise';
import __Layout from './Layout.jsx';

export const PAGES = {
  "Home": Home,
  "Properties": Properties,
  "PropertyDetails": PropertyDetails,
  "MapView": MapView,
  "About": About,
  "Contact": Contact,
  "Advertise": Advertise,
};

export const pagesConfig = {
  mainPage: "Home",
  Pages: PAGES,
  Layout: __Layout,
};
