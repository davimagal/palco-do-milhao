const fs=require('fs'),assert=require('assert'),els={},document={addEventListener(){},querySelector:s=>els[s]??=new El,querySelectorAll:()=>[],createElement:()=>new El},window={},setTimeout=f=>f()
class El{children=[];style={};classList={add(){},remove(){}};replaceChildren(){this.children=[]}append(el){this.children.push(el)}close(){this.open=false}showModal(){this.open=true}}
class Audio{constructor(src){this.src=src;this.paused=true;this.starts=0}pause(){this.paused=true}play(){this.paused=false;this.starts++;return Promise.resolve()}}
const html=fs.readFileSync('index.html','utf8')
for(let m of html.matchAll(/<script>(.*?)<\/script>/gs))new Function(m[1])
eval('const $=s=>document.querySelector(s);'+html.split('<script>')[2].split('</script>')[0]+`
let click=(i=0)=>$('#modal section').children[i].onclick()
ensureMusic();document.onkeydown({key:'1'});assert(!modal.open&&music.paused&&!started);$('#begin').onclick();assert(n===1&&started);assert(!modal.open);assert(music.loop&&music.volume===.8&&!music.paused)
for(let j=1;j<=16;j++){choose(correct);assert(player.src===voices.confirm);click();assert(player.src===(j===16?voices.million:voices.correct));click();assert(!music.paused&&music.starts===1)}
$('#sound').onclick();assert(music.paused);$('#sound').onclick();assert(!music.paused);console.log('OK')`)
