<template>
  <div class="detail">

    <!-- @click="$emit('back')" sends the 'back' event UP to App.vue -->
    <!-- App.vue then sets selected = null, returning to the list -->
    <button class="back-btn" @click="$emit('back')">← Back to Posts</button>

    <article class="post">
      <span class="post-id">#{{ post.id }}</span>

      <!-- post is received as a prop from App.vue -->
      <h1 class="title">{{ post.title }}</h1>

      <div class="meta">
        <span>❤️ {{ post.reactions.likes }} Likes</span>
        <span>👁️ {{ post.views }} Views</span>
        <span v-if="post.reactions.dislikes">👎 {{ post.reactions.dislikes }} Dislikes</span>
      </div>

      <p class="body">{{ post.body }}</p>

      <!-- v-if checks tags exist before trying to loop -->
      <div v-if="post.tags && post.tags.length" class="tags">
        <span v-for="tag in post.tags" :key="tag" class="tag">#{{ tag }}</span>
      </div>
    </article>

  </div>
</template>

<script setup>
// This component only needs ONE post (not the whole array)
// It receives it as a prop from App.vue via :post="selected"
defineProps(['post'])
defineEmits(['back'])
</script>

<style scoped>
.detail {
  max-width: 700px;
  margin: 0 auto;
}

.back-btn {
  background: none;
  border: 1px solid #ccc;
  padding: .4rem 1rem;
  border-radius: 6px;
  cursor: pointer;
  font-size: .85rem;
  margin-bottom: 1.5rem;
  transition: background .15s, color .15s;
}

.back-btn:hover {
  background: #111;
  color: #fff;
  border-color: #111;
}

.post {
  background: #fff;
  border-radius: 12px;
  padding: 2rem;
  border: 1px solid #e0e0e0;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.post-id {
  font-size: .72rem;
  color: #bbb;
  letter-spacing: .12em;
}

.title {
  font-size: 1.7rem;
  font-weight: 800;
  line-height: 1.3;
  color: #111;
}

.meta {
  display: flex;
  gap: 1.2rem;
  font-size: .82rem;
  color: #555;
  padding: .6rem 0;
  border-top: 1px solid #f0f0f0;
  border-bottom: 1px solid #f0f0f0;
}

.body {
  font-size: .97rem;
  line-height: 1.85;
  color: #333;
}

.tags {
  display: flex;
  flex-wrap: wrap;
  gap: .5rem;
}

.tag {
  background: #f0f0f0;
  border-radius: 20px;
  padding: .25rem .75rem;
  font-size: .72rem;
  color: #555;
}
</style>
