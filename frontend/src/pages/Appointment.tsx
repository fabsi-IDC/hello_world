import React from "react";
import { useNavigate } from "react-router-dom";
import { PageExtras } from "../extensions.runtime";
import { TableBlock } from "../components/runtime/TableBlock";

const Appointment: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div id="page-appointment-3">
    <div id="ipw6az" style={{"height": "100vh", "fontFamily": "Arial, sans-serif", "display": "flex"}}>
      <nav id="i392pq" style={{
          "width": "224px",
          "padding": "44px 20px 20px 20px",
          "display": "flex",
          "overflowY": "auto",
          "background": "linear-gradient(135deg, #4b3c82 0%, #5a3d91 100%)",
          "color": "white",
          "flexDirection": "column"
        }}>
        <h2 id="iyr5v4" style={{"padding": "0 0 0 12px", "margin": "0px 0 42px 0", "fontSize": "22px", "fontWeight": "bold", "letterSpacing": "2px", "color": "#f4efff"}}>{"✦ BESSER"}</h2>
        <div id="ia33ns" style={{"display": "flex", "flexDirection": "column", "flex": "1"}}>
          <a id="irzqof" style={{
              "padding": "13px 15px 13px 15px",
              "fontWeight": "700",
              "textDecoration": "none",
              "marginBottom": "5px",
              "display": "block",
              "background": "#ffffff",
              "color": "#473082",
              "borderRadius": "10px 10px 10px 10px"
            }} onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); navigate("/appointment"); }} href="/appointment">{"Appointment"}</a>
          <a id="iobrmw" style={{
              "padding": "10px 15px",
              "textDecoration": "none",
              "marginBottom": "5px",
              "display": "block",
              "background": "transparent",
              "color": "white",
              "borderRadius": "4px"
            }} onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); navigate("/project"); }} href="/project">{"Project"}</a>
          <a id="i8rbqi" style={{
              "padding": "10px 15px",
              "textDecoration": "none",
              "marginBottom": "5px",
              "display": "block",
              "background": "transparent",
              "color": "white",
              "borderRadius": "4px"
            }} onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); navigate("/user"); }} href="/user">{"User"}</a>
        </div>
        <p id="iyuz1c" style={{"fontSize": "11px", "paddingTop": "20px", "marginTop": "auto", "textAlign": "center", "opacity": "0.8", "borderTop": "1px solid rgba(255,255,255,0.2)"}}>{"© 2026 BESSER. All rights reserved."}</p>
      </nav>
      <main id="i6nrxl" style={{"padding": "52px 40px 40px 40px", "overflowY": "auto", "background": "#f5f5fc", "flex": "1"}}>
        <h1 id="i72o4l" style={{"fontSize": "42px", "fontFamily": "Georgia, serif", "letterSpacing": "-1px", "marginTop": "0", "marginBottom": "10px", "color": "#251e49"}}>{"Appointments"}</h1>
        <p id="i14uya" style={{"margin": "0 0 32px 0", "fontSize": "16px", "lineHeight": "24px", "color": "#585673"}}>{"Filter by project or sort by start time to plan your team’s schedule."}</p>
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
      </main>
    </div>
      <PageExtras page="Appointment" />
    </div>
  );
};

export default Appointment;
