<script setup lang="ts">
import { ref, onMounted } from 'vue'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import MagazineCard from '../components/MagazineCard.vue'
import NewsCard from '../components/NewsCard.vue'
import TopicCard from '../components/TopicCard.vue'
import { magazineAPI, newsAPI, topicAPI } from '../api'
import { ElRow, ElCol, ElButton, ElDivider } from 'element-plus'
import { useRouter } from 'vue-router'

const router = useRouter()
const magazines = ref<any[]>([])
const news = ref<any[]>([])
const hotNews = ref<any[]>([])
const topics = ref<any[]>([])

onMounted(async () => {
  try {
    const [magRes, newsRes, hotRes, topicRes] = await Promise.all([
      magazineAPI.getList({ page: 1, limit: 4 }),
      newsAPI.getList({ page: 1, limit: 6 }),
      newsAPI.getHot({ limit: 5 }),
      topicAPI.getHot({ limit: 3 })
    ])
    
    magazines.value = magRes.data.magazines
    news.value = newsRes.data.news
    hotNews.value = hotRes.data
    topics.value = topicRes.data
  } catch (error) {
    console.error('Failed to load data:', error)
  }
})

const categories = ['政经', '金融', '公司', '产业', '消费', '科技', '国际']
</script>

<template>
  <div class="home-container">
    <Header />
    
    <main class="main-content">
      <section class="hero-section">
        <div class="hero-content">
          <h2>洞察财经趋势 · 把握投资机遇</h2>
          <p>提供权威财经资讯、深度分析报告与专业投资建议</p>
          <ElButton type="primary" size="large" @click="router.push('/magazine')">
            立即阅读
          </ElButton>
        </div>
      </section>

      <section class="section">
        <div class="section-header">
          <h3>最新杂志</h3>
          <ElButton text @click="router.push('/magazine')">查看更多 →</ElButton>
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
      </section>

      <section class="section">
        <div class="section-header">
          <h3>热点新闻</h3>
          <ElButton text @click="router.push('/news')">查看更多 →</ElButton>
        </div>
        <ElRow :gutter="20">
          <ElCol :span="8">
            <div class="hot-news-list">
              <div 
                v-for="(item, index) in hotNews" 
                :key="item.id" 
                class="hot-news-item"
                :class="{ 'top-news': index === 0 }"
                @click="router.push(`/news/${item.id}`)"
              >
                <span class="rank">{{ index + 1 }}</span>
                <span class="news-title">{{ item.title }}</span>
              </div>
            </div>
          </ElCol>
          <ElCol :span="16">
            <ElRow :gutter="15">
              <ElCol v-for="item in news.slice(0, 4)" :key="item.id" :span="12">
                <NewsCard
                  :id="item.id"
                  :title="item.title"
                  :content="item.content"
                  :author="item.author"
                  :category="item.category"
                  :hot="item.hot"
                  :read-count="item.read_count"
                  :created-at="item.created_at"
                />
              </ElCol>
            </ElRow>
          </ElCol>
        </ElRow>
      </section>

      <section class="section">
        <div class="section-header">
          <h3>深度专题</h3>
          <ElButton text @click="router.push('/topics')">查看更多 →</ElButton>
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
      </section>

      <section class="section">
        <div class="section-header">
          <h3>内容分类</h3>
        </div>
        <div class="category-grid">
          <div 
            v-for="cat in categories" 
            :key="cat" 
            class="category-item"
            @click="router.push(`/news?category=${cat}`)"
          >
            <span>{{ cat }}</span>
          </div>
        </div>
      </section>
    </main>
    
    <Footer />
  </div>
</template>

<style scoped>
.home-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  padding: 2rem;
}

.hero-section {
  background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%);
  color: white;
  padding: 4rem 2rem;
  border-radius: 12px;
  margin-bottom: 2rem;
  text-align: center;
}

.hero-content h2 {
  font-size: 2.5rem;
  margin-bottom: 1rem;
}

.hero-content p {
  font-size: 1.1rem;
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 1.5rem;
}

.section {
  margin-bottom: 3rem;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1.5rem;
}

.section-header h3 {
  font-size: 1.4rem;
  font-weight: bold;
}

.hot-news-list {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.hot-news-item {
  display: flex;
  align-items: center;
  padding: 0.75rem;
  background: #f8f9fa;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.3s;
}

.hot-news-item:hover {
  background: #e9ecef;
}

.hot-news-item.top-news {
  background: linear-gradient(135deg, #ffeaa7 0%, #fdcb6e 100%);
}

.rank {
  width: 24px;
  height: 24px;
  background: #e74c3c;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.75rem;
  font-weight: bold;
  margin-right: 0.75rem;
}

.top-news .rank {
  background: #1e3a5f;
}

.news-title {
  font-size: 0.9rem;
  line-height: 1.4;
}

.category-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 1rem;
}

.category-item {
  text-align: center;
  padding: 1.5rem;
  background: #f8f9fa;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 1.1rem;
}

.category-item:hover {
  background: #2d5a87;
  color: white;
  transform: translateY(-3px);
}
</style>