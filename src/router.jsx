import React,{createContext,useContext,useEffect,useState} from 'react';
const RouterContext=createContext(null);
const current=()=>window.location.pathname.replace(/\/+$/,'')||'/';
export function Router({children}){const [path,setPath]=useState(current);useEffect(()=>{const pop=()=>setPath(current());window.addEventListener('popstate',pop);return()=>window.removeEventListener('popstate',pop)},[]);function go(to){if(to===path){window.scrollTo({top:0,behavior:'smooth'});return;}window.history.pushState({},'',to);setPath(current());}useEffect(()=>{window.scrollTo({top:0,behavior:'instant'});},[path]);return <RouterContext.Provider value={{path,go}}>{children}</RouterContext.Provider>}
export const useRouter=()=>useContext(RouterContext);
export function Link({to,onClick,children,...props}){const {go}=useRouter();return <a href={to} {...props} onClick={e=>{onClick?.(e);if(!e.defaultPrevented&&e.button===0&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey&&to.startsWith('/')){e.preventDefault();go(to)}}}>{children}</a>}
