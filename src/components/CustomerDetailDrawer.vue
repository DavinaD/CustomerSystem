<template>
  <el-drawer
    :model-value="visible"
    title="客户详情"
    size="480px"
    destroy-on-close
    @close="onClose"
  >
    <template v-if="customer">
      <el-descriptions :column="1" border>
        <el-descriptions-item label="客户编号">{{ customer.id }}</el-descriptions-item>
        <el-descriptions-item label="客户名称">{{ customer.name }}</el-descriptions-item>
        <el-descriptions-item label="联系人">{{ customer.contact }}</el-descriptions-item>
        <el-descriptions-item label="联系电话">{{ customer.phone }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ customer.email || '—' }}</el-descriptions-item>
        <el-descriptions-item label="所属行业">{{ customer.industry }}</el-descriptions-item>
        <el-descriptions-item label="客户等级">
          <el-tag :type="levelType(customer.level)" size="small">{{ customer.level }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="客户状态">
          <el-tag :type="statusType(customer.status)" size="small">{{ customer.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="地址">{{ customer.address || '—' }}</el-descriptions-item>
        <el-descriptions-item label="备注">{{ customer.remark || '—' }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ formatTime(customer.createdAt) }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ formatTime(customer.updatedAt) }}</el-descriptions-item>
      </el-descriptions>

      <div class="log-title">操作日志</div>
      <el-timeline v-if="customer.logs?.length">
        <el-timeline-item
          v-for="log in customer.logs"
          :key="log.id"
          :timestamp="formatTime(log.time)"
          placement="top"
        >
          <p class="log-action">{{ log.action }} · {{ log.operator }}</p>
          <p class="log-detail">{{ log.detail }}</p>
        </el-timeline-item>
      </el-timeline>
      <el-empty v-else description="暂无操作日志" :image-size="64" />
    </template>
    <el-skeleton v-else :rows="8" animated />

    <template #footer>
      <el-button @click="onClose">关闭</el-button>
      <el-button type="primary" plain @click="$emit('edit', customer)">编辑</el-button>
      <el-button type="primary" @click="$emit('open-page', customer)">打开详情页</el-button>
    </template>
  </el-drawer>
</template>

<script setup>
defineProps({
  visible: { type: Boolean, default: false },
  customer: { type: Object, default: null },
})

const emit = defineEmits(['update:visible', 'close', 'edit', 'open-page'])

function onClose() {
  emit('update:visible', false)
  emit('close')
}

function formatTime(t) {
  if (!t) return '—'
  return String(t).replace('T', ' ')
}

function levelType(level) {
  return { 普通: 'info', 重要: 'warning', 战略: 'danger' }[level] || 'info'
}

function statusType(status) {
  return {
    潜在: 'info',
    跟进中: 'primary',
    成交: 'success',
    流失: 'danger',
  }[status] || 'info'
}
</script>

<style scoped lang="scss">
.log-title {
  margin: 24px 0 12px;
  font-size: 15px;
  font-weight: 600;
}

.log-action {
  font-weight: 500;
  margin-bottom: 4px;
}

.log-detail {
  color: var(--crm-text-secondary);
  font-size: 13px;
}
</style>
