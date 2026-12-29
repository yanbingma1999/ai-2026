const $=s=>document.querySelector(s);
const content=$('#story'), statusLine=$('#status');
async function copyStory(mode){
 const story=content.cloneNode(true);
 story.querySelectorAll('img').forEach(img=>img.src=new URL(img.getAttribute('src'),'https://yanbingma1999.github.io/ai-2026/').href);
 const plain=mode==='title'?$('#title').innerText:content.innerText;
 try{
  if(mode==='rich'&&window.ClipboardItem){
    const data={'text/html':new Blob([story.outerHTML],{type:'text/html'}),'text/plain':new Blob([plain],{type:'text/plain'})};
    await navigator.clipboard.write([new ClipboardItem(data)]);
  }else if(mode==='rich')throw new Error();
  else await navigator.clipboard.writeText(plain);
  statusLine.textContent=mode==='rich'?'已复制排版图文。粘贴后如有缺图，可从图集下载补入。':mode==='title'?'标题已复制。':'纯文字已复制。';
 }catch{
  const range=document.createRange();range.selectNodeContents(mode==='title'?$('#title'):content);
  const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
  statusLine.textContent='已选中内容，请使用系统复制。';
 }
}
document.querySelectorAll('[data-copy]').forEach(el=>el.addEventListener('click',()=>copyStory(el.dataset.copy)));
