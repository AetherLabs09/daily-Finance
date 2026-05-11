<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ElCard } from 'element-plus'
import dayjs from 'dayjs'

interface Props {
  id: number
  title: string
  content: string
  author: string
  category: string
  hot: number
  readCount: number
  createdAt: string
}

const props = defineProps<Props>()
const router = useRouter()

const formatDate = (date: string) => {
  return dayjs(date).format('MM-DD')
}

const handleClick = () => {
  router.push(`/news/${props.id}`)
}

const getCategoryColor = (category: string) => {
  const colors: Record<string, string> = {
    '金融': '#3498db',
    '股市': '#e74c3c',
    '产业': '#27ae60',
    '政经': '#f39c12',
    '消费': '#9b59b6',
    '科技': '#1abc9c',
    '国际': '#34495e'
  }
  return colors[category] || '#666'
}
</script>

<template>
  <ElCard class="news-card" @click="handleClick">
    <div class="news-header">
      <span class="category" :style="{ background: getCategoryColor(category) }">{{ category }}</span>
      <span class="date">{{ formatDate(createdAt) }}</span>
    </div>
    <h3 class="title">{{ title }}</h3>
    <p class="summary">{{ content }}</p>
    <div class="news-footer">
      <span class="author">{{ author }}</span>
      <div class="stats">
        <span v-if="hot > 50" class="hot">🔥 热门</span>
        <span class="read">👁️ {{ readCount }}</span>
      </div>
    </div>
  </ElCard>
</template>

<style scoped>
.news-card {
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.news-card:hover {
  transform: translateX(5px);
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.08);
}

.news-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.75rem;
}

.category {
  color: white;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  font-size: 0.75rem;
}

.date {
  color: #999;
  font-size: 0.8rem;
}

.title {
  font-size: 1rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  line-height: 1.4;
}

.summary {
  color: #666;
  font-size: 0.85rem;
  line-height: 1.5;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  margin-bottom: 0.75rem;
}

.news-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.author {
  color: #888;
  font-size: 0.8rem;
}

.stats {
  display: flex;
  gap: 0.75rem;
}

.hot {
  color: #e74c3c;
  font-size: 0.75rem;
}

.read {
  color: #999;
  font-size: 0.75rem;
}
</style>