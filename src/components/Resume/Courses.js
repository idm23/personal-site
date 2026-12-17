import React from 'react';
import PropTypes from 'prop-types';

import Course from './Courses/Course';

/**
 * The courses as list items, by university (last in the alphabet first), then by number.
 * Sorts the array it is given.
 *
 * @param {Object[]} courses - The courses, as `Course` takes them.
 * @returns {JSX.Element[]}
 */
const getRows = (courses) => courses.sort((a, b) => {
  let ret = 0;
  if (a.university > b.university) ret = -1;
  else if (a.university < b.university) ret = 1;
  else if (a.number > b.number) ret = 1;
  else if (a.number < b.number) ret = -1;
  return ret;
}).map((course, idx) => (
  <Course
    data={course}
    key={course.title}
    last={idx === courses.length - 1}
  />
));

/**
 * The resume's list of selected courses.
 *
 * @param {Object} props
 * @param {Object[]} props.data - The courses, as `Course` takes them, with their `university`.
 * @returns {JSX.Element}
 */
const Courses = ({ data }) => (
  <div className="courses">
    <div className="link-to" id="courses" />
    <div className="title">
      <h3>Selected Courses</h3>
    </div>
    <ul className="course-list">
      {getRows(data)}
    </ul>
  </div>
);

Courses.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    title: PropTypes.string,
    number: PropTypes.string,
    link: PropTypes.string,
    university: PropTypes.string,
  })),
};

Courses.defaultProps = {
  data: [],
};

export default Courses;
