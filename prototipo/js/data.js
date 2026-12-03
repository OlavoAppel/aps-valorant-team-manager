// Dados simulados + persistência em LocalStorage (chave "vtm")
const MAPAS=['Ascent','Bind','Haven','Lotus','Split','Sunset','Abyss'];
const AGENTES={Jett:'Duelista',Raze:'Duelista',Reyna:'Duelista',Sova:'Iniciador',Skye:'Iniciador',Fade:'Iniciador',Omen:'Controlador',Viper:'Controlador',Brimstone:'Controlador',Killjoy:'Sentinela',Cypher:'Sentinela',Sage:'Sentinela'};
const ADV=['Sul Gaming','Serra Esports','Litoral FC'];
const iso=(d,h=20)=>{const x=new Date();x.setDate(x.getDate()+d);const p=n=>String(n).padStart(2,'0');return `${x.getFullYear()}-${p(x.getMonth()+1)}-${p(x.getDate())}T${p(h)}:00`};
function seed(){
 const m=[['Ghost','Titular','Duelista'],['Nika','Titular','Iniciador'],['Roxo','Titular','Controlador'],['Trovão','Titular','Sentinela'],['Kiwi','Titular','Sentinela'],['Luma','Reserva','Duelista'],['Duda','Reserva','Controlador'],['Marcão','Treinador','—']]
  .map((x,i)=>({id:i+1,nick:x[0],email:x[0].toLowerCase().replace('ã','a')+'@pmp.com',papel:x[1],funcao:x[2]}));
 const nv='Avançado';
 return {sessao:null,time:{nome:'Pampa Esports',tag:'PMP'},membros:m,
  users:[{email:'manager@vtm.com',senha:'123',nome:'Olavo',perfil:'manager'},{email:'treinador@vtm.com',senha:'123',nome:'Marcão',perfil:'treinador'},
   ...m.filter(x=>x.papel=='Titular'||x.papel=='Reserva').map(x=>({email:x.email,senha:'123',nome:x.nick,perfil:'jogador',mid:x.id}))],
  dom:{1:[{a:'Jett',n:nv},{a:'Raze',n:'Intermediário'}],2:[{a:'Sova',n:nv},{a:'Skye',n:'Básico'}],3:[{a:'Omen',n:nv},{a:'Viper',n:'Intermediário'}],4:[{a:'Killjoy',n:nv},{a:'Cypher',n:'Básico'}],5:[{a:'Sage',n:nv},{a:'Fade',n:'Intermediário'}],6:[],7:[]},
  comps:[{id:1,nome:'Ascent padrão',mapa:'Ascent',esc:[[1,'Jett'],[2,'Sova'],[3,'Omen'],[4,'Killjoy'],[5,'Sage']]}],
  treinos:[{id:1,adv:'Sul Gaming',dt:iso(-3),fmt:2,mapas:['Ascent','Bind'],st:'Confirmado',res:[],obs:''},
   {id:2,adv:'Serra Esports',dt:iso(5,21),fmt:1,mapas:['Haven'],st:'Aguardando resposta',res:[],obs:''},
   {id:3,adv:'Litoral FC',dt:iso(3,19),fmt:1,mapas:['Lotus'],st:'Confirmado',res:[],obs:''}],
  camps:[{id:1,nome:'Copa Pampa',ini:iso(1).slice(0,10),fim:iso(20).slice(0,10),mapas:['Haven','Lotus','Ascent'],insc:true},
   {id:2,nome:'Liga Universitária',ini:iso(30).slice(0,10),fim:iso(90).slice(0,10),mapas:['Bind','Split','Haven'],insc:false}],
  partidas:[{id:1,camp:1,adv:'Serra Esports',dt:iso(6,18),mapa:'Haven',res:null}],pres:{}};
}
let S=JSON.parse(localStorage.getItem('vtm')||'null')||seed();
const save=()=>localStorage.setItem('vtm',JSON.stringify(S));
const resetar=()=>{localStorage.removeItem('vtm');S=seed();save();location.hash='#/login';render()};
