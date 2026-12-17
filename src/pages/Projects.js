import React from 'react';
import { Link } from 'react-router-dom';

import Main from '../layouts/Main';

import Cell from '../components/Projects/Cell';
import data from '../data/projects';

/**
 * The page of projects.
 *
 * @returns {JSX.Element}
 */
const Projects = () => (
  <Main
    title="Projects"
    description="Learn about Ian Mackey's projects."
  >
    <article className="post" id="projects">
      <header>
        <div className="title">
          <h2 data-testid="heading"><Link to="/projects">Projects</Link></h2>
          <p>A selection of projects emblematic of my work</p>
        </div>
      </header>
      <section>
        {data.map((project) => (
          <Cell
            data={project}
            key={project.title}
          />
        ))}
      </section>
    </article>
  </Main>
);

export default Projects;
