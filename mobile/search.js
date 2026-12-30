// Samme søgning som på hjemmesiden: mærkenavne, brug, stavefejl og alle fire sprog.
import {searchMedicines} from './site-search';
export function lookup(items,q){
 const {slugs,approximate}=searchMedicines(q);
 return {list:slugs?slugs.map(s=>items.find(m=>m.slug===s)).filter(Boolean):items,approximate}
}
export default (items,q)=>lookup(items,q).list;
