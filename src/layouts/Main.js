import React from 'react';
import PropTypes from 'prop-types';
import { Helmet, HelmetProvider } from 'react-helmet-async';

import Analytics from '../components/Template/Analytics';
import Navigation from '../components/Template/Navigation';
import SideBar from '../components/Template/SideBar';
import ScrollToTop from '../components/Template/ScrollToTop';

/**
 * The frame of every page: its title and description, the navigation bar and the sidebar.
 *
 * @param {Object} props
 * @param {React.ReactNode} [props.children] - The page's content.
 * @param {boolean} [props.fullPage=false] - Leave out the sidebar.
 * @param {string} [props.title] - The page's title (default: the site's).
 * @param {string} [props.description] - The page's description, for search engines.
 * @returns {JSX.Element}
 */
const Main = (props) => (
  <HelmetProvider>
    <Analytics />
    <ScrollToTop />
    <Helmet titleTemplate="%s | Ian Mackey" defaultTitle="Ian Mackey" defer={false}>
      {props.title && <title>{props.title}</title>}
      <meta name="description" content={props.description} />
    </Helmet>
    <div id="wrapper">
      <Navigation />
      <div id="main">
        {props.children}
      </div>
      {props.fullPage ? null : <SideBar />}
    </div>
  </HelmetProvider>
);

Main.propTypes = {
  children: PropTypes.oneOfType([
    PropTypes.arrayOf(PropTypes.node),
    PropTypes.node,
  ]),
  fullPage: PropTypes.bool,
  title: PropTypes.string,
  description: PropTypes.string,
};

Main.defaultProps = {
  children: null,
  fullPage: false,
  title: null,
  description: "Ian Mackey's personal website.",
};

export default Main;
