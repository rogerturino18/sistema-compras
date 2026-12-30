// Abre o sistema já logado, com dados de exemplo (sem tocar no banco real) e tira capturas de tela.
const {chromium}=require('playwright');
const path=require('path'),{pathToFileURL}=require('url');
require('fs').mkdirSync(path.join(__dirname,'shots'),{recursive:true});
const hoje=new Date().toISOString().slice(0,10);
const seed={
 pdvs:[{id:'p1',numero:'106',cliente:'WARPOL AGROINDUSTRIAL LTDA',equipamento:'PRENSA CONTINUA PSL300',ativo:true},{id:'p2',numero:'103',cliente:'INDUSTRIAS DEL ESPINO S.A.',equipamento:'PRENSA PT-30',ativo:true},{id:'p3',numero:'98',cliente:'CASTRO AGRO',equipamento:'MOINHO',ativo:true}],
 ordens_producao_lista:[...Array(14)].map((_,i)=>({id:'o'+i,numero:520+i,pdv_id:['p1','p2','p3'][i%3],descricao:['2ª HELICOIDE','CORTADOR 3º CORTE','ROSCA DE ÓLEO','BUCHA DE BRONZE','EIXO DE LIGAÇÃO','POLIA MOTORA Ø235'][i%6],desenho:'3-17'+(200+i),quantidade:1+i%3,status:['aguardando','em_producao','concluido','terceirizado'][i%4],dt_abertura:hoje,terceirizado_nome:i%4===3?'WANDERLEI':null,terceirizado_data:i%4===3?'2026-11-20':null})),
 estoque_itens:[...Array(14)].map((_,i)=>({id:'e'+i,codigo:'30.01.'+(200+i),descricao:['PAR DE LUVAS PRETA MULTITATO - TAMANHO M','DISCO DE CORTE 4.1/2" X 1.6','BEDAME - TDC 300 CS2125 (3 MM) - CIA','ARAME MIG 1,20MM (15KG) ER70S-6','PASTILHA DE USINAGEM SNMX 1205'][i%5]+' '+i,categoria:['EPI / Segurança','Consumíveis','Ferramentas'][i%3],unidade:'PC',quantidade:i*3,estoque_minimo:0,localizacao:'Barracão 1',custo_unitario:2.84+i})),
 minimos_genericos:[{chave:'PAR DE LUVAS PRETA MULTITATO - TAMANHO M 0',minimo:10,vendedor:'Heitor'},{chave:'DISCO DE CORTE 4.1/2" X 1.6 1',minimo:30,vendedor:''}],
 fornecedores:[{id:'f1',razao_social:'FUNDIÇÃO SÃO LUIZ',cnpj:'00.000.000/0001-00'}],
};
async function abrir(viewport={width:1440,height:900}){
 const b=await chromium.launch(); const ctx=await b.newContext({viewport,deviceScaleFactor:1}); const p=await ctx.newPage(); const errs=[];
 p.on('pageerror',e=>errs.push(''+e));
 await p.route('**/*',async r=>{const u=r.request().url();
  if(u.startsWith('file:')||u.startsWith('data:'))return r.continue();
  if(/fonts\.(googleapis|gstatic)/.test(u)) return r.abort();
  if(u.includes('/rpc/login_usuario')) return r.fulfill({json:{token:'t',usuario:{id:'u1',nome:'Roger Turino',perfil:'admin',email:'r@x',acesso:'admin'},precisa_trocar:false}});
  if(u.includes('/rest/v1/')){ const t=u.split('/rest/v1/')[1].split('?')[0]; return r.fulfill({json:r.request().method()==='GET'?(seed[t]||[]):[]}); }
  return r.abort();});
 await p.addInitScript(()=>{sessionStorage.setItem('sl_splash','1');});
 await p.goto(pathToFileURL(path.join(__dirname,'..','index.html')).href); await p.waitForTimeout(800);
 await p.fill('#loginEmail','r@x'); await p.fill('#loginSenha','x'); await p.evaluate(()=>fazerLogin()); await p.waitForTimeout(2500);
 await p.evaluate(()=>{window._tabsPermitidas=null;document.getElementById('homeScreen')?.classList.remove('open');document.getElementById('appContent')?.classList.remove('loading-home');window._podeDashboard=()=>true;try{_podeDashboard=()=>true}catch(e){}});
 return {b,p,errs};
}
module.exports={abrir,seed};
if(require.main===module){(async()=>{const tag=process.argv[2]||'antes';const {b,p,errs}=await abrir();
 await p.screenshot({path:path.join(__dirname,'shots',`${tag}_dashboard.png`)});
 await p.evaluate(()=>showTab(0));await p.waitForTimeout(900);await p.screenshot({path:path.join(__dirname,'shots',`${tag}_dashboard.png`)});
 for(const [n,nome] of [[1,'vendas'],[4,'ordens'],[7,'estoque']]){ try{await p.evaluate(n=>showTab(n),n);await p.waitForTimeout(900);await p.screenshot({path:path.join(__dirname,'shots',`${tag}_${nome}.png`)});}catch(e){errs.push(nome+': '+e.message);} }
 console.log(errs.slice(0,5));await b.close();})();}
