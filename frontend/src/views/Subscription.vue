<script setup lang="ts">
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import Header from '../components/Header.vue'
import Footer from '../components/Footer.vue'
import { subscriptionAPI } from '../api'
import { useUserStore } from '../stores/user'
import { ElButton, ElCard, ElInput, ElDialog, ElMessage } from 'element-plus'
import dayjs from 'dayjs'

const router = useRouter()
const userStore = useUserStore()

const activeSubscription = ref<any>(null)
const subscriptions = ref<any[]>([])
const showRedeemModal = ref(false)
const redeemCode = ref('')

const plans = [
  { name: '单期购买', type: 'single', durationDays: 7, price: 15, description: '阅读当期杂志' },
  { name: '季度订阅', type: 'quarter', durationDays: 90, price: 99, description: '连续3个月无限阅读' },
  { name: '年度订阅', type: 'annual', durationDays: 365, price: 299, description: '全年无限阅读 + 专属权益' }
]

const formatDate = (date: string) => {
  return dayjs(date).format('YYYY年MM月DD日')
}

const subscriptionStatus = computed(() => {
  if (!activeSubscription.value) return { status: 'none', text: '未订阅', color: 'default' }
  
  const endDate = dayjs(activeSubscription.value.end_date)
  const now = dayjs()
  
  if (endDate.isAfter(now)) {
    return { 
      status: 'active', 
      text: `已订阅 - ${formatDate(activeSubscription.value.end_date)}到期`, 
      color: 'success' 
    }
  }
  return { status: 'expired', text: '订阅已过期', color: 'warning' }
})

onMounted(async () => {
  if (!userStore.isLoggedIn) {
    router.push('/login')
    return
  }
  await loadSubscriptions()
})

const loadSubscriptions = async () => {
  try {
    const [activeRes, listRes] = await Promise.all([
      subscriptionAPI.getActive({ userId: userStore.userId }),
      subscriptionAPI.getList({ userId: userStore.userId })
    ])
    activeSubscription.value = activeRes.data
    subscriptions.value = listRes.data
  } catch (error) {
    console.error('Failed to load subscriptions:', error)
  }
}

const handleSubscribe = async (plan: any) => {
  try {
    await subscriptionAPI.create({
      userId: userStore.userId,
      type: plan.type,
      durationDays: plan.durationDays
    })
    await loadSubscriptions()
    ElMessage.success('订阅成功')
  } catch (error) {
    ElMessage.error('订阅失败')
  }
}

const handleExtend = async (plan: any) => {
  try {
    await subscriptionAPI.extend({
      userId: userStore.userId,
      days: plan.durationDays
    })
    await loadSubscriptions()
    ElMessage.success('续费成功')
  } catch (error) {
    ElMessage.error('续费失败')
  }
}

const handleRedeem = async () => {
  try {
    await subscriptionAPI.redeem({
      userId: userStore.userId,
      code: redeemCode.value
    })
    showRedeemModal.value = false
    redeemCode.value = ''
    await loadSubscriptions()
    ElMessage.success('兑换成功')
  } catch (error) {
    ElMessage.error('兑换失败，请检查兑换码是否有效')
  }
}

const handleCancel = async (id: number) => {
  try {
    await subscriptionAPI.cancel(id)
    await loadSubscriptions()
    ElMessage.success('已取消订阅')
  } catch (error) {
    ElMessage.error('取消失败')
  }
}
</script>

<template>
  <div class="subscription-container">
    <Header />
    
    <main class="main-content">
      <div class="section-header">
        <h2>订阅管理</h2>
        <ElButton type="primary" @click="showRedeemModal = true">兑换码激活</ElButton>
      </div>

      <div class="subscription-status">
        <ElCard>
          <div class="status-info">
            <span class="status-label">当前状态</span>
            <span :class="['status-value', subscriptionStatus.color]">{{ subscriptionStatus.text }}</span>
          </div>
        </ElCard>
      </div>

      <div class="plans-section">
        <h3>订阅方案</h3>
        <div class="plans-grid">
          <ElCard v-for="plan in plans" :key="plan.type" class="plan-card">
            <h4>{{ plan.name }}</h4>
            <p class="price">¥{{ plan.price }}</p>
            <p class="description">{{ plan.description }}</p>
            <ElButton 
              :type="subscriptionStatus.status === 'active' ? 'success' : 'primary'"
              @click="subscriptionStatus.status === 'active' ? handleExtend(plan) : handleSubscribe(plan)"
            >
              {{ subscriptionStatus.status === 'active' ? '续费' : '立即订阅' }}
            </ElButton>
          </ElCard>
        </div>
      </div>

      <div class="history-section">
        <h3>订阅历史</h3>
        <div v-if="subscriptions.length > 0" class="history-list">
          <div v-for="sub in subscriptions" :key="sub.id" class="history-item">
            <div class="history-info">
              <span class="type">{{ sub.type }}</span>
              <span class="date">{{ formatDate(sub.start_date) }} - {{ formatDate(sub.end_date) }}</span>
            </div>
            <span :class="['status', sub.status === 'active' ? 'success' : 'default']">{{ sub.status }}</span>
          </div>
        </div>
        <div v-else class="no-history">
          <p>暂无订阅记录</p>
        </div>
      </div>

      <div class="benefits-section">
        <h3>会员专属权益</h3>
        <ul class="benefits-list">
          <li>✓ 免费阅读全部内容</li>
          <li>✓ 提前看新刊</li>
          <li>✓ 专属专题内容</li>
          <li>✓ 无广告阅读体验</li>
          <li>✓ 优先客服支持</li>
        </ul>
      </div>
    </main>
    
    <Footer />

    <ElDialog title="兑换码激活" v-model="showRedeemModal">
      <ElInput v-model="redeemCode" placeholder="请输入兑换码" />
      <template #footer>
        <ElButton @click="showRedeemModal = false">取消</ElButton>
        <ElButton type="primary" @click="handleRedeem">兑换</ElButton>
      </template>
    </ElDialog>
  </div>
</template>

<style scoped>
.subscription-container {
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

.subscription-status {
  margin-bottom: 2rem;
}

.status-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.status-label {
  font-size: 1rem;
  color: #666;
}

.status-value {
  font-size: 1.1rem;
  font-weight: bold;
}

.status-value.default {
  color: #666;
}

.status-value.success {
  color: #27ae60;
}

.status-value.warning {
  color: #f39c12;
}

.plans-section h3 {
  margin-bottom: 1.5rem;
  font-size: 1.3rem;
}

.plans-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  margin-bottom: 2rem;
}

.plan-card {
  text-align: center;
  padding: 1.5rem;
}

.plan-card h4 {
  margin-bottom: 0.5rem;
}

.price {
  font-size: 1.5rem;
  color: #e74c3c;
  font-weight: bold;
  margin-bottom: 0.5rem;
}

.description {
  color: #666;
  margin-bottom: 1rem;
}

.history-section h3 {
  margin-bottom: 1.5rem;
  font-size: 1.3rem;
}

.history-list {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1rem;
}

.history-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0.75rem 0;
  border-bottom: 1px solid #e9ecef;
}

.history-item:last-child {
  border-bottom: none;
}

.history-info {
  display: flex;
  gap: 1.5rem;
}

.history-info .type {
  background: #2d5a87;
  color: white;
  padding: 0.25rem 0.75rem;
  border-radius: 4px;
  font-size: 0.85rem;
}

.history-info .date {
  color: #666;
}

.history-item .status {
  font-size: 0.9rem;
}

.history-item .status.success {
  color: #27ae60;
}

.no-history {
  text-align: center;
  padding: 2rem;
  background: #f8f9fa;
  border-radius: 8px;
}

.no-history p {
  color: #666;
}

.benefits-section h3 {
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.benefits-list {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
}

.benefits-list li {
  margin-bottom: 0.5rem;
  color: #444;
}
</style>