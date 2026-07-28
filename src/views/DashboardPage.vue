<template>
  <div class="dashboard page-card">
    <h2 class="page-title">工作台</h2>
    <p class="desc">欢迎使用客户管理系统后台原型。请从左侧进入「客户管理」体验完整 CRUD 流程。</p>
    <el-row :gutter="16" class="cards">
      <el-col :span="8">
        <el-card shadow="hover">
          <div class="metric-label">客户总数</div>
          <div class="metric-value">{{ store.state.stats.total }}</div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover">
          <div class="metric-label">跟进中</div>
          <div class="metric-value">{{ store.state.stats.following }}</div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover">
          <div class="metric-label">已成交</div>
          <div class="metric-value">{{ store.state.stats.deal }}</div>
        </el-card>
      </el-col>
    </el-row>
    <el-button type="primary" @click="goCustomers">进入客户管理</el-button>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { customerStore as store } from '@/store/CustomerStore'
import { navigationService } from '@/services/NavigationService'

onMounted(() => {
  if (!store.state.allCustomers.length) {
    store.loadCustomers()
  } else {
    store.refreshStats()
  }
})

function goCustomers() {
  navigationService.navigateTo('/customers')
}
</script>

<style scoped lang="scss">
.desc {
  color: var(--crm-text-secondary);
  margin: 8px 0 20px;
}

.cards {
  margin-bottom: 24px;
}

.metric-label {
  color: var(--crm-text-secondary);
  font-size: 13px;
}

.metric-value {
  font-size: 28px;
  font-weight: 600;
  margin-top: 8px;
  color: var(--crm-primary);
}
</style>
