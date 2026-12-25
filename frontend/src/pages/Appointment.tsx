import React from "react";
import { Link } from "react-router-dom";
import { PageExtras } from "../extensions.runtime";
import { TableBlock } from "../components/runtime/TableBlock";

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
            <h2 id="g0heading">
              <span id="g0marker" />
              Project schedule
            </h2>
            <div id="g0scroll">
              <TableBlock id="table-appointment-3" className="has-data-binding" styles={{"width": "100%", "minHeight": "400px"}} title="Project schedule" options={{
            "showHeader": true,
            "stripedRows": false,
            "showPagination": true,
            "rowsPerPage": 5,
            "actionButtons": true,
            "columns": [
              {
                "label": "Name",
                "column_type": "field",
                "field": "name",
                "type": "str",
                "required": true
              },
              {
                "label": "Description",
                "column_type": "field",
                "field": "description",
                "type": "str",
                "required": true
              },
              {
                "label": "Type",
                "column_type": "field",
                "field": "type",
                "type": "enum",
                "options": [
                  "deadline",
                  "meeting",
                  "groupMeeting",
                  "template"
                ],
                "required": true
              },
              {
                "label": "Start",
                "column_type": "field",
                "field": "start",
                "type": "str",
                "required": true
              },
              {
                "label": "End",
                "column_type": "field",
                "field": "end",
                "type": "str",
                "required": true
              },
              {
                "label": "Project ID",
                "column_type": "field",
                "field": "projectId",
                "type": "str",
                "required": true
              }
            ],
            "formColumns": [
              {
                "column_type": "field",
                "field": "name",
                "label": "name",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "description",
                "label": "description",
                "type": "str",
                "required": false,
                "defaultValue": null,
                "nullable": true
              },
              {
                "column_type": "field",
                "field": "type",
                "label": "type",
                "type": "enum",
                "required": true,
                "defaultValue": null,
                "options": [
                  "deadline",
                  "meeting",
                  "groupMeeting",
                  "template"
                ],
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "start",
                "label": "start",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "end",
                "label": "end",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "projectId",
                "label": "projectId",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              }
            ]
          }} dataBinding={{"entity": "Appointment", "endpoint": "/appointment/", "row_key_fields": ["id"]}} />
            </div>
          </div>
        </main>
      </div>
      <PageExtras page="Appointment" />
    </div>
  );
};

export default Appointment;
