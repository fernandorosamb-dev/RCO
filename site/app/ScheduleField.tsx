"use client";
import {HOUR_OPTIONS} from "./schedule-range";
/** Data livre dentro do período + horário somente entre 08:00 e 16:00. Valor: AAAA-MM-DDTHH:MM. */
export default function ScheduleField({label,value,onChange,min,max,required=true}:{label:string;value:string;onChange:(value:string)=>void;min?:string;max?:string;required?:boolean}){
  const [date="",time=""]=(value||"").split("T");
  const hour=time.slice(0,5);
  const options=hour&&!HOUR_OPTIONS.includes(hour)&&hour>="08:00"&&hour<="16:00"?[...HOUR_OPTIONS,hour].sort():HOUR_OPTIONS;
  return <div className="field"><span>{label}</span><div className="grid grid-cols-2 gap-2">
    <input required={required} type="date" aria-label={`${label} — dia`} min={min||undefined} max={max||undefined} value={date} onChange={e=>onChange(e.target.value?`${e.target.value}T${hour&&options.includes(hour)?hour:"09:00"}`:"")}/>
    <select required={required} aria-label={`${label} — hora (08h às 16h)`} value={options.includes(hour)?hour:""} onChange={e=>onChange(date?`${date}T${e.target.value}`:"")}><option value="">Hora</option>{options.map(h=><option key={h} value={h}>{h}</option>)}</select>
  </div></div>;
}
