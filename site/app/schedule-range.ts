// Limites de data e hora oferecidos ao colaborador (datas passadas livres dentro do período).
// Preventivas: dias 01 a 20 do mês da competência. Corretivas e testes: dia 01 ao último dia do mês.
// Horário: somente entre 08:00 e 16:00.
export const HOUR_OPTIONS=Array.from({length:17},(_,i)=>{const m=480+i*30;return `${String(Math.floor(m/60)).padStart(2,"0")}:${String(m%60).padStart(2,"0")}`;});
const lastDay=(month:string)=>{const [y,m]=month.split("-").map(Number);return new Date(Date.UTC(y,m,0)).getUTCDate();};
export function preventiveRange(month:string){return /^\d{4}-\d{2}$/.test(month)?{min:`${month}-01`,max:`${month}-20`}:{min:"",max:""};}
export function monthRange(month:string){return /^\d{4}-\d{2}$/.test(month)?{min:`${month}-01`,max:`${month}-${String(lastDay(month)).padStart(2,"0")}`}:{min:"",max:""};}
