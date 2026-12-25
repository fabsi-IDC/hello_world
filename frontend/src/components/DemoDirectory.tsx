import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import "./DemoDirectory.css";

type Kind = "user" | "project" | "appointment";
type Row = Record<string, string>;
type Store = Record<Kind, Row[]>;
const key = "hello_world.student-demo.v1";
const initial: Store = {
  user: [
    ["Mia","Keller","mia.k"], ["Sam","Hart","sam.h"], ["Asha","Rao","asha.r"], ["Leo","Chen","leo.c"]
  ].map(([first,last,username]) => ({id:username,first,last,username,email:username+"@example.org"})),
  project: [
    ["P-101","Accessible interfaces","Registered","2027-02-26"],
    ["P-102","Urban mobility","Proposed","2027-03-12"],
    ["P-103","Digital archives","Evaluated","2027-01-21"],
    ["P-104","Campus wayfinding","Completed","2026-12-10"]
  ].map(([id,title,status,deadline])=>({id,title,status,deadline})),
  appointment: [
    ["Prototype review","Meeting","P-101","2027-01-14T10:00","2027-01-14T11:00","Review keyboard navigation"],
    ["Research seminar","Group meeting","P-102","2027-01-16T14:00","2027-01-16T15:30","Present initial findings"],
    ["Final submission","Deadline","P-103","2027-01-21T16:00","2027-01-21T17:00","Submit the paper"],
    ["Thesis check-in","Meeting","P-101","2027-01-25T09:00","2027-01-25T09:45","Discuss feedback"]
  ].map(([name,type,projectId,start,end,description])=>({id:name,name,type,projectId,start,end,description}))
};

function load(): Store {
  try {
    const saved = JSON.parse(localStorage.getItem(key) || "null");
    if (saved && Object.keys(initial).every(k=>Array.isArray(saved[k]))) return saved;
  } catch { /* Private browsing may restrict storage. */ }
  return initial;
}
function recordName(row: Row) {
  return row.title || row.name || row.first + " " + row.last + " (@" + row.username + ")";
}

const headers = {
  user: ["Name","Username","Email"],
  project: ["Title","Project ID","Status","Deadline"],
  appointment: ["Appointment","Project","Type","Starts","Ends"]
};
const date = (value:string) => new Date(value.includes("T") ? value : value+"T00:00")
  .toLocaleString("en-GB",{dateStyle:"medium",timeStyle:value.includes("T")?"short":undefined});

export function DemoDirectory({kind,heading,index}:{kind:Kind;heading:string;index:number}) {
  const [data,setData] = useState(load);
  const [query,search] = useState("");
  const [target,select] = useState<Row|null>(null);
  const [error,warn] = useState("");
  const [notice,announce] = useState("");
  const dialog = useRef<HTMLDialogElement>(null);
  const projects = new Map(data.project.map(p=>[p.id,p.title]));
  const projectName = (row:Row)=>projects.get(row.projectId) || "Unassigned";
  const linked = target && kind==="project" && data.appointment.some(a=>a.projectId===target.id);
  const rows = data[kind].filter(row=>[...Object.values(row),kind==="appointment"?projectName(row):""]
    .join(" ").toLowerCase().includes(query.trim().toLowerCase()));
  function open(row:Row|null) {
    dialog.current?.querySelector("form")?.reset();
    select(row);
    warn("");
    dialog.current?.showModal();
  }
  function submit(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const next = {...data};
    if(target) {
      next[kind]=data[kind].filter(r=>r.id!==target.id);
      if(linked) next.appointment=data.appointment.map(a=>a.projectId===target.id?{...a,projectId:""}:a);
    } else {
      const row:Row={};
      new FormData(e.currentTarget).forEach((value,k)=>{row[k]=String(value).trim();});
      if(Object.keys(row).some(k=>k!=="description" && !row[k])) return warn("Complete all required fields.");
      if(kind==="appointment" && row.end<=row.start) return warn("End time must be after start time.");
      if(kind==="user" && data.user.some(u=>["username","email"].some(k=>u[k].toLowerCase()===row[k].toLowerCase())))
        return warn("That username or email is already in use.");
      row.id=kind==="project" ? "P-"+(1+Math.max(100,...data.project.map(p=>Number(p.id.slice(2))))) : crypto.randomUUID();
      next[kind]=[row,...data[kind]];
      search("");
    }
    const message = kind[0].toUpperCase()+kind.slice(1)+(target?" deleted.":" created.");
    try { localStorage.setItem(key,JSON.stringify(next)); announce(message); }
    catch { announce(message+" Browser storage unavailable. Changes last only on this page."); }
    setData(next);
    dialog.current?.close();
  }
  const action=(target?"Delete ":"Create ")+kind;
  return <section className={"demo demo-"+kind} aria-labelledby={"g"+index+"heading"}>
    <div className="tools">
      <h2 id={"g"+index+"heading"}><span id={"g"+index+"marker"}/>{heading} <small>{rows.length}</small></h2>
      <input type="search" aria-label={"Search "+kind+"s"} placeholder={"Search "+kind+"s"} value={query} onChange={e=>search(e.target.value)}/>
      <button className="primary" onClick={()=>open(null)}>Create {kind}</button>
    </div>
    <div className="records">
      <table aria-label={heading}>
        <thead><tr>{headers[kind].map(h=><th key={h}>{h}</th>)}<th>Actions</th></tr></thead>
        <tbody>{rows.map(r=><tr key={r.id}>
          {kind==="user" ? <><td><span className="avatar">{r.first[0]}{r.last[0]}</span>{r.first} {r.last}</td><td>{r.username}</td><td>{r.email}</td></> :
           kind==="project" ? <><td>{r.title}</td><td>{r.id}</td><td><span className="pill" data-tone={r.status}>{r.status}</span></td><td>{date(r.deadline)}</td></> :
           <><td>{r.name}<span className="detail">{r.description}</span></td><td>{projectName(r)}</td><td><span className="pill" data-tone={r.type}>{r.type}</span></td><td>{date(r.start)}</td><td>{date(r.end)}</td></>}
          <td><button className="remove" aria-label={"Delete "+recordName(r)} onClick={()=>open(r)}>Delete</button></td>
        </tr>)}</tbody>
      </table>
      {!rows.length && <p>{query?"No matches. Try another search.":"No "+kind+"s yet."}</p>}
    </div>
    <div className="foot">Demo data · Saved in this browser only <span role="status">{notice}</span></div>
    <dialog ref={dialog} aria-labelledby="dialog-heading">
      <form onSubmit={submit} key={target?.id||"new"}>
        <h2 id="dialog-heading">{action}</h2>
        {target ? <p>Delete “{recordName(target)}”? {linked && "Linked appointments will remain as unassigned."}</p> :
         kind==="user" ? <>
          <label>First name<input name="first" required/></label><label>Last name<input name="last" required/></label>
          <label>Username<input name="username" required/></label><label>Email<input name="email" type="email" required/></label>
         </> : kind==="project" ? <>
          <label>Title<input name="title" required/></label>
          <label>Status<select name="status">{["Proposed","Registered","Evaluated","Completed"].map(s=><option key={s}>{s}</option>)}</select></label>
          <label>Deadline<input type="date" name="deadline" required/></label>
         </> : <>
          <label>Appointment name<input name="name" required/></label>
          <label>Project<select name="projectId" required><option value="">Select a project</option>{data.project.map(p=><option value={p.id} key={p.id}>{p.title} · {p.id}</option>)}</select></label>
          {!data.project.length && <Link to="/project">Create a project first</Link>}
          <label>Type<select name="type">{["Meeting","Group meeting","Deadline","Template"].map(s=><option key={s}>{s}</option>)}</select></label>
          <label>Starts<input name="start" type="datetime-local" required/></label>
          <label>Ends<input name="end" type="datetime-local" required/></label>
          <label>Description (optional)<textarea name="description" rows={2}/></label>
         </>}
        {error && <p role="alert">{error}</p>}
        <div className="buttons"><button type="button" onClick={()=>dialog.current?.close()}>Cancel</button><button type="submit" className={target?"danger":"primary"}>{action}</button></div>
      </form>
    </dialog>
  </section>;
}
