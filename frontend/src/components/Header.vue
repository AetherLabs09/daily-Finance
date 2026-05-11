<script setup lang="ts">import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '../stores/user';
import { ElMenu, ElMenuItem, ElButton, ElInput, ElDropdown, ElDropdownItem } from 'element-plus';
const router = useRouter();
const userStore = useUserStore();
const searchKeyword = ref('');
const handleSearch = () => {
 if (searchKeyword.value.trim()) {
 router.push(`/search?keyword=${encodeURIComponent(searchKeyword.value)}`);
 }
};
const handleLogout = () => {
 userStore.logout();
 router.push('/');
};
const navItems = [
 { name: '首页', path: '/' },
 { name: '杂志', path: '/magazine' },
 { name: '新闻', path: '/news' },
 { name: '专题', path: '/topics' },
 { name: '收藏', path: '/favorite' },
 { name: '缓存', path: '/cache' },
 { name: '订阅', path: '/subscription' }
];
</script>

<template>
  <header class="header">
    <div class="header-content">
      <div class="logo" @click="router.push('/')">
        <h1>财经杂志</h1>
      </div>
      
      <div class="search-bar">
        <ElInput 
          v-model="searchKeyword" 
          placeholder="搜索文章、杂志..." 
          @keyup.enter="handleSearch"
        />
        <ElButton @click="handleSearch">搜索</ElButton>
      </div>
      
      <nav class="nav">
        <ElMenu mode="horizontal">
          <ElMenuItem 
            v-for="item in navItems" 
            :key="item.path"
            @click="router.push(item.path)"
            :class="{ active: router.currentRoute.value.path === item.path }"
          >
            {{ item.name }}
          </ElMenuItem>
        </ElMenu>
      </nav>
      
      <div class="user-area">
        <template v-if="userStore.isLoggedIn">
          <ElDropdown>
            <span class="user-name">{{ userStore.username }}</span>
            <template #dropdown>
              <ElDropdownItem @click="router.push('/subscription')">订阅管理</ElDropdownItem>
              <ElDropdownItem @click="handleLogout">退出登录</ElDropdownItem>
            </template>
          </ElDropdown>
        </template>
        <template v-else>
          <ElButton @click="router.push('/login')">登录</ElButton>
          <ElButton type="primary" @click="router.push('/register')">注册</ElButton>
        </template>
      </div>
    </div>
  </header>
</template>

<style scoped>
.header {
  background: linear-gradient(135deg, #1e3a5f 0%, #2d5a87 100%);
  color: white;
  padding: 1rem 0;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 2rem;
}

.logo h1 {
  font-size: 1.8rem;
  font-weight: bold;
  cursor: pointer;
  margin: 0;
}

.search-bar {
  display: flex;
  gap: 0.5rem;
  flex: 1;
  max-width: 400px;
  margin: 0 2rem;
}

.search-bar :deep(.el-input) {
  width: 100%;
}

.nav :deep(.el-menu) {
  background: transparent;
  border: none;
}

.nav :deep(.el-menu-item) {
  color: white;
}

.nav :deep(.el-menu-item:hover),
.nav :deep(.el-menu-item.active) {
  background: rgba(255, 255, 255, 0.1);
}

.user-area {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.user-name {
  cursor: pointer;
  padding: 0.5rem 1rem;
}
</style>