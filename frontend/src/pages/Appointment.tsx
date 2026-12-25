import React from "react";
import { Link } from "react-router-dom";
import { PageExtras } from "../extensions.runtime";
import { DemoDirectory } from "../components/DemoDirectory";

const Appointment: React.FC = () => {
  return (
    <div id="page-appointment-3">
      <div id="ipw6az">
        <nav id="i392pq">
          <h2 id="iyr5v4">
            <span id="g0logo">
              ✳
            </span>
            Besser+n8n
          </h2>
          <div id="ia33ns">
            <Link to="/appointment" id="irzqof">
              Appointments
            </Link>
            <Link to="/project" id="iobrmw">
              Projects
            </Link>
            <Link to="/user" id="i8rbqi">
              Users
            </Link>
          </div>
          <div id="iyuz1c">
            Student workspace
          </div>
        </nav>
        <main id="i6nrxl">
          <div id="g0banner">
            <div id="g0art" aria-hidden="true">
              <div id="g0sun" />
              <div id="g0arc0" />
              <div id="g0arc1" />
              <div id="g0arc2" />
              <div id="g0arc3" />
              <div id="g0arc4" />
              <div id="g0arc5" />
              <div id="g0arc6" />
              <div id="g0arc7" />
              <div id="g0arc8" />
              <div id="g0arc9" />
              <div id="g0hill" />
            </div>
            <div id="g0copy">
              <div id="g0over">
                STUDENT PROJECTS   /   SCHEDULE
              </div>
              <h1 id="i72o4l">
                Appointments
              </h1>
              <p id="i14uya">
                Plan meetings and track deadlines across your projects.
              </p>
            </div>
          </div>
          <div id="g0panel">
            <DemoDirectory kind="appointment" heading="Project schedule" index={0} />
          </div>
        </main>
      </div>
      <PageExtras page="Appointment" />
    </div>
  );
};

export default Appointment;
