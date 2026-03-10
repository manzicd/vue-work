<template>
  <div>

    <!-- Show this while posts are loading -->
    <p v-if="loading" class="status">⏳ Loading posts...</p>

    <!-- v-for loops over every post in the posts array -->
    <div v-else class="grid">
      <div
        v-for="post in posts"
        :key="post.id"
        class="card"
        @click="$emit('select', post)"
      >
        <!-- post.id, post.title, post.body etc come from dummyjson -->
        <span class="post-id">#{{ post.id }}</span>
        <h2 class="title">{{ post.title }}</h2>
        <p class="body">{{ post.body }}</p>

        <div class="meta">
          <span>❤️ {{ post.reactions.likes }} Likes</span>
          <span>👁️ {{ post.views }} Views</span>
        </div>

        <span class="read-more">Read more →</span>
      </div>
    </div>

  </div>
</template>

<script setup>
// defineProps  → declares what data this component RECEIVES from App.vue
// defineEmits  → declares what events this component SENDS UP to App.vue
defineProps(['posts', 'loading'])
defineEmits(['select'])
</script>

<style scoped>
/* scoped = these styles ONLY affect PostList, nowhere else */

.status {
  text-align: center;
  color: #888;
  padding: 3rem;
  font-style: italic;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 1.2rem;
}

.card {
  background: #fff;
  border: 1px solid #e0e0e0;
  border-radius: 10px;
  padding: 1.2rem;
  cursor: pointer;
  transition: transform .18s, box-shadow .18s;
  display: flex;
  flex-direction: column;
  gap: .5rem;
}

.card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0,0,0,.1);
}

.post-id {
  font-size: .72rem;
  color: #bbb;
  letter-spacing: .1em;
}

.title {
  font-size: 1rem;
  font-weight: 700;
  line-height: 1.4;
  color: #111;
}

.body {
  font-size: .85rem;
  color: #666;
  line-height: 1.6;
  /* clamp to 3 lines with ellipsis */
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.meta {
  display: flex;
  gap: 1rem;
  font-size: .78rem;
  color: #555;
  border-top: 1px solid #f0f0f0;
  padding-top: .6rem;
  margin-top: auto;
}

.read-more {
  font-size: .75rem;
  color: #e74c3c;
  font-weight: 600;
}
</style>
