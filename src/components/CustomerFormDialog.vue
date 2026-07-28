<template>
  <el-dialog
    :model-value="visible"
    :title="config.title"
    :width="config.width || '560px'"
    destroy-on-close
    :close-on-click-modal="false"
    @close="onClose"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="96px"
      status-icon
    >
      <el-form-item label="客户名称" prop="name">
        <el-input v-model="form.name" maxlength="50" show-word-limit placeholder="请输入客户名称" />
      </el-form-item>
      <el-form-item label="联系人" prop="contact">
        <el-input v-model="form.contact" maxlength="20" placeholder="请输入联系人" />
      </el-form-item>
      <el-form-item label="联系电话" prop="phone">
        <el-input v-model="form.phone" placeholder="请输入11位手机号" />
      </el-form-item>
      <el-form-item label="邮箱" prop="email">
        <el-input v-model="form.email" placeholder="选填，如 name@example.com" />
      </el-form-item>
      <el-form-item label="所属行业" prop="industry">
        <el-select v-model="form.industry" placeholder="请选择行业" style="width: 100%">
          <el-option
            v-for="opt in industryOptions"
            :key="opt.value"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="客户等级" prop="level">
        <el-select v-model="form.level" placeholder="请选择等级" style="width: 100%">
          <el-option
            v-for="opt in levelOptions"
            :key="opt.value"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="客户状态" prop="status">
        <el-select v-model="form.status" placeholder="请选择状态" style="width: 100%">
          <el-option
            v-for="opt in statusOptions"
            :key="opt.value"
            :label="opt.label"
            :value="opt.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="地址" prop="address">
        <el-input v-model="form.address" placeholder="选填" />
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input
          v-model="form.remark"
          type="textarea"
          :rows="3"
          maxlength="500"
          show-word-limit
          placeholder="选填"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="onClose">取消</el-button>
      <el-button type="primary" :loading="submitting" @click="onSubmit">
        {{ config.confirmText || '提交' }}
      </el-button>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, reactive, watch } from 'vue'
import { industryOptions, levelOptions, statusOptions } from '@/config/menu'
import { buildElementRules } from '@/validators/CustomerValidator'
import { emptyForm } from '@/services/dialog/CustomerDialogFactory'
import { validationErrorHandler } from '@/services/error/handlers'

const props = defineProps({
  visible: { type: Boolean, default: false },
  config: { type: Object, default: () => ({}) },
})

const emit = defineEmits(['update:visible', 'submit', 'close'])

const formRef = ref()
const submitting = ref(false)
const form = reactive(emptyForm())
const rules = buildElementRules()

watch(
  () => props.visible,
  (v) => {
    if (v) {
      Object.assign(form, emptyForm(), props.config.form || {})
      submitting.value = false
    }
  },
)

function onClose() {
  emit('update:visible', false)
  emit('close')
}

async function onSubmit() {
  try {
    await formRef.value.validate()
  } catch {
    validationErrorHandler.handle({ message: '请检查表单填写是否正确' })
    return
  }
  submitting.value = true
  try {
    await new Promise((resolve, reject) => {
      emit('submit', { ...form }, { resolve, reject })
    })
    onClose()
  } catch {
    /* 错误由父组件统一处理 */
  } finally {
    submitting.value = false
  }
}
</script>
