(function(root,factory){var api=factory();if(typeof module==="object"&&module.exports)module.exports=api;root.GestacaoCore=api;})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
var SCHEMA=[{"chave": "memorias", "titulo": "1. Memórias da gestação", "tituloCampo": "titulo", "campos": [{"nome": "semana", "rotulo": "Semana digitada por você", "tipo": "int", "obrigatorio": true, "opcoes": []}, {"nome": "data", "rotulo": "Data do registro", "tipo": "date", "obrigatorio": true, "opcoes": []}, {"nome": "titulo", "rotulo": "Título da memória", "tipo": "text", "obrigatorio": true, "opcoes": []}, {"nome": "registro", "rotulo": "O que você quer lembrar", "tipo": "textarea", "obrigatorio": false, "opcoes": []}, {"nome": "carta", "rotulo": "Carta ou recado para o futuro", "tipo": "textarea", "obrigatorio": false, "opcoes": []}], "ajuda": "Eu não calculo semana nenhuma. Você digita o número que quiser guardar.", "singular": false}, {"chave": "compromissos", "titulo": "2. Compromissos e perguntas", "tituloCampo": "titulo", "campos": [{"nome": "data", "rotulo": "Data", "tipo": "date", "obrigatorio": true, "opcoes": []}, {"nome": "hora", "rotulo": "Hora", "tipo": "time", "obrigatorio": false, "opcoes": []}, {"nome": "titulo", "rotulo": "Compromisso anotado por você", "tipo": "text", "obrigatorio": true, "opcoes": []}, {"nome": "local", "rotulo": "Local", "tipo": "text", "obrigatorio": false, "opcoes": []}, {"nome": "perguntas", "rotulo": "Perguntas para levar escritas", "tipo": "textarea", "obrigatorio": false, "opcoes": []}, {"nome": "feito", "rotulo": "Já aconteceu", "tipo": "checkbox", "obrigatorio": false, "opcoes": []}], "ajuda": "Eu guardo a pergunta para você não esquecer. Quem responde é o seu profissional de saúde.", "singular": false}, {"chave": "enxoval", "titulo": "3. Enxoval", "tituloCampo": "item", "campos": [{"nome": "item", "rotulo": "Item", "tipo": "text", "obrigatorio": true, "opcoes": []}, {"nome": "categoria", "rotulo": "Categoria", "tipo": "text", "obrigatorio": false, "opcoes": []}, {"nome": "quantidade", "rotulo": "Quantidade", "tipo": "int", "obrigatorio": false, "opcoes": []}, {"nome": "valor", "rotulo": "Valor em reais", "tipo": "money", "obrigatorio": false, "opcoes": []}, {"nome": "comprado", "rotulo": "Já comprado", "tipo": "checkbox", "obrigatorio": false, "opcoes": []}], "ajuda": "Eu somo no gasto somente o item marcado como comprado.", "singular": false}];
var RESUMO=[["memorias", "Memórias guardadas", ""], ["semanas", "Semanas com memória", ""], ["compromissosFuturos", "Compromissos pela frente", ""], ["enxovalPendente", "Itens do enxoval faltando", ""], ["gastoEnxoval", "Enxoval já comprado", "money"], ["cartas", "Cartas escritas", ""]];
function texto(v){return String(v==null?"":v).trim();}
function numero(v){if(v===""||v==null)return NaN;var n=Number(String(v).replace(",","."));return Number.isFinite(n)?n:NaN;}
function arredondar(n){return Math.round((numero(n)||0)*100)/100;}
function lista(estado,chave){return estado&&Array.isArray(estado[chave])?estado[chave]:[];}
function soma(itens,campo){return (itens||[]).reduce(function(s,x){var n=numero(x[campo]);return s+(Number.isFinite(n)?n:0);},0);}
function escapeHtml(v){return String(v==null?"":v).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function dataValida(s){if(!/^\d{4}-\d{2}-\d{2}$/.test(texto(s)))return false;var p=texto(s).split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));return d.getUTCFullYear()===p[0]&&d.getUTCMonth()===p[1]-1&&d.getUTCDate()===p[2];}
function diasEntre(a,b){if(!dataValida(a)||!dataValida(b))return 0;function ms(s){var p=s.split("-").map(Number);return Date.UTC(p[0],p[1]-1,p[2]);}return Math.round((ms(b)-ms(a))/86400000);}
function somarDias(s,n){var p=texto(s).split("-").map(Number),d=new Date(Date.UTC(p[0],p[1]-1,p[2]));d.setUTCDate(d.getUTCDate()+n);return d.toISOString().slice(0,10);}
function secao(chave){return SCHEMA.filter(function(c){return c.chave===chave;})[0];}
function regras(c,a,e){
 if(c==="memorias"){var s=numero(a.semana);if(!Number.isInteger(s)||s<1||s>45)e.push("Digite a semana como número inteiro entre 1 e 45, do seu jeito.");}
}
function resumo(estado,hoje){
 estado=estado||{};var m=lista(estado,"memorias"),vistas={};
 m.forEach(function(x){vistas[x.semana]=true;});
 return {memorias:m.length,semanas:Object.keys(vistas).length,cartas:m.filter(function(x){return texto(x.carta);}).length,compromissosFuturos:lista(estado,"compromissos").filter(function(x){return !x.feito&&x.data>=hoje;}).length,enxovalPendente:lista(estado,"enxoval").filter(function(x){return !x.comprado;}).length,gastoEnxoval:arredondar(soma(lista(estado,"enxoval").filter(function(x){return x.comprado;}),"valor"))};
}
function validar(chave,a){
 var e=[],c=secao(chave);a=a||{};if(!c)return ["Seção desconhecida."];
 c.campos.forEach(function(f){
  var v=a[f.nome];
  if(f.obrigatorio&&f.tipo!=="checkbox"&&(v==null||texto(v)===""))e.push("Informe o campo "+f.rotulo+".");
  if(f.tipo==="date"&&texto(v)&&!dataValida(v))e.push("Informe uma data válida no campo "+f.rotulo+".");
  if((f.tipo==="money"||f.tipo==="int")&&texto(v)!==""){var n=numero(v);if(!Number.isFinite(n)||n<0)e.push("O campo "+f.rotulo+" deve ser número igual ou maior que zero.");else if(f.tipo==="int"&&!Number.isInteger(n))e.push("O campo "+f.rotulo+" deve ser número inteiro.");}
 });
 regras(chave,a,e);return e;
}
function normalizar(chave,a){
 var c=secao(chave),saida={id:texto(a&&a.id)};if(!c)return saida;
 c.campos.forEach(function(f){var v=a[f.nome];
  if(f.tipo==="checkbox")saida[f.nome]=!!v;
  else if(f.tipo==="money"||f.tipo==="int")saida[f.nome]=texto(v)===""?0:numero(v);
  else saida[f.nome]=texto(v);});
 return saida;
}
function csvCampo(v){var s=String(v==null?"":v);if(/^[=+\-@]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"';}
function gerarCSV(estado){
 var linhas=[["Seção","Registro","Campo","Valor"]];
 SCHEMA.forEach(function(c){lista(estado,c.chave).forEach(function(item){
  c.campos.forEach(function(f){var v=item[f.nome];linhas.push([c.titulo,item[c.tituloCampo]||"",f.rotulo,f.tipo==="checkbox"?(v?"Sim":"Não"):v]);});
 });});
 return "\ufeff"+linhas.map(function(l){return l.map(csvCampo).join(";");}).join("\r\n");
}
return {SCHEMA:SCHEMA,RESUMO:RESUMO,escapeHtml:escapeHtml,dataValida:dataValida,diasEntre:diasEntre,validar:validar,normalizar:normalizar,resumo:resumo,gerarCSV:gerarCSV,numero:numero};
});
