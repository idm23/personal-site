import React from 'react';
import PropTypes from 'prop-types';

/**
 * One labelled value, linked if it has a link.
 *
 * @param {Object} props
 * @param {string} props.label - What the value is.
 * @param {string} [props.link] - Where the value links to.
 * @param {(JSX.Element|number|string)} [props.value] - The value.
 * @param {function(*): *} [props.format] - Turns the value into what is shown (default: as is).
 * @returns {JSX.Element}
 */
const TableRow = ({
  label, link, value, format,
}) => (
  <tr>
    <td width="70%">{label}</td>
    <td>{link ? <a href={link}>{format(value)}</a> : format(value)}</td>
  </tr>
);

TableRow.propTypes = {
  format: PropTypes.func,
  label: PropTypes.string.isRequired,
  link: PropTypes.string,
  value: PropTypes.oneOfType([
    PropTypes.element,
    PropTypes.number,
    PropTypes.string,
  ]),
};

TableRow.defaultProps = {
  format: (x) => x,
  link: null,
  value: null,
};

export default TableRow;
