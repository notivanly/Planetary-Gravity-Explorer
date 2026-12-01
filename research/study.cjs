// AI-assisted educational benchmark draft. Run from repo root with Node.js.
const fs=require('node:fs'), path=require('node:path');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
function slice(a,b){const i=html.indexOf(a),j=html.indexOf(b,i+1);if(i<0||j<0)throw Error('Source markers missing');return html.slice(i,j);}
function save(rows){fs.writeFileSync(path.join(__dirname,'results.csv'),rows.map(r=>r.join(',')).join('\n')+'\n');}
const PL=new Function(slice('var PL = [','var gE =')+';return PL')();
const rows=[['planet','height_m','height_over_radius','constant_g_speed_m_s','inverse_square_speed_m_s','relative_speed_error']];
for(const p of PL){const R=p.R*1000;for(const h of [10,100,1000,10000,100000,.01*R,.1*R]){const v0=Math.sqrt(2*p.g*h),v1=Math.sqrt(2*p.mu*h/(R*(R+h)));const err=v0/v1-1;if(Math.abs(err-(Math.sqrt(1+h/R)-1))>1e-12)throw Error('Identity check failed');rows.push([p.name,h,h/R,v0,v1,err]);}}save(rows);
