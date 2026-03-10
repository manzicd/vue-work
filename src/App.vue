<template>
  <div class="app">

    <header>
      <h1>📰 Posts App</h1>
      <p class="subtitle">Powered by DummyJSON</p>
    </header>

    <main>
      <!--
        v-if="selected"  → if a post is clicked, show PostDetail
        v-else           → otherwise show PostList
      -->
      <PostDetail
        v-if="selected"
        :post="selected"
        @back="selected = null"
      />
      <PostList
        v-else
        :posts="posts"
        :loading="loading"
        @select="selected = $event"
      />
    </main>

  </div>
</template>

<script setup>
// ref()       → makes a variable reactive (UI updates when it changes)
// onMounted() → runs code after the page has loaded
import { ref, onMounted } from 'vue'

import PostList   from './components/PostList.vue'
import PostDetail from './components/PostDetail.vue'

// ✅ getPosts comes from our baseURL.js — no fetch logic here
import { getPosts } from './api/baseURL.js'

const posts    = ref([])    // will hold all posts from API
const selected = ref(null)  // will hold the post the user clicked
const loading  = ref(true)  // shows a loading message while fetching

onMounted(async () => {
  posts.value   = await getPosts()  // .value is how you SET a ref
  loading.value = false
})
</script>

<style>
/* Global styles — no scoped here so they apply everywhere */
* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  font-family: 'Segoe UI', sans-serif;
  background: #f4f4f4;
  color: #1a1a1a;
}

.app {
  max-width: 960px;
  margin: 0 auto;
  padding: 1rem 1.5rem;
}

header {
  padding: 1.5rem 0 1rem;
  border-bottom: 2px solid #ddd;
  margin-bottom: 1.5rem;
}

header h1 {
  font-size: 2rem;
  font-weight: 800;
}

.subtitle {
  font-size: .85rem;
  color: #888;
  margin-top: .25rem;
}
</style>
