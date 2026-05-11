<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import { favoriteAPI } from '../api'
import { useUserStore } from '../stores/user'
import { ElButton, ElSelect, ElOption, ElRow, ElCol, ElMessage } from 'element-plus'

const router = useRouter()
const userStore = useUserStore()

const favorites = ref<any[]>([])
const folders = ref<string[]>(['默认收藏夹'])
const selectedFolder = ref('默认收藏夹')

const filteredFavorites = computed(() => {
  if (selectedFolder.value === '全部') {
    return favorites.value
  }
  return favorites.value.filter(f => f.folder_name === selectedFolder.value)
})

onMounted(async () => {
  if (!userStore.isLoggedIn) {
    router.push('/login')
    return
  }
  await loadFavorites()
})

const loadFavorites = async () => {
  try {
    const [favRes, folderRes] = await Promise.all([
      favoriteAPI.getList({ userId: userStore.userId }),
      favoriteAPI.getFolders({ userId: userStore.userId })
    ])
    favorites.value = favRes.data
    folders.value = ['全部', ...folderRes.data]
  } catch (error) {
    console.error('Failed to load favorites:', error)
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
    await favoriteAPI.delete({ 
      userId: userStore.userId, 
      articleType: item.article_type, 
      articleId: item.article_id 
    })
    favorites.value = favorites.value.filter(f => 
      !(f.article_type === item.article_type && f.article_id === item.article_id)
    )
    ElMessage.success('已取消收藏')
  } catch (error) {
    ElMessage.error('操作失败')
  }
}
</script>

<template>
  <div class="favorite-container">
    <Header />
    
    <main class="main-content">
      <div class="section-header">
        <h2>我的收藏</h2>
        <ElSelect v-model="selectedFolder" placeholder="选择收藏夹">
          <ElOption v-for="folder in folders" :key="folder" :label="folder" :value="folder" />
        </ElSelect>
      </div>

      <div v-if="filteredFavorites.length > 0" class="favorites-list">
        <ElRow :gutter="20">
          <ElCol v-for="item in filteredFavorites" :key="`${item.article_type}-${item.article_id}`" :span="6">
            <div class="favorite-item">
              <div class="item-header">
                <span class="type">{{ item.article_type === 'news' ? '新闻' : '杂志' }}</span>
                <span class="folder">{{ item.folder_name }}</span>
              </div>
              <div class="item-content" @click="handleItemClick(item)">
                <h3>文章ID: {{ item.article_id }}</h3>
              </div>
              <ElButton size="small" type="danger" @click="handleDelete(item)">删除</ElButton>
            </div>
          </ElCol>
        </ElRow>
      </div>

      <div v-else class="no-favorites">
        <p>暂无收藏内容</p>
      </div>
    </main>
    
    <Footer />
  </div>
</template>

<style scoped>
.favorite-container {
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

.favorites-list {
  margin-top: 1rem;
}

.favorite-item {
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 1rem;
}

.item-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.75rem;
}

.type {
  background: #2d5a87;
  color: white;
  padding: 0.2rem 0.6rem;
  border-radius: 4px;
  font-size: 0.75rem;
}

.folder {
  color: #666;
  font-size: 0.85rem;
}

.item-content {
  cursor: pointer;
  margin-bottom: 0.75rem;
}

.item-content h3 {
  font-size: 1rem;
}

.no-favorites {
  text-align: center;
  padding: 4rem;
}

.no-favorites p {
  color: #666;
  font-size: 1.1rem;
}
</style>