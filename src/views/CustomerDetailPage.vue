<template>
  <div class="detail-page page-card" v-loading="loading">
    <div class="page-header">
      <div class="title-row">
        <el-button :icon="ArrowLeft" @click="goBack">返回列表</el-button>
        <h2 class="page-title">客户详情</h2>
      </div>
      <div class="actions" v-if="customer">
        <el-button type="primary" plain @click="onEdit">编辑</el-button>
        <el-button type="danger" plain @click="onDelete">删除</el-button>
      </div>
    </div>

    <template v-if="customer">
      <el-descriptions title="基本信息" :column="2" border>
        <el-descriptions-item label="客户编号">{{ customer.id }}</el-descriptions-item>
        <el-descriptions-item label="客户名称">{{ customer.name }}</el-descriptions-item>
        <el-descriptions-item label="联系人">{{ customer.contact }}</el-descriptions-item>
        <el-descriptions-item label="联系电话">{{ customer.phone }}</el-descriptions-item>
        <el-descriptions-item label="邮箱">{{ customer.email || '—' }}</el-descriptions-item>
        <el-descriptions-item label="所属行业">{{ customer.industry }}</el-descriptions-item>
        <el-descriptions-item label="客户等级">
          <el-tag size="small">{{ customer.level }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="客户状态">
          <el-tag size="small">{{ customer.status }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="地址" :span="2">{{ customer.address || '—' }}</el-descriptions-item>
        <el-descriptions-item label="备注" :span="2">{{ customer.remark || '—' }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ formatTime(customer.createdAt) }}</el-descriptions-item>
        <el-descriptions-item label="更新时间">{{ formatTime(customer.updatedAt) }}</el-descriptions-item>
      </el-descriptions>

      <h3 class="section-title">操作日志</h3>
      <el-table :data="customer.logs || []" border stripe>
        <el-table-column prop="time" label="时间" width="180">
          <template #default="{ row }">{{ formatTime(row.time) }}</template>
        </el-table-column>
        <el-table-column prop="action" label="操作" width="120" />
        <el-table-column prop="operator" label="操作人" width="120" />
        <el-table-column prop="detail" label="详情" min-width="200" />
      </el-table>
    </template>

    <el-empty v-else-if="!loading" description="客户不存在或已删除">
      <el-button type="primary" @click="goBack">返回列表</el-button>
    </el-empty>

    <CustomerFormDialog
      v-model:visible="formVisible"
      :config="formConfig"
      @submit="onFormSubmit"
    />
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ArrowLeft } from '@element-plus/icons-vue'
import CustomerFormDialog from '@/components/CustomerFormDialog.vue'
import { customerStore as store } from '@/store/CustomerStore'
import { CustomerDialogFactory } from '@/services/dialog/CustomerDialogFactory'
import { apiErrorHandler } from '@/services/error/handlers'
import { navigationService } from '@/services/NavigationService'

const route = useRoute()
const loading = ref(false)
const customer = ref(null)
const formVisible = ref(false)
const formConfig = ref(CustomerDialogFactory.create('edit'))

async function fetchDetail(id) {
  loading.value = true
  try {
    customer.value = await store.getCustomerById(id)
  } catch (error) {
    customer.value = null
    await apiErrorHandler.handle(error)
  } finally {
    loading.value = false
  }
}

onMounted(() => fetchDetail(route.params.id))
watch(() => route.params.id, (id) => id && fetchDetail(id))

function goBack() {
  navigationService.backToList()
}

function onEdit() {
  formConfig.value = CustomerDialogFactory.create('edit', { customer: customer.value })
  formVisible.value = true
}

async function onFormSubmit(form, { resolve, reject }) {
  try {
    await store.editCustomer(form)
    ElMessage.success('保存成功')
    formVisible.value = false
    await fetchDetail(route.params.id)
    resolve()
  } catch (error) {
    await apiErrorHandler.handle(error, { title: '保存失败' })
    reject(error)
  }
}

async function onDelete() {
  const config = CustomerDialogFactory.create('delete', { customer: customer.value })
  try {
    await ElMessageBox.confirm(config.message, config.title, {
      type: 'warning',
      confirmButtonText: config.confirmText,
      cancelButtonText: '取消',
    })
  } catch {
    return
  }
  try {
    await store.removeCustomer(customer.value)
    ElMessage.success('删除成功')
    goBack()
  } catch (error) {
    await apiErrorHandler.handle(error, { title: '删除失败' })
  }
}

function formatTime(t) {
  return t ? String(t).replace('T', ' ') : '—'
}
</script>

<style scoped lang="scss">
.title-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.actions {
  display: flex;
  gap: 8px;
}

.section-title {
  margin: 28px 0 12px;
  font-size: 16px;
  font-weight: 600;
}
</style>
