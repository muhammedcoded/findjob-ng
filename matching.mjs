const STOP=new Set('a an and are as at be by for from has have in into is it of on or the to with will this that your you our we they their role job work experience skills requirements responsibilities'.split(' '));
export function tokens(value){return String(value||'').toLowerCase().normalize('NFKD').replace(/[^a-z0-9+#.\s-]/g,' ').split(/[\s-]+/).filter(x=>x.length>2&&!STOP.has(x));}
export function resumeMatch(jobText,candidateText){const job=tokens(jobText),candidate=new Set(tokens(candidateText));const unique=[...new Set(job)];if(!unique.length)return {score:0,matched:[],missing:[],method:'keyword-overlap'};const matched=unique.filter(x=>candidate.has(x)),missing=unique.filter(x=>!candidate.has(x));const score=Math.round(100*matched.length/unique.length);return {score,matched:matched.slice(0,18),missing:missing.slice(0,12),method:'keyword-overlap'};}

const REQUIREMENT_STOP=new Set('and the with of in a an or to years year experience knowledge skills skill ability proficient proficiency strong good minimum must have at least required requirement requirements plus'.split(' '));
export function requirementMatches(requirement,candidateText){
 const normalize=value=>String(value||'').toLowerCase().normalize('NFKD').replace(/[’']/g,'').replace(/\+/g,' plus ').replace(/licence/g,'license').replace(/[^a-z0-9]+/g,' ').split(/\s+/).filter(token=>token.length>1&&!/^\d+$/.test(token)&&!REQUIREMENT_STOP.has(token));
 const required=[...new Set(normalize(requirement))],candidate=new Set(normalize(candidateText));
 return required.length>0&&required.every(token=>candidate.has(token));
}
