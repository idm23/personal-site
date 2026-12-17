import React from 'react';
import PropTypes from 'prop-types';

/**
 * A button that filters the skills by one category.
 *
 * @param {Object} props
 * @param {function(string): void} props.handleClick - Called with the label when clicked.
 * @param {Object<string, boolean>} props.active - Which labels are on.
 * @param {string} props.label - The category's name.
 * @returns {JSX.Element}
 */
const CategoryButton = ({ handleClick, active, label }) => (
  <button
    className={`skillbutton ${active[label] ? 'skillbutton-active' : ''}`}
    type="button"
    onClick={() => handleClick(label)}
  >
    {label}
  </button>
);

CategoryButton.propTypes = {
  label: PropTypes.string.isRequired,
  handleClick: PropTypes.func.isRequired,
  active: PropTypes.objectOf(PropTypes.bool.isRequired).isRequired,
};

export default CategoryButton;
