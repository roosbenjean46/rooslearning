document.querySelectorAll('.check[data-k]').forEach(function(l){var k='rl-'+l.dataset.k,b=[].slice.call(l.querySelectorAll('input')),s={},c=document.getElementById(l.dataset.k+'-count'),p=document.getElementById(l.dataset.k+'-bar');
try{s=JSON.parse(localStorage.getItem(k)||'{}')}catch(e){}
function u(){var n=b.filter(function(x){return x.checked}).length;if(c)c.textContent=n+' sur '+b.length+' faits';if(p)p.style.width=(n/b.length*100)+'%'}
b.forEach(function(x,i){x.checked=!!s[i];x.addEventListener('change',function(){s[i]=x.checked;try{localStorage.setItem(k,JSON.stringify(s))}catch(e){}u()})});u()});
