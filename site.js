'use strict';
const get = id => document.getElementById(id);
const menuButton = document.querySelector('.toggle');
const menu = get('menu');
const closeMenu = () => menuButton.setAttribute('aria-expanded','false');
menuButton.onclick = () => menuButton.setAttribute('aria-expanded', menuButton.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click',event => { if (!menuButton.contains(event.target)) closeMenu(); });
document.addEventListener('keydown',event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded')==='true') {
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('focusin',event => {if(!event.target.closest('header')) closeMenu()});
const sections = [...menu.querySelectorAll('a')].map(a=>[a,document.querySelector(a.hash)]);
function showSection(){
  sections.forEach(([link,section])=>{
    const {top,bottom}=section.getBoundingClientRect();
    if(top<=160 && bottom>160)link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll',showSection,{passive:true});showSection();

const units = [...get('units').children];
units.forEach((button,i)=>button.onclick=()=>{
  units.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));
  get('area').textContent=['7,387 sq ft','686.271 sq m','10.26 kottahs'][i];
});
const viewer = document.querySelector('dialog');
const canvas = document.querySelector('.canvas');
let magnification=1;
function resizeImage(zoom=1){
  const img=get('large');
  const fractionX=(canvas.scrollLeft+canvas.clientWidth/2)/(canvas.scrollWidth||1);
  const fractionY=(canvas.scrollTop+canvas.clientHeight/2)/(canvas.scrollHeight||1);
  const maxH=parseFloat(getComputedStyle(canvas).maxHeight)-3;
  const scale=img.naturalWidth/img.naturalHeight;
  img.style.width=Math.min(canvas.clientWidth,maxH*scale)*zoom+'px';
  canvas.scrollLeft=canvas.scrollWidth*fractionX-canvas.clientWidth/2;
  canvas.scrollTop=canvas.scrollHeight*fractionY-canvas.clientHeight/2;
  magnification=zoom;
  get('minus').disabled=zoom<=1;
  get('plus').disabled=zoom>=3;
}
document.querySelectorAll('.zoom').forEach(button=>button.onclick=()=>{
  const img=get('large');
  img.alt=button.querySelector('img').alt;
  get('caption').textContent=button.dataset.caption;
  img.onload=()=>resizeImage(1);
  img.src=button.dataset.file;
  viewer.showModal();
  get('close').focus();
  if(img.complete) resizeImage(1);
});
get('plus').onclick=()=>resizeImage(Math.min(3,magnification+.5));
get('minus').onclick=()=>resizeImage(Math.max(1,magnification-.5));
get('close').onclick=()=>viewer.close();
viewer.onclick=event=>{if(event.target===viewer)viewer.close()};
addEventListener('resize',()=>{if(viewer.open)resizeImage(magnification)});

const form=get('eoi');
const buyer=get('f-name'),email=get('f-email'),phone=get('f-phone');
form.oninput=()=>{buyer.setCustomValidity('');email.setCustomValidity('');phone.setCustomValidity('')};
form.onsubmit=event=>{
  event.preventDefault();
  if(!buyer.value.trim())buyer.setCustomValidity('Please enter the buyer’s name.');
  if(!email.value.trim()&&!phone.value.trim())email.setCustomValidity('Please enter an email address or phone number.');
  if(phone.value.trim()&&phone.value.replace(/\D/g,'').length<6)phone.setCustomValidity('Please enter a phone number including the area code.');
  if(!form.reportValidity())return;
  const fields=[...form.querySelectorAll('input,select,textarea')].filter(field=>field.value.trim()).map(field=>field.labels[0].firstChild.textContent.trim()+': '+field.value.trim());
  const subject='Expression of interest: 7/2 Chetla Road';
  const draft=subject+', Kolkata 700027\n\n'+fields.join('\n')+'\n\nThis is a non-binding expression of interest.';
  get('msg').textContent=draft;
  get('mail').href='mailto:ayobi.bru@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(draft);
  form.hidden=true;
  get('out').hidden=false;
  get('ready').focus({preventScroll:true});
  get('out').scrollIntoView({block:'nearest'});
};
form.hidden=false;
get('edit').onclick=()=>{
  form.hidden=false;get('out').hidden=true;buyer.focus({preventScroll:true});form.scrollIntoView({block:'start'});
};
get('copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText(get('msg').textContent);
    get('copy').textContent='Copied';
  }catch{
    const range=document.createRange();range.selectNodeContents(get('msg'));
    const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);
    get('copy').textContent='Text selected. Use Copy';
  }
  setTimeout(()=>{get('copy').textContent='Copy text'},3000);
};
