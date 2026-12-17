import React from 'react';
import Table from './Table';
import data from '../../data/stats/personal';

/**
 * The table of statistics about the site's owner.
 *
 * @returns {JSX.Element}
 */
const PersonalStats = () => (
  <>
    <h3>Some stats about me</h3>
    <Table data={data} />
  </>
);

export default PersonalStats;
