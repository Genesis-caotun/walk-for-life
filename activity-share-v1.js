(() => {
const url='https://genesis-caotun.github.io/walk-for-life/';
const text="🌿 一起為植物人家庭多走一步！\nWalk for Life｜與植同行\n不限地點，累積走 3 公里，或單日完成 8,000 步，就能響應公益健走。\n報名方案 300 元／600 元，邀你一起參加！\n報名至 2027/2/23，完賽上傳至 2027/2/28。";
const full=text+'\n'+url;
const status=document.getElementById('wfl-share-status');
const fallback=document.getElementById('wfl-share-fallback');
const field=document.getElementById('wfl-share-text');
field.value=full;
function manual(){fallback.hidden=false;field.focus();field.select();status.textContent='請長按或選取文字複製，再貼到想分享的地方。';}
document.getElementById('wfl-copy-button').addEventListener('click',async()=>{
try{if(!navigator.clipboard) return manual();await navigator.clipboard.writeText(full);status.textContent='已複製活動介紹與網址，可以貼上轉傳了！';}catch(e){manual();}
});
document.getElementById('wfl-share-button').addEventListener('click',async()=>{
if(!navigator.share){manual();return;}
try{await navigator.share({title:'Walk for Life｜與植同行',text,url});}
catch(e){if(e.name!=='AbortError'){status.textContent='此裝置暫時無法開啟分享，請使用 LINE 或複製文字。';}}
});
})();