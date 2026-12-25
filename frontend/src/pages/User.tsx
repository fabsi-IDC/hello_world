import React from "react";
import { Link } from "react-router-dom";
import { PageExtras } from "../extensions.runtime";
import { DemoDirectory } from "../components/DemoDirectory";

const User: React.FC = () => {
  return (
    <div id="page-user-5">
      <div id="iagnzz">
        <nav id="isqxgx">
          <h2 id="icrdwn">
            <span id="g2logo">
              ✳
            </span>
            Besser+n8n
          </h2>
          <div id="inu8v8">
            <Link to="/appointment" id="icptux">
              Appointments
            </Link>
            <Link to="/project" id="icv4xa">
              Projects
            </Link>
            <Link to="/user" id="iavso1">
              Users
            </Link>
          </div>
          <div id="imo7oi">
            Student workspace
          </div>
        </nav>
        <main id="ihp1yu">
          <div id="g2banner">
            <div id="g2art" aria-hidden="true">
              <div id="g2sun" />
              <div id="g2arc0" />
              <div id="g2arc1" />
              <div id="g2arc2" />
              <div id="g2arc3" />
              <div id="g2arc4" />
              <div id="g2arc5" />
              <div id="g2arc6" />
              <div id="g2arc7" />
              <div id="g2arc8" />
              <div id="g2arc9" />
              <div id="g2hill" />
            </div>
            <div id="g2copy">
              <div id="g2over">
                STUDENT PROJECTS   /   PEOPLE
              </div>
              <h1 id="i0l81h">
                Users
              </h1>
              <p id="io87lg">
                Find people by name, username or email address.
              </p>
            </div>
          </div>
          <div id="g2panel">
            <DemoDirectory kind="user" heading="Team directory" index={2} />
          </div>
        </main>
      </div>
      <PageExtras page="User" />
    </div>
  );
};

export default User;
