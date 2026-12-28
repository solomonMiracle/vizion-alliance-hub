import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { LoadError, MissingPage, AssetLogo } from "@/components/site";
import { articlesQuery, researchQuery } from "@/lib/queries";
import { pageHead } from "@/lib/content";
import { ImmersiveHero } from "@/components/immersive-hero";
import { publicationReferences, publicationUrl, publicationKey } from "@/lib/publications";
import { editorialImages, conferencePhotos } from "@/components/visual-language";

export const Route = createFileRoute("/")({
  loader: async ({context}) => { await context.queryClient.prefetchQuery(researchQuery()); },
  head: () => pageHead("International Research & Innovation Alliance",
    "An international research, innovation and collaboration network connecting researchers, innovators, entrepreneurs, companies and institutions.", false, "/"),
  component: Home, errorComponent: LoadError, notFoundComponent: MissingPage,
});

const selectedPublications = [...publicationReferences.filter(p=>["10.3390/telecom7060157","10.3390/jimaging12020068","10.1007/978-3-031-89537-1_11"].includes(p.doi??""))];
const verifiedCount = publicationReferences.filter(p => (p.status ?? "Published") === "Published").length;
function compactAuthors(authors:string) {
  const list=authors.split(",").map(name=>name.trim());
  return list.length > 3 ? list[0]+" et al." : authors;
}

function Home() {
  const researchResult = useQuery({...researchQuery(), retry:false});
  const research = researchResult.data ?? [];
  const news = useQuery({...articlesQuery(), retry: false});
  const latest = news.data?.find(n=>n.category !== "Publication");
  return <>
    <ImmersiveHero />
    <section className="benchmark-intro container" id="discover" aria-labelledby="benchmark-intro-title">
      <div>
        <span className="quiet-label">ASSET VIZION ALLIANCE</span>
        <h2 id="benchmark-intro-title">Science advances when ideas connect.</h2>
      </div>
      <div>
        <p>We are an international research and innovation network connecting researchers, engineers, innovators and institutions across disciplines and borders. Our collaboration with ASSET brings interdisciplinary science and engineering into a wider community for research, knowledge exchange and innovation.</p>
        <Link className="text-link" to="/about">Discover our purpose <ArrowRight size={17}/></Link>
      </div>
      <div className="benchmark-pathways">
        <Link to="/research"><strong>{research.length ? research.length + " research areas" : "Research areas"}</strong><span>Explore our planned research priorities</span><ArrowRight aria-hidden="true" size={21}/></Link>
        <Link to="/research/publications"><strong>{publicationReferences.length} scholarly records</strong><span>{verifiedCount} verified published works in the catalogue</span><ArrowRight aria-hidden="true" size={21}/></Link>
        <Link to="/affiliated-members"><strong>People &amp; affiliations</strong><span>Discover the research community</span><ArrowRight aria-hidden="true" size={21}/></Link>
      </div>
    </section>

    <section className="benchmark-research" aria-labelledby="benchmark-research-title">
      <div className="container">
        <div className="benchmark-section-heading">
          <div><span className="quiet-label">Research and innovation</span><h2 id="benchmark-research-title">From discovery to impact.</h2></div>
          <Link to="/research" className="text-link">All research priorities <ArrowRight size={17}/></Link>
        </div>
        <div className="benchmark-research-grid">
          <figure className="quiet-photo motion-surface">
            <div className="quiet-photo-frame"><img src={editorialImages.hero} alt="Illustrative contemporary robotics and engineering laboratory" width={1672} height={941} loading="lazy" decoding="async"/></div>
            <figcaption>Illustrative research imagery</figcaption>
          </figure>
          <ul className="benchmark-topics">
            {!research.length && <li><Link to="/research"><span>Explore research priorities</span><ArrowUpRight size={18} aria-hidden="true"/></Link></li>}
            {research.map(r=><li key={r.slug}><Link to="/research/$slug" params={{slug:r.slug}}><span>{r.title}</span><ArrowUpRight size={18} aria-hidden="true"/></Link></li>)}
          </ul>
        </div>
      </div>
    </section>

    <section className="quiet-publications benchmark-publications">
      <div className="container quiet-publications-inner">
        <div className="quiet-publications-heading">
          <span className="quiet-label">Research publications</span>
          <h2>Knowledge worth sharing.</h2>
          <p>Explore published research by our community and collaborators, from intelligent networks and medical AI to applied computer vision. All records retain their authors, original sources and publication status.</p>
          <Link to="/research/publications" className="button primary">Browse publications <ArrowRight size={17}/></Link>
        </div>
        <div className="quiet-papers">
          {selectedPublications.map(p=><article key={publicationKey(p)} className="quiet-paper">
            <span>{p.type} · {p.year} · {p.theme}</span>
            <h3><a href={publicationUrl(p)} target="_blank" rel="noopener noreferrer">{p.title} <ArrowUpRight size={16} aria-hidden="true"/></a></h3>
            <p>{compactAuthors(p.authors)} · {p.venue}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className="documentary-collaboration" aria-labelledby="benchmark-network-title">
      <div className="container documentary-collaboration-inner">
        <figure className="documentary-figure motion-surface">
          <div className="documentary-photo-frame"><img src={conferencePhotos.group.src} width={conferencePhotos.group.width} height={conferencePhotos.group.height} alt={conferencePhotos.group.alt} loading="lazy" decoding="async"/></div>
          <figcaption>{conferencePhotos.group.caption}</figcaption>
        </figure>
        <div className="documentary-collaboration-copy">
          <h2 id="benchmark-network-title">A world of expertise.<br/>A shared purpose.</h2>
          <p>Our global community brings together research, engineering and innovation expertise. Discover the people, affiliations and opportunities for cross-disciplinary exchange.</p>
          <Link to="/affiliated-members" className="button gallery-button-white">Meet our community</Link>
        </div>
      </div>
    </section>

    <section className="benchmark-connection container" aria-labelledby="benchmark-connection-title">
      <div className="benchmark-section-heading">
        <div><span className="quiet-label">Knowledge exchange</span><h2 id="benchmark-connection-title">Connected by collaboration.</h2></div>
        <Link to="/programmes" className="text-link">Explore programmes <ArrowRight size={17}/></Link>
      </div>
      <div className="benchmark-connection-grid">
        <div className="quiet-partner">
          <div className="quiet-partner-mark"><AssetLogo/></div>
          <h3>ASSET</h3>
          <p>Adaptive and Sustainable Science, Engineering and Technology supports interdisciplinary dialogue and knowledge exchange through its relationship with the Alliance.</p>
          <a className="text-link" href="https://assetgrp.org/" target="_blank" rel="noopener noreferrer">Visit ASSET <ArrowUpRight size={16}/></a>
        </div>
        <div className="quiet-partner">
          <div className="quiet-vx-mark" aria-hidden="true"><span>VX</span></div>
          <h3>VX International Tech Conference &amp; Business Summit</h3>
          <p>The Alliance launched at VX in Manchester in December 2026. VX is an independent conference platform connecting research, enterprise and industry.</p>
          <Link to="/programmes" className="text-link">Explore knowledge exchange <ArrowRight size={16}/></Link>
        </div>
      </div>
    </section>

    <section className="benchmark-insights" aria-labelledby="benchmark-insights-title">
      <div className="container">
        <div className="benchmark-section-heading">
          <div><span className="quiet-label">Insights and events</span><h2 id="benchmark-insights-title">Research in conversation.</h2></div>
          <Link to="/news" className="text-link">News and updates <ArrowRight size={17}/></Link>
        </div>
        <div className="benchmark-insights-grid">
          <figure className="documentary-figure motion-surface">
            <div className="documentary-photo-frame"><img src={conferencePhotos.discussion.src} width={conferencePhotos.discussion.width} height={conferencePhotos.discussion.height} alt={conferencePhotos.discussion.alt} loading="lazy" decoding="async"/></div>
            <figcaption>{conferencePhotos.discussion.caption}</figcaption>
          </figure>
          <div className="benchmark-story">
            {latest ? <><span className="quiet-label">{latest.category}</span><h3><Link to="/news/$slug" params={{slug:latest.slug}}>{latest.title}</Link></h3><p>{latest.summary}</p><Link to="/news/$slug" params={{slug:latest.slug}} className="text-link">Read the story <ArrowRight size={17}/></Link></> : <><span className="quiet-label">December 2026 · Manchester</span><h3>The launch of the Alliance.</h3><p>ASSET VIZION ALLIANCE launched at VX International Tech Conference &amp; Business Summit, bringing a new focus to international research and innovation collaboration.</p><Link to="/news" className="text-link">Explore announcements <ArrowRight size={17}/></Link></>}
          </div>
        </div>
      </div>
    </section>

    <section className="quiet-closing benchmark-closing" aria-labelledby="benchmark-join-title">
      <div className="container">
        <h2 id="benchmark-join-title">Help shape what comes next.</h2>
        <div className="benchmark-audiences">
          <Link to="/membership"><strong>Researchers &amp; innovators</strong><span>Explore membership</span><ArrowRight size={20}/></Link>
          <Link to="/contact" search={{enquiry:"Institutional Partnerships"}}><strong>Universities &amp; institutions</strong><span>Discuss a partnership</span><ArrowRight size={20}/></Link>
          <Link to="/contact" search={{enquiry:"Technical and Innovation Collaboration"}}><strong>Industry &amp; enterprise</strong><span>Explore technical collaboration</span><ArrowRight size={20}/></Link>
        </div>
      </div>
    </section>
  </>;
}
