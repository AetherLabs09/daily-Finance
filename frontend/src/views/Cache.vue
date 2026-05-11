<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import { cacheAPI } from '../api'
import { useUserStore } from '../stores/user'
import { ElButton, ElRow, ElCol, ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const caches = ref<any[]>([])

onMounted(async () => {
  if (!userStore.isLoggedIn) {
    router.push('/login')
    return
  }
  await loadCaches()
})

const loadCaches = async () => {
  try {
    const res = await cacheAPI.getList({ userId: userStore.userId })
    caches.value = res.data
  } catch (error) {
    console.error('Failed to load caches:', error)
  }
}

const handleItemClick = (item: any) => {
  if (item.article_type === 'news') {
    router.push(`/news/${item.article_id}`)
  } else {
    router.push(`/magazine/${item.article_id}`)
  }
}

const handleDelete = async (item: any) => {
  try {
    await cacheAPI.delete({ 
      userId: userStore.userId, 
      articleType: item.article_type, 
      articleId: item.article_id 
    })
    caches.value = caches.value.filter(c => 
      !(c.article_type === item.article_type && c.article_id === item.article_id)
    )
    ElMessage.success('已删除缓存')
  } catch (error) {
    ElMessage.error('操作失败')
  }
}

const handleClearAll = async () => {
  try {
    await cacheAPI.clearAll({ userId: userStore.userId })
    caches.value = []
    ElMessage.success('已清空所有缓存')
  } catch (error) {
    ElMessage.error('操作失败')
  }
}
</script>

<template>
  <div class="cache-container">
    <Header />
    
    <main class="main-content">
      <div class="section-header">
        <h2>离线缓存</h2>
        <ElButton type="danger" @click="handleClearAll">清空全部缓存</ElButton>
      </div>

      <div v-if="caches.length > 0" class="caches-list">
        <ElRow :gutter="20">
          <ElCol v-for="item in caches" :key="`${item.article_type}-${item.article_id}`" :span="6">
            <div class="cache-item">
              <div class="item-header">
                <span class="type">{{ item.article_type === 'news' ? '新闻' : '杂志' }}</span>
              </div>
              <div class="item-content" @click="handleItemClick(item)">
                <h3>文章ID: {{ item.article_id }}</h3>
              </div>
              <ElButton size="small" type="danger" @click="handleDelete(item)">删除</ElButton>
            </div>
          </ElCol>
        </ElRow>
      </div>

      <div v-else class="no-caches">
        <p>暂无离线缓存内容</p>
      </div>
    </main>
    
    <Footer />
  </div>
</template>

<style scoped>
.cache-container {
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

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
}

.section-header h2 {
  font-size: 1.8rem;
  font-weight: bold;
}

.caches-list {
  margin-top: 1rem;
}

.cache-item {
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.item-header {
  margin-bottom: 0.75rem;
}

.type {
  background: #27ae60;
  color: white;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  font-size: 0.75rem;
}

.item-content {
  cursor: pointer;
  margin-bottom: 0.75rem;
}

.item-content h3 {
  font-size: 1rem;
}

.no-caches {
  text-align: center;
  padding: 4rem;
}

.no-caches p {
  color: #666;
  font-size: 1.1rem;
}
</style>