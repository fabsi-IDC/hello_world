import React from "react";
import { useNavigate } from "react-router-dom";
import { PageExtras } from "../extensions.runtime";
import { TableBlock } from "../components/runtime/TableBlock";

const Project: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div id="page-project-4">
    <div id="imcoma" style={{"height": "100vh", "fontFamily": "Arial, sans-serif", "display": "flex"}}>
      <nav id="ii558l" style={{
          "width": "224px",
          "padding": "44px 20px 20px 20px",
          "display": "flex",
          "overflowY": "auto",
          "background": "linear-gradient(135deg, #4b3c82 0%, #5a3d91 100%)",
          "color": "white",
          "flexDirection": "column"
        }}>
        <h2 id="i1vr4y" style={{"padding": "0 0 0 12px", "margin": "0px 0 42px 0", "fontSize": "22px", "fontWeight": "bold", "letterSpacing": "2px", "color": "#f4efff"}}>{"✦ BESSER"}</h2>
        <div id="iuerig" style={{"display": "flex", "flexDirection": "column", "flex": "1"}}>
          <a id="i8cweo" style={{
              "padding": "10px 15px",
              "textDecoration": "none",
              "marginBottom": "5px",
              "display": "block",
              "background": "transparent",
              "color": "white",
              "borderRadius": "4px"
            }} onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); navigate("/appointment"); }} href="/appointment">{"Appointment"}</a>
          <a id="izx0xs" style={{
              "padding": "13px 15px 13px 15px",
              "fontWeight": "700",
              "textDecoration": "none",
              "marginBottom": "5px",
              "display": "block",
              "background": "#ffffff",
              "color": "#473082",
              "borderRadius": "10px 10px 10px 10px"
            }} onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); navigate("/project"); }} href="/project">{"Project"}</a>
          <a id="ibfn5d" style={{
              "padding": "10px 15px",
              "textDecoration": "none",
              "marginBottom": "5px",
              "display": "block",
              "background": "transparent",
              "color": "white",
              "borderRadius": "4px"
            }} onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); navigate("/user"); }} href="/user">{"User"}</a>
        </div>
        <p id="inmikd" style={{"fontSize": "11px", "paddingTop": "20px", "marginTop": "auto", "textAlign": "center", "opacity": "0.8", "borderTop": "1px solid rgba(255,255,255,0.2)"}}>{"© 2026 BESSER. All rights reserved."}</p>
      </nav>
      <main id="in6ngt" style={{"padding": "52px 40px 40px 40px", "overflowY": "auto", "background": "#f5f5fc", "flex": "1"}}>
        <h1 id="inic9f" style={{"fontSize": "42px", "fontFamily": "Georgia, serif", "letterSpacing": "-1px", "marginTop": "0", "marginBottom": "10px", "color": "#251e49"}}>{"Projects"}</h1>
        <p id="iay198" style={{"margin": "0 0 32px 0", "fontSize": "16px", "lineHeight": "24px", "color": "#585673"}}>{"Use the project ID to find related appointments in the schedule."}</p>
        <TableBlock id="table-project-4" className="has-data-binding" styles={{"width": "100%", "minHeight": "400px"}} title="Project directory" options={{
            "showHeader": true,
            "stripedRows": false,
            "showPagination": true,
            "rowsPerPage": 5,
            "actionButtons": true,
            "columns": [
              {
                "label": "Title",
                "column_type": "field",
                "field": "title",
                "type": "str",
                "required": true
              },
              {
                "label": "Project ID",
                "column_type": "field",
                "field": "id",
                "type": "int",
                "required": true
              },
              {
                "label": "Status",
                "column_type": "field",
                "field": "status",
                "type": "str",
                "required": true
              },
              {
                "label": "Deadline",
                "column_type": "field",
                "field": "deadline",
                "type": "str",
                "required": true
              }
            ],
            "formColumns": [
              {
                "column_type": "field",
                "field": "title",
                "label": "title",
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
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "project_type",
                "label": "project_type",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "start_date",
                "label": "start_date",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "deadline",
                "label": "deadline",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              },
              {
                "column_type": "field",
                "field": "status",
                "label": "status",
                "type": "str",
                "required": true,
                "defaultValue": null,
                "nullable": false
              }
            ]
          }} dataBinding={{"entity": "Project", "endpoint": "/project/", "row_key_fields": ["id"]}} />
      </main>
    </div>
      <PageExtras page="Project" />
    </div>
  );
};

export default Project;
