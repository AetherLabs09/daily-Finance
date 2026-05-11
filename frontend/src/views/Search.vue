<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import { magazineAPI, newsAPI } from '../api'
import { ElInput, ElButton, ElSelect, ElOption, ElRow, ElCol, ElDivider } from 'element-plus'

const route = useRoute()
const router = useRouter()

const keyword = ref('')
const type = ref('all')
const magazines = ref<any[]>([])
const newsList = ref<any[]>([])

const hasResults = computed(() => magazines.value.length > 0 || newsList.value.length > 0)

onMounted(async () => {
  const searchKeyword = route.query.keyword as string
  if (searchKeyword) {
    keyword.value = searchKeyword
    await performSearch()
  }
})

const performSearch = async () => {
  try {
    magazines.value = []
    newsList.value = []
    
    if (type.value === 'all' || type.value === 'magazine') {
      const magRes = await magazineAPI.search({ keyword: keyword.value })
      magazines.value = magRes.data
    }
    
    if (type.value === 'all' || type.value === 'news') {
      const newsRes = await newsAPI.search({ keyword: keyword.value })
      newsList.value = newsRes.data
    }
  } catch (error) {
    console.error('Search failed:', error)
  }
}

const handleSearch = () => {
  if (keyword.value.trim()) {
    router.push(`/search?keyword=${encodeURIComponent(keyword.value)}`)
    performSearch()
  }
}
</script>

<template>
  <div class="search-container">
    <Header />
    
    <main class="main-content">
      <div class="search-bar">
        <ElInput 
          v-model="keyword" 
          placeholder="搜索文章、杂志..." 
          @keyup.enter="handleSearch"
        />
        <ElSelect v-model="type" placeholder="搜索类型">
          <ElOption label="全部" value="all" />
          <ElOption label="杂志" value="magazine" />
          <ElOption label="新闻" value="news" />
        </ElSelect>
        <ElButton type="primary" @click="handleSearch">搜索</ElButton>
      </div>

      <div v-if="hasResults" class="results">
        <div v-if="magazines.length > 0" class="result-section">
          <h3>杂志结果 ({{ magazines.length }})</h3>
          <ElRow :gutter="20">
            <ElCol v-for="mag in magazines" :key="mag.id" :span="6">
              <div class="mag-item" @click="router.push(`/magazine/${mag.id}`)">
                <img :src="mag.cover_image" :alt="mag.title" />
                <h4>{{ mag.title }}</h4>
                <p>{{ mag.description }}</p>
              </div>
            </ElCol>
          </ElRow>
        </div>

        <ElDivider v-if="magazines.length > 0 && newsList.length > 0" />

        <div v-if="newsList.length > 0" class="result-section">
          <h3>新闻结果 ({{ newsList.length }})</h3>
          <div class="news-list">
            <div 
              v-for="news in newsList" 
              :key="news.id" 
              class="news-item"
              @click="router.push(`/news/${news.id}`)"
            >
              <h4>{{ news.title }}</h4>
              <p>{{ news.content.slice(0, 100) }}...</p>
              <span class="author">{{ news.author }}</span>
            </div>
          </div>
        </div>
      </div>

      <div v-else class="no-results">
        <p>未找到相关内容</p>
      </div>
    </main>
    
    <Footer />
  </div>
</template>

<style scoped>
.search-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.search-bar {
  display: flex;
  gap: 1rem;
  margin-bottom: 2rem;
  max-width: 600px;
}

.search-bar :deep(.el-input) {
  flex: 1;
}

.result-section h3 {
  margin-bottom: 1rem;
  font-size: 1.2rem;
}

.mag-item {
  cursor: pointer;
  margin-bottom: 1rem;
}

.mag-item img {
  width: 100%;
  height: 150px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 0.5rem;
}

.mag-item h4 {
  font-size: 0.95rem;
  margin-bottom: 0.25rem;
}

.mag-item p {
  color: #666;
  font-size: 0.85rem;
  overflow: hidden;
  text-overflow: ellipsis;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}

.news-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.news-item {
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s;
}

.news-item:hover {
  background: #e9ecef;
}

.news-item h4 {
  font-size: 1rem;
  margin-bottom: 0.5rem;
}

.news-item p {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.news-item .author {
  color: #888;
  font-size: 0.8rem;
}

.no-results {
  text-align: center;
  padding: 4rem;
}

.no-results p {
  color: #666;
  font-size: 1.1rem;
}
</style>