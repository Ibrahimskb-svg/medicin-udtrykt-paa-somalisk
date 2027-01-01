export const read=async k=>{try{return localStorage.getItem(k)}catch{return null}};
export const save=async(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
