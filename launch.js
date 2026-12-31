const btn=document.getElementById('ask');
btn.style.display='inline-block';
btn.onclick=async()=>{
 btn.disabled=true;btn.textContent='Opening…';
 try{const {mount}=await import('./connect.jsx');mount();btn.style.display='none'}
 catch{btn.disabled=false;btn.textContent='Chat unavailable · retry'}
}
// OpenRouter can return without state. The SDK checks for a pending sign-in.
const params = new URLSearchParams(location.search);
if (params.has('code') || params.has('error')) btn.click();
