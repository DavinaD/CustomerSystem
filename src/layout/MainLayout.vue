<template>
  <div class="main-layout">
    <aside class="sidebar">
      <div class="brand">
        <el-icon :size="22"><OfficeBuilding /></el-icon>
        <span class="brand-text">客户管理系统</span>
      </div>
      <el-menu
        :default-active="activeMenu"
        background-color="#0f2744"
        text-color="#cbd5e1"
        active-text-color="#ffffff"
        class="side-menu"
        @select="onSelect"
      >
        <el-menu-item v-for="item in menuItems" :key="item.key" :index="item.key">
          <el-icon>
            <component :is="item.icon" />
          </el-icon>
          <span>{{ item.label }}</span>
        </el-menu-item>
      </el-menu>
    </aside>
    <section class="content">
      <header class="topbar">
        <div class="topbar-left">
          <span class="breadcrumb">{{ currentTitle }}</span>
        </div>
        <div class="topbar-right">
          <el-tag type="info" effect="plain" size="small">桌面端原型</el-tag>
          <span class="user">管理员</span>
        </div>
      </header>
      <main class="main-body">
        <router-view />
      </main>
    </section>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { menuItems } from '@/config/menu'
import { navigationService } from '@/services/NavigationService'

const route = useRoute()

const activeMenu = computed(() => route.meta.menuKey || 'customers')
const currentTitle = computed(() => route.meta.title || '客户管理')

function onSelect(key) {
  const item = menuItems.find((m) => m.key === key)
  navigationService.navigateByMenu(item)
}
</script>

<style scoped lang="scss">
.main-layout {
  display: flex;
  height: 100%;
  min-height: 100vh;
}

.sidebar {
  width: 220px;
  flex-shrink: 0;
  background: var(--crm-sidebar);
  display: flex;
  flex-direction: column;
}

.brand {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 56px;
  padding: 0 20px;
  color: #fff;
  border-bottom: 1px solid rgba(255, 255, 255, 0.08);
}

.brand-text {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.5px;
}

.side-menu {
  border-right: none;
  flex: 1;
}

.side-menu :deep(.el-menu-item.is-active) {
  background: var(--crm-primary) !important;
}

.side-menu :deep(.el-menu-item:hover) {
  background: var(--crm-sidebar-hover) !important;
}

.content {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  background: var(--crm-bg);
}

.topbar {
  height: 56px;
  background: var(--crm-white);
  border-bottom: 1px solid var(--crm-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
}

.breadcrumb {
  font-size: 15px;
  font-weight: 600;
  color: var(--crm-text);
}

.topbar-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user {
  color: var(--crm-text-secondary);
  font-size: 13px;
}

.main-body {
  flex: 1;
  padding: 20px 24px;
  overflow: auto;
}
</style>
