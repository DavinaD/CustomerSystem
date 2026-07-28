<template>
  <div class="filter-bar">
    <el-input
      v-model="local.keyword"
      clearable
      placeholder="搜索客户名称 / 电话 / 联系人"
      class="search-input"
      :prefix-icon="Search"
      @keyup.enter="emitChange"
      @clear="emitChange"
    />
    <el-select
      v-model="local.industry"
      clearable
      placeholder="行业"
      class="filter-item"
      @change="emitChange"
    >
      <el-option
        v-for="opt in industryOptions"
        :key="opt.value"
        :label="opt.label"
        :value="opt.value"
      />
    </el-select>
    <el-select
      v-model="local.level"
      clearable
      placeholder="等级"
      class="filter-item"
      @change="emitChange"
    >
      <el-option
        v-for="opt in levelOptions"
        :key="opt.value"
        :label="opt.label"
        :value="opt.value"
      />
    </el-select>
    <el-select
      v-model="local.status"
      clearable
      placeholder="状态"
      class="filter-item"
      @change="emitChange"
    >
      <el-option
        v-for="opt in statusOptions"
        :key="opt.value"
        :label="opt.label"
        :value="opt.value"
      />
    </el-select>
    <el-date-picker
      v-model="local.dateRange"
      type="daterange"
      value-format="YYYY-MM-DD"
      start-placeholder="创建开始"
      end-placeholder="创建结束"
      class="date-range"
      @change="emitChange"
    />
    <el-button type="primary" @click="emitChange">查询</el-button>
    <el-button @click="onReset">重置</el-button>
  </div>
</template>

<script setup>
import { reactive, watch } from 'vue'
import { Search } from '@element-plus/icons-vue'
import { industryOptions, levelOptions, statusOptions } from '@/config/menu'

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({}),
  },
})

const emit = defineEmits(['update:modelValue', 'search', 'reset'])

const local = reactive({
  keyword: '',
  industry: '',
  level: '',
  status: '',
  dateRange: null,
})

watch(
  () => props.modelValue,
  (val) => {
    Object.assign(local, {
      keyword: val.keyword || '',
      industry: val.industry || '',
      level: val.level || '',
      status: val.status || '',
      dateRange: val.dateRange || null,
    })
  },
  { immediate: true, deep: true },
)

function emitChange() {
  const payload = {
    keyword: local.keyword,
    industry: local.industry,
    level: local.level,
    status: local.status,
    dateRange: local.dateRange,
  }
  emit('update:modelValue', payload)
  emit('search', payload)
}

function onReset() {
  local.keyword = ''
  local.industry = ''
  local.level = ''
  local.status = ''
  local.dateRange = null
  emit('reset')
  emitChange()
}
</script>

<style scoped lang="scss">
.filter-bar {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  align-items: center;
  margin-bottom: 16px;
}

.search-input {
  width: 260px;
}

.filter-item {
  width: 140px;
}

.date-range {
  width: 260px;
}
</style>
