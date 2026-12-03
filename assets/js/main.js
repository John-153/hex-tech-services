const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.main-nav');if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation')});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');toggle.setAttribute('aria-expanded','false')}))}document.querySelectorAll('[data-year]').forEach(n=>n.textContent=new Date().getFullYear());
const enquiryForm=document.querySelector('[data-enquiry-form]');
if(enquiryForm){
 enquiryForm.addEventListener('submit',event=>{
  event.preventDefault();
  const data=new FormData(enquiryForm);
  const message=[
   'Hello HEX Tech Services,',
   '',
   `Name: ${data.get('name')}`,
   `Contact: ${data.get('contact') || 'Not specified'}`,
   `Service: ${data.get('service')}`,
   `Budget: ${data.get('budget') || 'Not specified'}`,
   `Deadline: ${data.get('deadline') || 'Not specified'}`,
   '',
   `Project details: ${data.get('details')}`
  ].join('\n');
  window.open(`https://wa.me/2347075349676?text=${encodeURIComponent(message)}`,'_blank','noopener');
 });
}