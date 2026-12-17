import React from 'react';
import PropTypes from 'prop-types';

/**
 * One course, followed by a dot unless it is the last.
 *
 * @param {Object} props
 * @param {{link: string, number: string, title: string}} props.data - The course.
 * @param {boolean} [props.last=false] - Whether no course follows it.
 * @returns {JSX.Element}
 */
const Course = ({ data, last }) => (
  <li className="course-container">
    <a href={data.link}>
      <h4 className="course-number">{data.number}:</h4>
      <p className="course-name">{data.title}</p>
    </a>
    {!last && <div className="course-dot"><p className="course-name"> &#8226;</p></div>}
  </li>
);

Course.propTypes = {
  data: PropTypes.shape({
    link: PropTypes.string.isRequired,
    number: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
  }).isRequired,
  last: PropTypes.bool,
};

Course.defaultProps = {
  last: false,
};

export default Course;
