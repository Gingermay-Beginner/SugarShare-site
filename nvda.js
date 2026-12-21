// Compatibility for older home pages that still call the legacy renderer.
function renderNvidia(root,{english,step}){
  if(step){showToppingRequired();return}
  location.replace((english?'../nvda-b.html':'./nvda-b.html')+(english?'?lang=en':''));
}
