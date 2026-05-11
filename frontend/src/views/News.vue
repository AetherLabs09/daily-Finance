<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import NewsCard from '../components/NewsCard.vue'
import { newsAPI } from '../api'
import { ElRow, ElCol, ElPagination, ElSelect, ElOption, ElInput, ElButton } from 'element-plus'

const newsList = ref<any[]>([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(10)
const category = ref('')
const keyword = ref('')
const sortBy = ref('time')

const categories = ['全部', '金融', '股市', '产业', '政经', '消费', '科技', '国际']

const loadNews = async () => {
  try {
    const params: any = { page: currentPage.value, limit: pageSize.value }
    if (keyword.value) {
      params.keyword = keyword.value
    }
    if (category.value && category.value !== '全部') {
      params.category = category.value
    }
    
    const res = keyword.value ? await newsAPI.search(params) : await newsAPI.getList(params)
    newsList.value = res.data.news || res.data
    total.value = res.data.total || newsList.value.length
  } catch (error) {
    console.error('Failed to load news:', error)
  }
}

onMounted(() => {
  loadNews()
})

const handlePageChange = (page: number) => {
  currentPage.value = page
  loadNews()
}

const handleSearch = () => {
  currentPage.value = 1
  loadNews()
}
</script>

<template>
  <div class="news-container">
    <Header />
    
    <main class="main-content">
      <div class="search-bar">
        <ElInput 
          v-model="keyword" 
          placeholder="搜索新闻..." 
          @keyup.enter="handleSearch"
        />
        <ElSelect v-model="category" placeholder="选择分类">
          <ElOption v-for="cat in categories" :key="cat" :label="cat" :value="cat" />
        </ElSelect>
        <ElSelect v-model="sortBy" placeholder="排序方式">
          <ElOption label="最新发布" value="time" />
          <ElOption label="阅读量" value="read" />
          <ElOption label="热度" value="hot" />
        </ElSelect>
        <ElButton type="primary" @click="handleSearch">搜索</ElButton>
      </div>

      <div class="section-header">
        <h2>财经新闻</h2>
        <p>全球财经头条、政策解读、股市动态、行业分析</p>
      </div>

      <ElRow :gutter="20">
        <ElCol v-for="news in newsList" :key="news.id" :span="12">
          <NewsCard
            :id="news.id"
            :title="news.title"
            :content="news.content"
            :author="news.author"
            :category="news.category"
            :hot="news.hot"
            :read-count="news.read_count"
            :created-at="news.created_at"
          />
        </ElCol>
      </ElRow>

      <div class="pagination">
        <ElPagination
          v-model:current-page="currentPage"
          :page-size="pageSize"
          :total="total"
          @current-change="handlePageChange"
        />
      </div>
    </main>
    
    <Footer />
  </div>
</template>

<style scoped>
.news-container {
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
  max-width: 800px;
}

.search-bar :deep(.el-input) {
  flex: 1;
}

.section-header {
  margin-bottom: 2rem;
}

.section-header h2 {
  font-size: 1.8rem;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.section-header p {
  color: #666;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 3rem;
}
</style>