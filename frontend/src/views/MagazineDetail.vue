<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import { magazineAPI, favoriteAPI, cacheAPI, subscriptionAPI } from '../api'
import { useUserStore } from '../stores/user'
import { ElButton, ElDivider, ElIcon, ElDialog, ElInput, ElMessage } from 'element-plus'
import dayjs from 'dayjs'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const magazine = ref<any>(null)
const articles = ref<any[]>([])
const isFavorite = ref(false)
const isCached = ref(false)
const showNoteModal = ref(false)
const noteContent = ref('')
const currentArticle = ref<any>(null)
const isSubscribed = ref(false)

const formatDate = (date: string) => {
  return dayjs(date).format('YYYY年MM月DD日')
}

const checkSubscription = async () => {
  if (!userStore.isLoggedIn) return
  try {
    const res = await subscriptionAPI.getActive({ userId: userStore.userId })
    isSubscribed.value = !!res.data
  } catch (error) {
    console.error('Failed to check subscription:', error)
  }
}

const checkFavorite = async () => {
  if (!userStore.isLoggedIn) return
  try {
    const res = await favoriteAPI.getList({ userId: userStore.userId })
    isFavorite.value = res.data.some(f => f.article_type === 'magazine' && f.article_id === parseInt(route.params.id as string))
  } catch (error) {
    console.error('Failed to check favorite:', error)
  }
}

const checkCache = async () => {
  if (!userStore.isLoggedIn) return
  try {
    const res = await cacheAPI.check({ 
      userId: userStore.userId, 
      articleType: 'magazine', 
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
        articleType: 'magazine', 
        articleId: parseInt(route.params.id as string) 
      })
      isFavorite.value = false
      ElMessage.success('已取消收藏')
    } else {
      await favoriteAPI.add({ 
        userId: userStore.userId, 
        articleType: 'magazine', 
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
        articleType: 'magazine', 
        articleId: parseInt(route.params.id as string) 
      })
      isCached.value = false
      ElMessage.success('已删除缓存')
    } else {
      const content = JSON.stringify({ magazine: magazine.value, articles: articles.value })
      await cacheAPI.add({ 
        userId: userStore.userId, 
        articleType: 'magazine', 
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

const openNoteModal = (article: any) => {
  currentArticle.value = article
  showNoteModal.value = true
}

const addNote = async () => {
  if (!userStore.isLoggedIn || !currentArticle.value) return
  
  try {
    await favoriteAPI.add({ 
      userId: userStore.userId, 
      articleType: 'magazine', 
      articleId: currentArticle.value.id 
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
    const [magRes, artRes] = await Promise.all([
      magazineAPI.getDetail(id),
      magazineAPI.getArticles(id)
    ])
    magazine.value = magRes.data
    articles.value = artRes.data
    await checkSubscription()
    await checkFavorite()
    await checkCache()
  } catch (error) {
    console.error('Failed to load magazine:', error)
  }
})
</script>

<template>
  <div class="magazine-detail-container">
    <Header />
    
    <main class="main-content" v-if="magazine">
      <div class="magazine-header">
        <div class="cover-wrapper">
          <img :src="magazine.cover_image" :alt="magazine.title" />
        </div>
        <div class="magazine-info">
          <div class="category">{{ magazine.category }}</div>
          <h1>{{ magazine.title }}</h1>
          <p class="date">{{ formatDate(magazine.issue_date) }}</p>
          <p class="description">{{ magazine.description }}</p>
          <div class="price">¥{{ magazine.price.toFixed(2) }}</div>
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
            <ElButton 
              v-if="!isSubscribed" 
              type="danger" 
              @click="router.push('/subscription')"
            >
              订阅阅读
            </ElButton>
          </div>
        </div>
      </div>

      <ElDivider />

      <div class="articles-section">
        <h2>本期文章</h2>
        <div class="articles-list">
          <div 
            v-for="article in articles" 
            :key="article.id" 
            class="article-item"
          >
            <div class="article-header">
              <span class="page">P{{ article.page_number }}</span>
              <span class="column">{{ article.column }}</span>
            </div>
            <h3 class="article-title">{{ article.title }}</h3>
            <p class="article-author">作者：{{ article.author }}</p>
            <div class="article-content">{{ article.content }}</div>
            <div class="article-actions">
              <ElButton size="small" @click="openNoteModal(article)">添加笔记</ElButton>
            </div>
          </div>
        </div>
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
.magazine-detail-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding: 2rem;
  max-width: 1000px;
  margin: 0 auto;
  width: 100%;
}

.magazine-header {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
}

.cover-wrapper img {
  width: 300px;
  height: 400px;
  object-fit: cover;
  border-radius: 8px;
}

.magazine-info {
  flex: 1;
}

.category {
  display: inline-block;
  background: #2d5a87;
  color: white;
  padding: 0.3rem 0.8rem;
  border-radius: 4px;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.magazine-info h1 {
  font-size: 1.8rem;
  margin-bottom: 0.5rem;
}

.date {
  color: #666;
  margin-bottom: 1rem;
}

.description {
  color: #666;
  line-height: 1.6;
  margin-bottom: 1rem;
}

.price {
  font-size: 1.5rem;
  color: #e74c3c;
  font-weight: bold;
  margin-bottom: 1.5rem;
}

.actions {
  display: flex;
  gap: 1rem;
}

.articles-section h2 {
  font-size: 1.4rem;
  margin-bottom: 1.5rem;
}

.article-item {
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.article-header {
  display: flex;
  gap: 1rem;
  margin-bottom: 0.75rem;
}

.page {
  background: #1e3a5f;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.85rem;
}

.column {
  color: #666;
  font-size: 0.9rem;
}

.article-title {
  font-size: 1.2rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.article-author {
  color: #888;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.article-content {
  color: #444;
  line-height: 1.8;
  margin-bottom: 1rem;
}

.article-actions {
  text-align: right;
}
</style>