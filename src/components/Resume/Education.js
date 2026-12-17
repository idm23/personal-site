import React from 'react';
import PropTypes from 'prop-types';

import Degree from './Education/Degree';

/**
 * The resume's education section.
 *
 * @param {Object} props
 * @param {Object[]} props.data - The degrees, as `Degree` takes them.
 * @returns {JSX.Element}
 */
const Education = ({ data }) => (
  <div className="education">
    <div className="link-to" id="education" />
    <div className="title">
      <h3>Education</h3>
    </div>
    {data.map((degree) => (
      <Degree
        data={degree}
        key={degree.school}
      />
    ))}
  </div>
);

Education.propTypes = {
  data: PropTypes.arrayOf(PropTypes.shape({
    school: PropTypes.string,
    degree: PropTypes.string,
    link: PropTypes.string,
    year: PropTypes.number,
  })),
};

Education.defaultProps = {
  data: [],
};

export default Education;
