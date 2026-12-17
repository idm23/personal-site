import React from 'react';
import PropTypes from 'prop-types';

/**
 * One degree: its name, school and year.
 *
 * @param {Object} props
 * @param {{degree: string, link: string, school: string, year: number}} props.data - The degree.
 * @returns {JSX.Element}
 */
const Degree = ({ data }) => (
  <article className="degree-container">
    <header>
      <h4 className="degree">{data.degree}</h4>
      <p className="school"><a href={data.link}>{data.school}</a>, {data.year}</p>
    </header>
  </article>
);

Degree.propTypes = {
  data: PropTypes.shape({
    degree: PropTypes.string.isRequired,
    link: PropTypes.string.isRequired,
    school: PropTypes.string.isRequired,
    year: PropTypes.number.isRequired,
  }).isRequired,
};

export default Degree;
