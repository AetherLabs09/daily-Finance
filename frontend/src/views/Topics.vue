<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import TopicCard from '../components/TopicCard.vue'
import { topicAPI } from '../api'
import { ElRow, ElCol } from 'element-plus'

const topics = ref<any[]>([])

onMounted(async () => {
  try {
    const res = await topicAPI.getList()
    topics.value = res.data
  } catch (error) {
    console.error('Failed to load topics:', error)
  }
})
</script>

<template>
  <div class="topics-container">
    <Header />
    
    <main class="main-content">
      <div class="section-header">
        <h2>深度专题</h2>
        <p>提供原创调查报告、上市公司财报解读、行业白皮书等专业深度内容</p>
      </div>

      <ElRow :gutter="20">
        <ElCol v-for="topic in topics" :key="topic.id" :span="8">
          <TopicCard
            :id="topic.id"
            :title="topic.title"
            :description="topic.description"
            :cover-image="topic.cover_image"
            :is-hot="topic.is_hot"
          />
        </ElCol>
      </ElRow>
    </main>
    
    <Footer />
  </div>
</template>

<style scoped>
.topics-container {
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
</style>