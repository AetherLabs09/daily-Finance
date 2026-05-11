<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import { newsAPI, favoriteAPI, cacheAPI } from '../api'
import { useUserStore } from '../stores/user'
import { ElButton, ElDivider, ElDialog, ElInput, ElMessage } from 'element-plus'
import dayjs from 'dayjs'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const news = ref<any>(null)
const isFavorite = ref(false)
const isCached = ref(false)
const showNoteModal = ref(false)
const noteContent = ref('')

const formatDate = (date: string) => {
  return dayjs(date).format('YYYY年MM月DD日 HH:mm')
}

const checkFavorite = async () => {
  if (!userStore.isLoggedIn) return
  try {
    const res = await favoriteAPI.getList({ userId: userStore.userId })
    isFavorite.value = res.data.some(f => f.article_type === 'news' && f.article_id === parseInt(route.params.id as string))
  } catch (error) {
    console.error('Failed to check favorite:', error)
  }
}

const checkCache = async () => {
  if (!userStore.isLoggedIn) return
  try {
    const res = await cacheAPI.check({ 
      userId: userStore.userId, 
      articleType: 'news', 
      articleId: parseInt(route.params.id as string) 
    })
    isCached.value = res.data.exists
  } catch (error) {
    console.error('Failed to check cache:', error)
  }
}

const toggleFavorite = async () => {
  if (!userStore.isLoggedIn) {
    router.push('/login')
    return
  }
  
  try {
    if (isFavorite.value) {
      await favoriteAPI.delete({ 
        userId: userStore.userId, 
        articleType: 'news', 
        articleId: parseInt(route.params.id as string) 
      })
      isFavorite.value = false
      ElMessage.success('已取消收藏')
    } else {
      await favoriteAPI.add({ 
        userId: userStore.userId, 
        articleType: 'news', 
        articleId: parseInt(route.params.id as string) 
      })
      isFavorite.value = true
      ElMessage.success('收藏成功')
    }
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const toggleCache = async () => {
  if (!userStore.isLoggedIn) {
    router.push('/login')
    return
  }
  
  try {
    if (isCached.value) {
      await cacheAPI.delete({ 
        userId: userStore.userId, 
        articleType: 'news', 
        articleId: parseInt(route.params.id as string) 
      })
      isCached.value = false
      ElMessage.success('已删除缓存')
    } else {
      const content = JSON.stringify(news.value)
      await cacheAPI.add({ 
        userId: userStore.userId, 
        articleType: 'news', 
        articleId: parseInt(route.params.id as string),
        content
      })
      isCached.value = true
      ElMessage.success('缓存成功')
    }
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const addNote = async () => {
  if (!userStore.isLoggedIn) {
    router.push('/login')
    return
  }
  
  try {
    await favoriteAPI.add({ 
      userId: userStore.userId, 
      articleType: 'news', 
      articleId: parseInt(route.params.id as string) 
    })
    showNoteModal.value = false
    noteContent.value = ''
    ElMessage.success('笔记已保存')
  } catch (error) {
    ElMessage.error('保存失败')
  }
}

onMounted(async () => {
  const id = parseInt(route.params.id as string)
  try {
    const res = await newsAPI.getDetail(id)
    news.value = res.data
    await checkFavorite()
    await checkCache()
  } catch (error) {
    console.error('Failed to load news:', error)
  }
})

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
  <div class="news-detail-container">
    <Header />
    
    <main class="main-content" v-if="news">
      <div class="news-header">
        <span class="category" :style="{ background: getCategoryColor(news.category) }">
          {{ news.category }}
        </span>
        <h1>{{ news.title }}</h1>
        <div class="meta">
          <span class="author">{{ news.author }}</span>
          <span class="date">{{ formatDate(news.created_at) }}</span>
          <span class="read">阅读量：{{ news.read_count }}</span>
        </div>
      </div>

      <div class="actions">
        <ElButton 
          :type="isFavorite ? 'primary' : 'default'" 
          @click="toggleFavorite"
        >
          {{ isFavorite ? '已收藏' : '收藏' }}
        </ElButton>
        <ElButton 
          :type="isCached ? 'success' : 'default'" 
          @click="toggleCache"
        >
          {{ isCached ? '已缓存' : '离线缓存' }}
        </ElButton>
        <ElButton @click="showNoteModal = true">添加笔记</ElButton>
      </div>

      <ElDivider />

      <div class="news-content">
        {{ news.content }}
      </div>
    </main>
    
    <Footer />

    <ElDialog title="添加笔记" v-model="showNoteModal" @close="noteContent = ''">
      <ElInput 
        v-model="noteContent" 
        type="textarea" 
        :rows="4" 
        placeholder="写下你的笔记..."
      />
      <template #footer>
        <ElButton @click="showNoteModal = false">取消</ElButton>
        <ElButton type="primary" @click="addNote">保存</ElButton>
      </template>
    </ElDialog>
  </div>
</template>

<style scoped>
.news-detail-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding: 2rem;
  max-width: 800px;
  margin: 0 auto;
  width: 100%;
}

.news-header {
  margin-bottom: 1.5rem;
}

.category {
  display: inline-block;
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 4px;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.news-header h1 {
  font-size: 2rem;
  margin-bottom: 1rem;
}

.meta {
  display: flex;
  gap: 1.5rem;
  color: #666;
}

.actions {
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
}

.news-content {
  line-height: 2;
  font-size: 1.1rem;
  color: #333;
}
</style>