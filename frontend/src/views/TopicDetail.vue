<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import { topicAPI } from '../api'
import { ElDivider, ElButton } from 'element-plus'

const route = useRoute()
const router = useRouter()

const topic = ref<any>(null)
const articles = ref<any[]>([])

onMounted(async () => {
  const id = parseInt(route.params.id as string)
  try {
    const [topicRes, articlesRes] = await Promise.all([
      topicAPI.getDetail(id),
      topicAPI.getArticles(id)
    ])
    topic.value = topicRes.data
    articles.value = articlesRes.data
  } catch (error) {
    console.error('Failed to load topic:', error)
  }
})

const handleArticleClick = (article: any) => {
  if (article.article_type === 'news' || article.type === 'news') {
    router.push(`/news/${article.article_id || article.id}`)
  } else {
    router.push(`/magazine/${article.article_id || article.id}`)
  }
}
</script>

<template>
  <div class="topic-detail-container">
    <Header />
    
    <main class="main-content" v-if="topic">
      <div class="topic-header">
        <img :src="topic.cover_image" :alt="topic.title" />
        <div class="topic-info">
          <h1>{{ topic.title }}</h1>
          <p>{{ topic.description }}</p>
        </div>
      </div>

      <ElDivider />

      <div class="articles-section">
        <h2>专题文章列表</h2>
        <div class="articles-list">
          <div 
            v-for="article in articles" 
            :key="article.id || article.article_id" 
            class="article-item"
            @click="handleArticleClick(article)"
          >
            <div class="article-type">
              {{ article.article_type === 'news' || article.type === 'news' ? '新闻' : '杂志' }}
            </div>
            <h3>{{ article.title }}</h3>
            <p>{{ article.description || article.content?.slice(0, 100) }}...</p>
          </div>
        </div>
      </div>
    </main>
    
    <Footer />
  </div>
</template>

<style scoped>
.topic-detail-container {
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

.topic-header {
  margin-bottom: 2rem;
}

.topic-header img {
  width: 100%;
  height: 300px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 1.5rem;
}

.topic-info h1 {
  font-size: 2rem;
  margin-bottom: 0.75rem;
}

.topic-info p {
  color: #666;
  line-height: 1.6;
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
  cursor: pointer;
  transition: background 0.3s;
}

.article-item:hover {
  background: #e9ecef;
}

.article-type {
  display: inline-block;
  background: #2d5a87;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.8rem;
  margin-bottom: 0.75rem;
}

.article-item h3 {
  font-size: 1.1rem;
  margin-bottom: 0.5rem;
}

.article-item p {
  color: #666;
  font-size: 0.9rem;
}
</style>