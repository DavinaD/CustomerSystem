<template>
  <div class="customer-list-page">
    <div class="stats-row">
      <div class="stat-card">
        <div class="stat-label">客户总数</div>
        <div class="stat-value">{{ store.state.stats.total }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">跟进中</div>
        <div class="stat-value accent">{{ store.state.stats.following }}</div>
      </div>
      <div class="stat-card">
        <div class="stat-label">已成交</div>
        <div class="stat-value success">{{ store.state.stats.deal }}</div>
      </div>
    </div>

    <div class="page-card">
      <div class="page-header">
        <h2 class="page-title">客户数据列表</h2>
        <div class="actions">
          <el-button @click="onSimulateError">模拟接口报错</el-button>
          <el-button type="primary" :icon="Plus" @click="openCreate">新增客户</el-button>
        </div>
      </div>

      <SearchFilterBar
        v-model="criteria"
        @search="onSearch"
        @reset="onReset"
      />

      <EmptyState
        v-if="showEmpty"
        :is-empty="store.isEmpty.value"
        :is-empty-after-filter="store.isEmptyAfterFilter.value"
        @clear-filter="onReset"
        @create="openCreate"
      />

      <template v-else>
        <el-table
          v-loading="store.state.loading"
          :data="store.pagedList.value"
          stripe
          border
          style="width: 100%"
          @sort-change="onSortChange"
        >
          <el-table-column prop="id" label="编号" width="110" sortable="custom" />
          <el-table-column prop="name" label="客户名称" min-width="160" sortable="custom" show-overflow-tooltip />
          <el-table-column prop="contact" label="联系人" width="100" />
          <el-table-column prop="phone" label="电话" width="130" />
          <el-table-column prop="industry" label="行业" width="100" sortable="custom" />
          <el-table-column prop="level" label="等级" width="90" sortable="custom">
            <template #default="{ row }">
              <el-tag :type="levelType(row.level)" size="small">{{ row.level }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="status" label="状态" width="100" sortable="custom">
            <template #default="{ row }">
              <el-tag :type="statusType(row.status)" size="small">{{ row.status }}</el-tag>
            </template>
          </el-table-column>
          <el-table-column prop="createdAt" label="创建时间" width="170" sortable="custom">
            <template #default="{ row }">{{ formatTime(row.createdAt) }}</template>
          </el-table-column>
          <el-table-column label="操作" width="220" fixed="right">
            <template #default="{ row }">
              <el-button link type="primary" @click="openDetail(row)">详情</el-button>
              <el-button link type="primary" @click="openEdit(row)">编辑</el-button>
              <el-button link type="danger" @click="openDelete(row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>

        <div class="pagination-wrap">
          <el-pagination
            v-model:current-page="page"
            v-model:page-size="pageSize"
            :total="store.total.value"
            :page-sizes="[5, 10, 20, 50]"
            layout="total, sizes, prev, pager, next, jumper"
            background
            @current-change="store.setPage"
            @size-change="store.setPageSize"
          />
        </div>
      </template>
    </div>

    <CustomerFormDialog
      v-model:visible="formVisible"
      :config="formConfig"
      @submit="onFormSubmit"
    />

    <CustomerDetailDrawer
      v-model:visible="drawerVisible"
      :customer="detailCustomer"
      @edit="onDrawerEdit"
      @open-page="onOpenDetailPage"
    />
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, onUnmounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'
import SearchFilterBar from '@/components/SearchFilterBar.vue'
import EmptyState from '@/components/EmptyState.vue'
import CustomerFormDialog from '@/components/CustomerFormDialog.vue'
import CustomerDetailDrawer from '@/components/CustomerDetailDrawer.vue'
import { customerStore as store } from '@/store/CustomerStore'
import { CustomerDialogFactory } from '@/services/dialog/CustomerDialogFactory'
import { apiErrorHandler } from '@/services/error/handlers'
import { customerSubject } from '@/store/observers/CustomerObserver'
import { navigationService } from '@/services/NavigationService'

const criteria = reactive({ ...store.state.criteria })
const formVisible = ref(false)
const formConfig = ref(CustomerDialogFactory.create('new'))
const drawerVisible = ref(false)
const detailCustomer = ref(null)

const page = computed({
  get: () => store.state.page,
  set: (v) => store.setPage(v),
})
const pageSize = computed({
  get: () => store.state.pageSize,
  set: (v) => store.setPageSize(v),
})

const showEmpty = computed(
  () => store.isEmpty.value || store.isEmptyAfterFilter.value,
)

const statsObserver = {
  update(event) {
    if (['added', 'updated', 'deleted', 'loaded'].includes(event)) {
      store.refreshStats()
    }
  },
}

let unsubscribe = null

onMounted(async () => {
  unsubscribe = customerSubject.subscribe(statsObserver)
  await store.loadCustomers()
})

onUnmounted(() => {
  unsubscribe?.()
})

function onSearch(payload) {
  Object.assign(criteria, payload)
  store.setCriteria(payload)
}

function onReset() {
  store.resetCriteria()
  Object.assign(criteria, { ...store.state.criteria })
}

function onSortChange({ prop, order }) {
  store.setSort({ prop, order })
}

function openCreate() {
  formConfig.value = CustomerDialogFactory.create('new')
  formVisible.value = true
}

function openEdit(row) {
  formConfig.value = CustomerDialogFactory.create('edit', { customer: row })
  formVisible.value = true
}

async function openDetail(row) {
  try {
    detailCustomer.value = await store.getCustomerById(row.id)
    drawerVisible.value = true
  } catch (error) {
    await apiErrorHandler.handle(error)
  }
}

async function openDelete(row) {
  const config = CustomerDialogFactory.create('delete', { customer: row })
  try {
    await ElMessageBox.confirm(config.message, config.title, {
      type: 'warning',
      confirmButtonText: config.confirmText,
      cancelButtonText: '取消',
      confirmButtonClass: 'el-button--danger',
    })
  } catch {
    return
  }
  try {
    await store.removeCustomer(row)
    ElMessage.success('删除成功')
  } catch (error) {
    await apiErrorHandler.handle(error, { title: '删除失败' })
  }
}

async function onFormSubmit(form, { resolve, reject }) {
  try {
    if (formConfig.value.type === 'edit') {
      await store.editCustomer(form)
      ElMessage.success('保存成功')
    } else {
      await store.addCustomer(form)
      ElMessage.success('新增成功')
    }
    formVisible.value = false
    resolve()
  } catch (error) {
    await apiErrorHandler.handle(error, {
      title: formConfig.value.type === 'edit' ? '保存失败' : '新增失败',
    })
    reject(error)
  }
}

function onDrawerEdit(customer) {
  drawerVisible.value = false
  openEdit(customer)
}

function onOpenDetailPage(customer) {
  drawerVisible.value = false
  navigationService.openCustomerDetail(customer.id)
}

function onSimulateError() {
  store.enableSimulateErrorOnce()
  ElMessage.info('已开启：下一次新增/编辑/删除将模拟后端异常')
}

function formatTime(t) {
  return t ? String(t).replace('T', ' ') : '—'
}

function levelType(level) {
  return { 普通: 'info', 重要: 'warning', 战略: 'danger' }[level] || 'info'
}

function statusType(status) {
  return {
    潜在: 'info',
    跟进中: '',
    成交: 'success',
    流失: 'danger',
  }[status] || 'info'
}
</script>

<style scoped lang="scss">
.stats-row {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 16px;
}

.stat-card {
  background: var(--crm-white);
  border-radius: 8px;
  padding: 16px 20px;
  box-shadow: 0 1px 3px rgba(15, 39, 68, 0.06);
  border-left: 3px solid var(--crm-primary);
}

.stat-label {
  color: var(--crm-text-secondary);
  font-size: 13px;
  margin-bottom: 8px;
}

.stat-value {
  font-size: 26px;
  font-weight: 600;
  color: var(--crm-text);

  &.accent {
    color: var(--crm-primary);
  }

  &.success {
    color: #059669;
  }
}

.actions {
  display: flex;
  gap: 8px;
}

.pagination-wrap {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
}
</style>
