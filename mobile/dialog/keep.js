import * as Store from 'expo-secure-store';
export const read=k=>Store.getItemAsync(k);
export const save=(k,v)=>Store.setItemAsync(k,v);
export const hold=async()=>()=>{};
