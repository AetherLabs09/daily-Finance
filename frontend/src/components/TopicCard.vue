<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ElCard } from 'element-plus'

interface Props {
  id: number
  title: string
  description: string
  coverImage: string
  isHot: number
}

const props = defineProps<Props>()
const router = useRouter()

const handleClick = () => {
  router.push(`/topic/${props.id}`)
}
</script>

<template>
  <ElCard class="topic-card" @click="handleClick">
    <div class="cover">
      <img :src="coverImage" :alt="title" />
      <div v-if="isHot" class="hot-badge">🔥 热点专题</div>
    </div>
    <div class="content">
      <h3 class="title">{{ title }}</h3>
      <p class="desc">{{ description }}</p>
    </div>
  </ElCard>
</template>

<style scoped>
.topic-card {
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.topic-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.cover {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.cover img {
  width: 100%;
  height: 150px;
  object-fit: cover;
}

.hot-badge {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  background: rgba(231, 76, 60, 0.9);
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.75rem;
}

.title {
  font-size: 1.1rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.desc {
  color: #666;
  font-size: 0.85rem;
  line-height: 1.5;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
</style>