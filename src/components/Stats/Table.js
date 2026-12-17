import React from 'react';
import PropTypes from 'prop-types';

import TableRow from './TableRow';

/**
 * A table of labelled values.
 *
 * @param {Object} props
 * @param {Object[]} props.data - The rows, as `TableRow` takes them.
 * @returns {JSX.Element}
 */
const Table = ({ data }) => (
  <table>
    <tbody>
      {data.map((pair) => (
        <TableRow
          format={pair.format}
          key={pair.label}
          label={pair.label}
          link={pair.link}
          value={pair.value}
        />
      ))}
    </tbody>
  </table>
);

Table.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    format: PropTypes.func,
    label: PropTypes.string.isRequired,
    link: PropTypes.string,
    value: PropTypes.oneOfType([
      PropTypes.element,
      PropTypes.number,
      PropTypes.string,
    ]),
  })).isRequired,
};

export default Table;
