<template>
  <div class="empty-state">
    <el-empty :description="description">
      <template #image>
        <el-icon :size="64" color="#94a3b8"><FolderOpened /></el-icon>
      </template>
      <div class="hint">{{ hint }}</div>
      <el-button v-if="showClearFilter" type="primary" plain @click="$emit('clear-filter')">
        清除筛选条件
      </el-button>
      <el-button v-if="showCreate" type="primary" @click="$emit('create')">
        新增客户
      </el-button>
    </el-empty>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  isEmpty: { type: Boolean, default: false },
  isEmptyAfterFilter: { type: Boolean, default: false },
})

defineEmits(['clear-filter', 'create'])

const description = computed(() => {
  if (props.isEmptyAfterFilter) return '未找到符合条件的客户'
  return '暂无客户数据'
})

const hint = computed(() => {
  if (props.isEmptyAfterFilter) return '可调整筛选条件后重试，或清除筛选查看全部客户'
  return '点击下方按钮创建首个客户档案，开始管理客户'
})

const showClearFilter = computed(() => props.isEmptyAfterFilter)
const showCreate = computed(() => props.isEmpty && !props.isEmptyAfterFilter)
</script>

<style scoped lang="scss">
.empty-state {
  padding: 48px 0;
}

.hint {
  color: var(--crm-text-secondary);
  font-size: 13px;
  margin: 8px 0 16px;
}
</style>
