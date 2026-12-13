import type { Article, Source } from './news';
export const demoSources: Source[] = [
 ['mizzima','Mizzima'],['dvb','Democratic Voice of Burma'],['irrawaddy','The Irrawaddy'],['bbc','BBC World']
].map(([id,name])=>({id:id??'',name:name??'',connector:id??'',enabled:true,last_collected_at:null,last_error:null,created_at:'2026-12-13T00:00:00Z'}));
const examples = [
 {title:'Displaced communities face growing humanitarian needs in Sagaing',category:'Humanitarian',region:'Sagaing',source_id:'mizzima',status:'review',summary_en:'Illustrative briefing: local reports describe pressure on essential supplies and access to shelter. Independent verification and editorial review are required.',summary_my:'နမူနာအကျဉ်းချုပ် — ဒေသတွင်း သတင်းများကို သီးခြားအတည်ပြုရန်နှင့် အယ်ဒီတာအဖွဲ့မှ ပြန်လည်သုံးသပ်ရန် လိုအပ်သည်။'},
 {title:'Myanmar border developments draw regional diplomatic attention',category:'Politics',region:'Shan',source_id:'dvb',status:'new'},
 {title:'Aid organizations assess access to affected communities in Rakhine',category:'Humanitarian',region:'Rakhine',source_id:'irrawaddy',status:'review'},
 {title:'Local markets adapt to changing trade conditions in Mandalay',category:'Economy',region:'Mandalay',source_id:'mizzima',status:'approved'},
 {title:'Civil society groups call for protection of displaced families',category:'Politics',region:'Yangon',source_id:'dvb',status:'review'},
 {title:'Environmental monitoring continues across northern Myanmar',category:'Environment',region:'Kachin',source_id:'bbc',status:'new'},
];
export const demoArticles: Article[] = examples.map((x,i)=>({id:`example-${i}`,title:x.title,category:x.category,region:x.region,source_id:x.source_id,status:x.status,url:'https://www.mizzima.com',content:'Illustrative article for the preview workspace. This is not a live or verified news report.',published_at:null,collected_at:'2026-12-13T00:00:00Z',summary_en:x.summary_en??null,summary_my:x.summary_my??null,ai_analyzed_at:x.summary_en?'2026-12-13T00:00:00Z':null,reviewed_at:null,reviewed_by:null,telegram_sent_at:null}));
