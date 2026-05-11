<script setup lang="ts">
import { useRouter } from 'vue-router'
import { ElCard } from 'element-plus'
import dayjs from 'dayjs'

interface Props {
  id: number
  title: string
  issueDate: string
  coverImage: string
  category: string
  description: string
  price: number
}

const props = defineProps<Props>()
const router = useRouter()

const formatDate = (date: string) => {
  return dayjs(date).format('YYYY年MM月DD日')
}

const handleClick = () => {
  router.push(`/magazine/${props.id}`)
}
</script>

<template>
  <ElCard class="magazine-card" @click="handleClick">
    <div class="cover">
      <img :src="coverImage" :alt="title" />
    </div>
    <div class="content">
      <div class="category">{{ category }}</div>
      <h3 class="title">{{ title }}</h3>
      <p class="date">{{ formatDate(issueDate) }}</p>
      <p class="desc">{{ description }}</p>
      <div class="price">¥{{ price.toFixed(2) }}</div>
    </div>
  </ElCard>
</template>

<style scoped>
.magazine-card {
  cursor: pointer;
  transition: transform 0.3s, box-shadow 0.3s;
}

.magazine-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.cover {
  overflow: hidden;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.cover img {
  width: 100%;
  height: 180px;
  object-fit: cover;
}

.category {
  display: inline-block;
  background: #2d5a87;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.8rem;
  margin-bottom: 0.5rem;
}

.title {
  font-size: 1.1rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.date {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.desc {
  color: #888;
  font-size: 0.85rem;
  line-height: 1.5;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  margin-bottom: 1rem;
}

.price {
  color: #e74c3c;
  font-size: 1.2rem;
  font-weight: bold;
}
</style>