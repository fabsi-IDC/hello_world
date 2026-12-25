import React from "react";
import { Link } from "react-router-dom";
import { PageExtras } from "../extensions.runtime";
import { TableBlock } from "../components/runtime/TableBlock";
import { MethodButton } from "../components/MethodButton";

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
            <h2 id="g2heading">
              <span id="g2marker" />
              User directory
            </h2>
            <div id="g2scroll">
              <TableBlock id="table-user-5" className="has-data-binding" styles={{"width": "100%", "minHeight": "400px"}} title="Team directory" options={{
            "showHeader": true,
            "stripedRows": false,
            "showPagination": true,
            "rowsPerPage": 5,
            "actionButtons": true,
            "columns": [
              {
                "label": "Username",
                "column_type": "field",
                "field": "username",
                "type": "str",
                "required": true
              },
              {
                "label": "First name",
                "column_type": "field",
                "field": "firstName",
                "type": "str",
                "required": true
              },
              {
                "label": "Last name",
                "column_type": "field",
                "field": "lastName",
                "type": "str",
                "required": true
              },
              {
                "label": "Email",
                "column_type": "field",
                "field": "email",
                "type": "str",
                "required": true
              }
            ],
            "formColumns": [
              {
                "column_type": "field",
                "field": "username",
                "label": "username",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "email",
                "label": "email",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "firstName",
                "label": "firstName",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "lastName",
                "label": "lastName",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "studentId",
                "label": "studentId",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "degreeProgram",
                "label": "degreeProgram",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "examinationRegulations",
                "label": "examinationRegulations",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "anonymized",
                "label": "anonymized",
                "type": "bool",
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "lookup",
                "path": "projectmember",
                "field": "projectmember",
                "lookup_field": "email",
                "target_field": "id",
                "target_type": "int",
                "entity": "ProjectMember",
                "type": "list",
                "required": false
              }
            ]
          }} dataBinding={{"entity": "User", "endpoint": "/user/", "row_key_fields": ["id"]}} />
            </div>
          </div>
          <div id="i1iqzv">
            <span id="g2help">
              Select a user for project actions.
            </span>
            <MethodButton id="i0nf81" className="action-button-component" endpoint="/user/{user_id}/methods/editProject/" label="Edit project" parameters={[{"name": "project", "type": "Project", "required": true, "inputKind": "lookup", "entity": "Project", "lookupField": "title"}]} isInstanceMethod={true} instanceSourceTableId="table-user-5" />
            <MethodButton id="i0nf81-2" className="action-button-component" endpoint="/user/{user_id}/methods/createProject/" label="Create project" isInstanceMethod={true} instanceSourceTableId="table-user-5" />
          </div>
        </main>
      </div>
      <PageExtras page="User" />
    </div>
  );
};

export default User;
