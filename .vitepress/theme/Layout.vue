<script setup>
import PortfolioChat from './PortfolioChat.vue'
import {ref} from 'vue'
import {useData,withBase} from 'vitepress'
const {frontmatter}=useData()
const open=ref(false)
const links=[['Home','/'],['Projects','/#projects'],['About','/#about'],['Research','/#research'],['Final articles','/final-products.html'],['Contact ↗','/#contact']]
</script>
<template>
<a href="#main" class="skip">Skip to content</a>
<header class="bar" @keydown.esc="open=false">
<div class="wrap row"><a class="brand" :href="withBase('/')" @click="open=false"><b>SA</b>Sathvik Alla</a>
<button class="menu" :aria-expanded="open" @click="open=!open">{{ open?'Close ×':'Menu ☰' }}</button>
<nav :class="{open}" aria-label="Main"><a v-for="[label,url] in links" :key="label" :href="withBase(url)" @click="open=false">{{label}}</a></nav></div>
</header>
<main id="main" :class="frontmatter.landing?'':'vp-doc paper'"><Content /></main>
<aside v-if="!frontmatter.landing" class="wrap archive" aria-label="Career research">
<a v-for="item in ['Overview','Employers','Directions','Portfolio','Checks']" :key="item" :href="withBase('/'+item.toLowerCase()+'.html')">{{item==='Portfolio'?'Design decisions':item}}</a>
</aside>
<footer class="wrap row"><span>Sathvik Alla · NJIT</span><a href="#main">Back to top ↑</a></footer>
<PortfolioChat />
</template>
