import React from "react";
import { Link } from "react-router-dom";
import { PageExtras } from "../extensions.runtime";
import { DemoDirectory } from "../components/DemoDirectory";

const Project: React.FC = () => {
  return (
    <div id="page-project-4">
      <div id="imcoma">
        <nav id="ii558l">
          <h2 id="i1vr4y">
            <span id="g1logo">
              ✳
            </span>
            Besser+n8n
          </h2>
          <div id="iuerig">
            <Link to="/appointment" id="i8cweo">
              Appointments
            </Link>
            <Link to="/project" id="izx0xs">
              Projects
            </Link>
            <Link to="/user" id="ibfn5d">
              Users
            </Link>
          </div>
          <div id="inmikd">
            Student workspace
          </div>
        </nav>
        <main id="in6ngt">
          <div id="g1banner">
            <div id="g1art" aria-hidden="true">
              <div id="g1sun" />
              <div id="g1arc0" />
              <div id="g1arc1" />
              <div id="g1arc2" />
              <div id="g1arc3" />
              <div id="g1arc4" />
              <div id="g1arc5" />
              <div id="g1arc6" />
              <div id="g1arc7" />
              <div id="g1arc8" />
              <div id="g1arc9" />
              <div id="g1hill" />
            </div>
            <div id="g1copy">
              <div id="g1over">
                STUDENT PROJECTS   /   WORKSPACE
              </div>
              <h1 id="inic9f">
                Projects
              </h1>
              <p id="iay198">
                Track project progress from proposal to completion.
              </p>
            </div>
          </div>
          <div id="g1panel">
            <DemoDirectory kind="project" heading="Project directory" index={1} />
          </div>
        </main>
      </div>
      <PageExtras page="Project" />
    </div>
  );
};

export default Project;
