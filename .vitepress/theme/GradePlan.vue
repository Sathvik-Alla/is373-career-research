<script setup>
import {ref,computed} from 'vue'
const sample=()=>[['Assignments',30,92],['Midterm',25,84],['Project',20,95]].map(([name,weight,score])=>({name,weight,score}))
const rows=ref(sample()),target=ref(90)
const ok=n=>Number.isFinite(n)&&n>=0&&n<=100
const weight=computed(()=>rows.value.reduce((s,r)=>s+Number(r.weight),0))
const earned=computed(()=>rows.value.reduce((s,r)=>s+r.weight*r.score/100,0))
const error=computed(()=>![target.value,...rows.value.flatMap(r=>[r.weight,r.score])].every(ok)?'Enter every percentage from 0 to 100.':weight.value>100+1e-8?'Weights exceed 100%. Reduce a weight.':'')
const left=computed(()=>Math.max(0,100-weight.value))
const needed=computed(()=>100*(target.value-earned.value)/left.value)
function reset(){rows.value=sample();target.value=90}
</script>
<template>
<div class="plan wrap">
<small>INDIVIDUAL PROJECT &nbsp; / &nbsp; STUDENT TOOLS</small>
<h1>Grade Plan</h1>
<p>What do you need on the work that’s left? Edit the example with your own graded categories.</p>
<div class="grid">
<section><div class="entry"><b>Category</b><b>Weight %</b><b>Score %</b></div>
<div class="entry" v-for="(row,i) in rows" :key="i">
<input v-model="row.name" :aria-label="'Category '+(i+1)" placeholder="Category">
<input v-for="key in ['weight','score']" :key="key" type="number" min="0" max="100" step="any" v-model.number="row[key]" :aria-label="key+' '+(i+1)">
<button @click="rows.splice(i,1)" :aria-label="'Remove row '+(i+1)">×</button></div>
<div class="tools"><button @click="rows.push({name:'',weight:'',score:''})">+ Add category</button><button @click="reset">Reset example</button></div>
<label>Target course grade (%) <input type="number" min="0" max="100" step="any" v-model.number="target"></label>
</section>
<section class="result" aria-live="polite"><p v-if="error">{{error}}</p>
<template v-else><small>{{left>1e-8?'AVERAGE NEEDED':'FINAL GRADE'}}</small>
<strong>{{left<=1e-8?earned.toFixed(2)+'%':needed>100+1e-8?'Out of reach':needed<=0?'Met target':(Math.ceil(needed*100-1e-8)/100).toFixed(2)+'%'}}</strong>
<p v-if="left<=1e-8">{{earned+1e-8>=target?'Target met':'Below target'}} · All grades entered</p>
<p v-else>Across the remaining {{+left.toFixed(3)}}% of your course</p>
<meter min="0" max="100" :value="weight" aria-label="Completed weight"></meter>
<p>{{earned.toFixed(2)}} points earned out of 100<br>Highest possible grade {{(earned+left).toFixed(2)}}%</p></template></section>
</div>
<details><summary>How the calculator works</summary>Multiply each score by its weight and add the results. Divide the points still needed by the remaining weight, then multiply by 100. The required average rounds up to two decimals. This assumes fixed weights, with no curves, dropped scores or extra credit. Entries stay on this page and reset on reload.</details>
<p>Built with Vue and JavaScript with Codex assistance. <a href="https://github.com/Sathvik-Alla/is373-career-research/blob/main/.vitepress/theme/GradePlan.vue">View source ↗</a></p>
</div>
</template>
<style scoped>
.plan{padding:55px 0;min-height:75vh}
small{letter-spacing:2px;font-weight:700;font-size:12px}
h1{font-size:clamp(44px,6vw,76px);margin:12px 0}
.grid{display:grid;grid-template-columns:1.4fr 1fr;gap:20px;margin:30px 0}
section{background:white;border-radius:24px;padding:clamp(14px,3vw,38px);border:1px solid #d4dcd3}
.entry{display:grid;grid-template-columns:1.6fr 1fr 1fr 25px;gap:8px;margin-bottom:12px;font-size:13px}
input{width:100%;min-width:0;padding:9px;border:1px solid #9aafa5;border-radius:8px;font-size:16px}
.entry button{font-size:24px}
.tools,label{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-top:22px;font-weight:600;font-size:14px}
.tools button:first-child{background:#e1eee5;padding:10px;border-radius:8px}
label input{width:80px}
.result{background:#153d32;color:white}
.result small{color:#efd0a8}
strong{display:block;font:600 clamp(36px,5vw,64px) Playfair;margin:12px 0}
meter{width:100%;height:20px;margin:22px 0}
summary,a{cursor:pointer;text-decoration:underline}
details{margin-bottom:24px}
@media(max-width:800px){.grid{grid-template-columns:1fr}.entry{font-size:11px;gap:4px}input{padding:6px}}
</style>
