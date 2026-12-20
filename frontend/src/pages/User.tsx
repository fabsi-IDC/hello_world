import React from "react";
import { useNavigate } from "react-router-dom";
import { PageExtras } from "../extensions.runtime";
import { TableBlock } from "../components/runtime/TableBlock";
import { MethodButton } from "../components/MethodButton";

const User: React.FC = () => {
  const navigate = useNavigate();
  return (
    <div id="page-user-5">
    <div id="iagnzz" style={{"height": "100vh", "fontFamily": "Arial, sans-serif", "display": "flex"}}>
      <nav id="isqxgx" style={{
          "width": "224px",
          "padding": "44px 20px 20px 20px",
          "display": "flex",
          "overflowY": "auto",
          "background": "linear-gradient(135deg, #4b3c82 0%, #5a3d91 100%)",
          "color": "white",
          "flexDirection": "column"
        }}>
        <h2 id="icrdwn" style={{"padding": "0 0 0 12px", "margin": "0px 0 42px 0", "fontSize": "22px", "fontWeight": "bold", "letterSpacing": "2px", "color": "#f4efff"}}>{"✦ BESSER"}</h2>
        <div id="inu8v8" style={{"display": "flex", "flexDirection": "column", "flex": "1"}}>
          <a id="icptux" style={{
              "padding": "10px 15px",
              "textDecoration": "none",
              "marginBottom": "5px",
              "display": "block",
              "background": "transparent",
              "color": "white",
              "borderRadius": "4px"
            }} onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); navigate("/appointment"); }} href="/appointment">{"Appointment"}</a>
          <a id="icv4xa" style={{
              "padding": "10px 15px",
              "textDecoration": "none",
              "marginBottom": "5px",
              "display": "block",
              "background": "transparent",
              "color": "white",
              "borderRadius": "4px"
            }} onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); navigate("/project"); }} href="/project">{"Project"}</a>
          <a id="iavso1" style={{
              "padding": "13px 15px 13px 15px",
              "fontWeight": "700",
              "textDecoration": "none",
              "marginBottom": "5px",
              "display": "block",
              "background": "#ffffff",
              "color": "#473082",
              "borderRadius": "10px 10px 10px 10px"
            }} onClick={(e) => { if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; e.preventDefault(); navigate("/user"); }} href="/user">{"User"}</a>
        </div>
        <p id="imo7oi" style={{"fontSize": "11px", "paddingTop": "20px", "marginTop": "auto", "textAlign": "center", "opacity": "0.8", "borderTop": "1px solid rgba(255,255,255,0.2)"}}>{"© 2026 BESSER. All rights reserved."}</p>
      </nav>
      <main id="ihp1yu" style={{"padding": "52px 40px 40px 40px", "overflowY": "auto", "background": "#f5f5fc", "flex": "1"}}>
        <h1 id="i0l81h" style={{"fontSize": "42px", "fontFamily": "Georgia, serif", "letterSpacing": "-1px", "marginTop": "0", "marginBottom": "10px", "color": "#251e49"}}>{"Users"}</h1>
        <p id="io87lg" style={{"margin": "0 0 32px 0", "fontSize": "16px", "lineHeight": "24px", "color": "#585673"}}>{"Find team members by username or email address."}</p>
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
        <div id="i1iqzv" style={{"marginTop": "20px", "display": "flex", "flexWrap": "wrap", "gap": "10px"}}>
          <MethodButton id="i0nf81" className="action-button-component" style={{
              "padding": "6px 14px",
              "fontSize": "13px",
              "fontWeight": "600",
              "textDecoration": "none",
              "letterSpacing": "0.01em",
              "display": "flex",
              "cursor": "pointer",
              "transition": "background 0.2s",
              "background": "linear-gradient(90deg, #2563eb 0%, #1e40af 100%)",
              "color": "#fff",
              "borderRadius": "4px",
              "border": "none",
              "boxShadow": "0 1px 4px rgba(37,99,235,0.10)",
              "alignItems": "center"
            }} endpoint="/user/{user_id}/methods/editProject/" label="+ editProject" parameters={[{"name": "project", "type": "Project", "required": true, "inputKind": "lookup", "entity": "Project", "lookupField": "title"}]} isInstanceMethod={true} instanceSourceTableId="table-user-5" />
          <MethodButton id="i0nf81-2" className="action-button-component" style={{
              "padding": "6px 14px",
              "fontSize": "13px",
              "fontWeight": "600",
              "textDecoration": "none",
              "letterSpacing": "0.01em",
              "display": "flex",
              "cursor": "pointer",
              "transition": "background 0.2s",
              "background": "linear-gradient(90deg, #2563eb 0%, #1e40af 100%)",
              "color": "#fff",
              "borderRadius": "4px",
              "border": "none",
              "boxShadow": "0 1px 4px rgba(37,99,235,0.10)",
              "alignItems": "center"
            }} endpoint="/user/{user_id}/methods/createProject/" label="+ createProject" isInstanceMethod={true} instanceSourceTableId="table-user-5" />
        </div>
      </main>
    </div>
      <PageExtras page="User" />
    </div>
  );
};

export default User;
