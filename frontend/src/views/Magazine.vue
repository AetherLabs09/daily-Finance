<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import MagazineCard from '../components/MagazineCard.vue'
import { magazineAPI } from '../api'
import { ElRow, ElCol, ElPagination, ElSelect, ElOption, ElInput, ElButton } from 'element-plus'

const magazines = ref<any[]>([])
const total = ref(0)
const currentPage = ref(1)
const pageSize = ref(8)
const category = ref('')
const keyword = ref('')

const categories = ['全部', '周刊', '月刊']

const loadMagazines = async () => {
  try {
    const params: any = { page: currentPage.value, limit: pageSize.value }
    if (keyword.value) {
      params.keyword = keyword.value
    }
    if (category.value && category.value !== '全部') {
      params.category = category.value
    }
    
    const res = keyword.value ? await magazineAPI.search(params) : await magazineAPI.getList(params)
    magazines.value = res.data.magazines || res.data
    total.value = res.data.total || magazines.value.length
  } catch (error) {
    console.error('Failed to load magazines:', error)
  }
}

onMounted(() => {
  loadMagazines()
})

const handlePageChange = (page: number) => {
  currentPage.value = page
  loadMagazines()
}

const handleSearch = () => {
  currentPage.value = 1
  loadMagazines()
}
</script>

<template>
  <div class="magazine-container">
    <Header />
    
    <main class="main-content">
      <div class="search-bar">
        <ElInput 
          v-model="keyword" 
          placeholder="搜索杂志..." 
          @keyup.enter="handleSearch"
        />
        <ElSelect v-model="category" placeholder="选择类别">
          <ElOption v-for="cat in categories" :key="cat" :label="cat" :value="cat" />
        </ElSelect>
        <ElButton type="primary" @click="handleSearch">搜索</ElButton>
      </div>

      <div class="section-header">
        <h2>杂志库</h2>
        <p>往期杂志完整存档，支持按出版日期、栏目分类浏览</p>
      </div>

      <ElRow :gutter="20">
        <ElCol v-for="mag in magazines" :key="mag.id" :span="6">
          <MagazineCard 
            :id="mag.id"
            :title="mag.title"
            :issue-date="mag.issue_date"
            :cover-image="mag.cover_image"
            :category="mag.category"
            :description="mag.description"
            :price="mag.price"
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
.magazine-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding: 2rem;
  max-width: 1400px;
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