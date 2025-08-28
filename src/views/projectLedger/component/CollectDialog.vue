<template>
	<a-drawer
		v-model:visible="drawer"
		:with-header="false"
		width="1100"
		@close="resetInfo"
		:destroyOnClose="true"
		:closable="false"
	>
		<JkFormArea title="项目收款提醒通知" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
			<h4>基本信息 Basic Information</h4>
			<jk-form>
				<tr>
					<jk-form-item label="项目名称">
						<el-input placeholder="" v-model="argInfo.projectName" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="项目类型">
						<el-input placeholder="" v-model="projectInfo.type" disabled></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="责任单位">
						<el-input placeholder="" v-model="argInfo.companyOrDepartment" disabled></el-input>
					</jk-form-item>
					<jk-form-item label="责任人">
						<el-input placeholder="" v-model="argInfo.owner" disabled></el-input>
					</jk-form-item>
				</tr>
			</jk-form>
			<h4>项目收款提醒</h4>
			<jk-form>
				<tr>
					<jk-form-item label="是否同步发送钉钉通知" required>
						<el-select v-model="formData.isDing" clearable>
							<el-option value="是"></el-option>
							<el-option value="否"></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="主题" required>
						<el-input placeholder="" v-model="formData.subjectTitle"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="站内信分类">
						<el-select v-model="formData.msgType" clearable>
							<el-option value="系统"></el-option>
							<el-option value="业务"></el-option>
						</el-select>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="正文">
						<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.content"></el-input>
					</jk-form-item>
				</tr>
				<tr>
					<jk-form-item label="接收人" required>
						<JkUserSelect v-model="formData.userJson"></JkUserSelect>
					</jk-form-item>
				</tr>
			</jk-form>
		</JkFormArea>
	</a-drawer>
</template>

<script setup name="CollectDialog">
	import collectApi from '@/api/projectLedger/collectApi'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import hetongApi from '@/api/crm/hetongApi'
	import projectApi from '@/api/info/projectApi'

	const props = defineProps({
		modelType: {
			type: String,
			default: '业主结算'
		}
	})
	const detailId = inject('detailId')
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	const rules = []
	const emit = defineEmits(['success'])
	const save = async () => {
		let formDataFmt = {
			...formData.value,
			porProjectId: detailId.value,
			modelType: props.modelType
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		if (formDataFmt.userJson?.length > 0) {
			formDataFmt.userIdList = formData.value.userJson.map((v) => v.id)
			formDataFmt.userJson = JSON.stringify(formData.value.userJson)
		}
		const ret = await collectApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			drawer.value = false
			actionType.value = 'see'
			emit('success')
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	function open(row, type) {
		formData.value = {
			hetongId: row.hetongId,
			objId: row.id
		}
		actionType.value = type
		drawer.value = true
		getHetong(row.hetongId)
	}
	const argInfo = ref({})
	const projectInfo = ref({})
	async function getHetong(id) {
		const ret = await hetongApi.detail({ id })
		if (ret.code == 200) {
			argInfo.value = { ...ret.data }
			if (argInfo.value.bizProjectId) {
				const res = await projectApi.detail({ id: argInfo.value.bizProjectId })
				if (res.code == 200) {
					projectInfo.value = { ...res.data }
				}
			}
		}
	}
	defineExpose({
		open
	})
</script>

<style scoped lang="scss"></style>
