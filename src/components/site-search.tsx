import { useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { researchQuery } from "@/lib/queries";
import { matchesPublication, publicationReferences, publicationKey } from "@/lib/publications";

const pages = [
  {to:"/about", title:"About the Alliance", keywords:"mission purpose vision ASSET VIZION"},
  {to:"/governance", title:"Governance and leadership", keywords:"chairs committee founder"},
  {to:"/affiliated-members", title:"People and affiliations", keywords:"members researchers experts team profiles"},
  {to:"/research", title:"Research and innovation", keywords:"topics priorities science technology"},
  {to:"/research/publications", title:"Research publications", keywords:"books papers journals articles proceedings DOI ISBN"},
  {to:"/network", title:"Global partnerships", keywords:"collaboration organisations university"},
  {to:"/programmes", title:"Programmes and knowledge exchange", keywords:"VX ASSET conferences events"},
  {to:"/membership", title:"Membership", keywords:"join apply benefits"},
  {to:"/news", title:"Insights and news", keywords:"announcements updates"},
  {to:"/contact", title:"Contact and collaboration", keywords:"enquiry research institution industry"},
] as const;

export function SiteSearch({ onOpen }: {onOpen?:()=>void}) {
  const [query,setQuery]=useState("");
  const dialog=useRef<HTMLDialogElement>(null);
  const searchButton=useRef<HTMLButtonElement>(null);
  const input=useRef<HTMLInputElement>(null);
  const term=query.trim();
  const research = useQuery({...researchQuery(),enabled:!!term,retry:false}).data ?? [];
  const pageResults=term ? pages.filter(p=>matchesPublication(term,[p.title,p.keywords])) : pages.filter(p=>["/research","/research/publications","/affiliated-members","/membership"].includes(p.to));
  const topicResults=term ? research.filter(r=>matchesPublication(term,[r.title,r.slug])) : [];
  const publicationResults=term ? publicationReferences.filter(p=>matchesPublication(term,[p.title,p.authors,p.theme,p.venue,p.doi??"",p.isbn??"",String(p.year)])) : [];
  function open() {
    onOpen?.();
    setQuery("");
    dialog.current?.showModal();
    input.current?.focus();
  }
  function close() { dialog.current?.close(); }
  return <>
    <button ref={searchButton} type="button" className="institute-search-button" onClick={open} aria-label="Search the website" aria-haspopup="dialog"><Search size={21}/></button>
    <dialog ref={dialog} className="institute-search-dialog" aria-labelledby="site-search-heading" onClose={()=>searchButton.current?.focus()}>
      <div className="institute-search-head"><h2 id="site-search-heading">Search the Alliance</h2><button type="button" aria-label="Close search" onClick={close}><X size={23}/></button></div>
      <label className="institute-search-input"><Search size={21} aria-hidden="true"/><input ref={input} type="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Research, people, publications…" aria-label="Search pages, research topics and publications"/></label>
      <div className="institute-search-results">
        <p role="status" className="institute-search-status">{term ? (pageResults.length+topicResults.length+publicationResults.length) + " matching results" : "Popular pages"}</p>
        {pageResults.map(p=><Link key={p.to} to={p.to} onClick={close}><span><small>Page</small><strong>{p.title}</strong></span><ArrowUpRight size={17}/></Link>)}
        {topicResults.map(r=><Link key={r.slug} to="/research/$slug" params={{slug:r.slug}} onClick={close}><span><small>Research area</small><strong>{r.title}</strong></span><ArrowUpRight size={17}/></Link>)}
        {publicationResults.slice(0,8).map(p=><Link key={publicationKey(p)} to="/research/publications" search={{q:p.doi??p.isbn??p.title}} onClick={close}><span><small>{p.type} · {p.year}</small><strong>{p.title}</strong></span><ArrowUpRight size={17}/></Link>)}
        {publicationResults.length>8 && <Link to="/research/publications" search={{q:term}} onClick={close}><span><strong>View all {publicationResults.length} matching publications</strong></span><ArrowUpRight size={17}/></Link>}
        {term && pageResults.length+topicResults.length+publicationResults.length===0 && <p className="institute-search-empty">No results found. Try a research area, author name, publication title or DOI.</p>}
      </div>
    </dialog>
  </>;
}
