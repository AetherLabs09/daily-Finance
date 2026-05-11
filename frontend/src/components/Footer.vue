<script setup lang="ts">
</script>

<template>
  <footer class="footer">
    <div class="footer-content">
      <div class="footer-section">
        <h3>关于我们</h3>
        <p>专注财经资讯，提供深度报道与专业分析</p>
      </div>
      <div class="footer-section">
        <h3>联系方式</h3>
        <p>邮箱：contact@financemag.com</p>
        <p>电话：400-888-8888</p>
      </div>
      <div class="footer-section">
        <h3>服务条款</h3>
        <a href="#">用户协议</a>
        <a href="#">隐私政策</a>
        <a href="#">订阅说明</a>
      </div>
    </div>
    <div class="copyright">
      <p>&copy; 2024 财经杂志. All rights reserved.</p>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: #1e3a5f;
  color: white;
  padding: 2rem 0;
  margin-top: auto;
}

.footer-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  justify-content: space-around;
  padding: 0 2rem;
}

.footer-section {
  flex: 1;
}

.footer-section h3 {
  margin-bottom: 1rem;
}

.footer-section p {
  margin: 0.5rem 0;
  color: #ccc;
}

.footer-section a {
  display: block;
  color: #ccc;
  text-decoration: none;
  margin: 0.5rem 0;
}

.footer-section a:hover {
  color: white;
}

.copyright {
  text-align: center;
  margin-top: 2rem;
  padding-top: 1rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: #666;
}
</style>