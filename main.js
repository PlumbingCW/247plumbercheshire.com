(function(){
var doc=document.documentElement;
var ham=document.getElementById('hamburger'),dr=document.getElementById('mobDrawer'),ov=document.getElementById('mobOverlay'),cl=document.getElementById('drawerClose');
function openD(){dr.hidden=false;ov.classList.add('visible');ham.setAttribute('aria-expanded','true');ham.setAttribute('aria-label','Close menu');doc.style.overflow='hidden';}
function closeD(){dr.hidden=true;ov.classList.remove('visible');ham.setAttribute('aria-expanded','false');ham.setAttribute('aria-label','Open menu');doc.style.overflow='';}
if(ham&&dr){ham.addEventListener('click',function(){dr.hidden?openD():closeD();});}
if(ov)ov.addEventListener('click',closeD);
if(cl)cl.addEventListener('click',closeD);
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&dr&&!dr.hidden)closeD();});
window.addEventListener('resize',function(){if(window.innerWidth>768&&dr&&!dr.hidden)closeD();});
var qs=document.querySelectorAll('.faq-q');
for(var i=0;i<qs.length;i++){qs[i].addEventListener('click',function(){
 var item=this.parentNode,open=item.classList.contains('open');
 item.classList.toggle('open',!open);this.setAttribute('aria-expanded',open?'false':'true');
 var a=item.querySelector('.faq-answer');a.style.maxHeight=open?'0':a.scrollHeight+'px';});}
})();

/* Mobile navigation focus; menu visibility and click handlers remain site-owned. */
(function () {
  function wireMenuFocus() {
    var trigger = document.querySelector("#hamburger");
    var drawer = document.querySelector("#mobDrawer");
    var close = document.querySelector("#drawerClose");
    if (!trigger || !drawer || !close || !trigger.hasAttribute('data-menu-2a')) return;
    var on = false;
    function apply() {
      var open = trigger.getAttribute('aria-expanded') === 'true';
      drawer.inert = !open;
      if (open !== on) {
        if (open) close.focus({preventScroll:true});
        else if (trigger.getClientRects().length) trigger.focus({preventScroll:true});
        on = open;
      }
    }
    apply();
    new MutationObserver(apply).observe(trigger, {attributes:true,attributeFilter:['aria-expanded']});
    document.addEventListener('keydown', function (event) {
      if (!on || event.key !== 'Tab') return;
      var links = Array.from(drawer.querySelectorAll('a[href],button:not([disabled]),[tabindex="0"]')).filter(function (node) {
        return node.getClientRects().length && getComputedStyle(node).visibility !== 'hidden';
      });
      if (!links.length) return;
      var first = links[0], last = links[links.length-1], active = document.activeElement;
      if (event.shiftKey && (active === first || !drawer.contains(active))) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && (active === last || !drawer.contains(active))) { event.preventDefault(); first.focus(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', wireMenuFocus);
  else wireMenuFocus();
})();
