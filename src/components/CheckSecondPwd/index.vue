<template>
	<div>
		<el-dialog
			:show-close="false"
			:close-on-click-modal="false"
			:close-on-press-escape="false"
			title="校验二级密码"
			width="350px"
			v-model="visible"
			style="border-radius: 10px"
		>
			<el-form :model="formData" label-width="80px" ref="formRef" :rules="rules" @submit.native.prevent>
				<el-form-item label="二级密码" required prop="secondPassword">
					<el-input placeholder="" type="password" v-model="formData.secondPassword" clearable></el-input>
				</el-form-item>
			</el-form>
			<div style="text-align: right; margin-top: -12px">
				<el-button link class="text-12 text-blue-500" type="primary" @click="toSet">忘记二级密码？</el-button>
			</div>
			<div style="text-align: right" class="mt-4">
				<el-button @click="handleCancel">取消</el-button>
				<el-button type="primary" @click="toHandeler">确定</el-button>
			</div>
		</el-dialog>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import secondPwdApi from '@/api/info/secondPwdApi'
	import { useRouter } from 'vue-router'
	import { ElMessage } from 'element-plus'
	const router = useRouter()
	const userInfo = ref(tool.data.get('USER_INFO'))
	const visible = ref(true)
	const formData = ref({})
	const formRef = ref()
	const rules = ref({
		secondPassword: [
			{
				required: true,
				message: '请输入二级密码',
				trigger: 'blur'
			}
		]
	})
	function resetForm() {}
	const emits = defineEmits(['ok'])
	async function toHandeler() {
		return new Promise(async (resolve, reject) => {
			await formRef.value.validate()
			const ret = await secondPwdApi.checkSecondPwd({
				userId: userInfo.value.id,
				secondPassword: formData.value.secondPassword
			})
			if (ret.code == 200 && ret.data) {
				visible.value = false
				emits('ok')
				resolve()
			} else {
				ElMessage.error(ret.msg)
				reject(ret)
			}
		})
	}
	function handleCancel() {
		router.go(-1)
	}
	function toSet() {
		router.push({ path: '/usercenter', query: { tab: 'accountBind' } })
	}
	defineExpose({})
</script>

<style lang="scss" scoped></style>
