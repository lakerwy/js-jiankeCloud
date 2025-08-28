<template>
	<div class="app-container style-fmt">
		<el-form inline>
			<el-form-item>
				<el-select style="width: 100%" v-model="form.id" clearable filterable @change="query" >
					<el-option v-for="item in projectList" :key="item.id" :label="item.projectName" :value="item.id"> </el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<el-table
			:data="tableList"
			border
			stripe
			default-expand-all
			:headerCellStyle="{ backgroundColor: 'rgb(250,250,250)' }"
		>
			<el-table-column type="expand" label="展开" width="60" fixed="left">
				<template #default="props">
					<div style="margin: -10px 0 -10px 0">
						<el-table
							:headerCellStyle="{ backgroundColor: 'rgb(250,250,250)' }"
							:data="props.row.children"
							size="small"
							row-key="id"
							border
							auto
						>
							<el-table-column label="序号" type="index" align="center" width="60"> </el-table-column>
							<el-table-column label="设备" prop="desc" />
							<el-table-column label="是否在线" prop="isOnline">
								<template #default="props">
									{{ props.row.isOnline ? '在线' : '离线' }}
								</template>
							</el-table-column>
							<el-table-column label="操作" width="130">
								<template #default="props">
									<el-form size="small">
										<el-button type="primary" @click="toEdit(props.row, 'edit')">编辑</el-button>
										<el-button type="danger" @click="del(props.row.key)">删除</el-button>
									</el-form>
								</template>
							</el-table-column>
						</el-table>
					</div>
				</template>
			</el-table-column>
			<el-table-column :label="projectName" prop="desc"> </el-table-column>
		</el-table>

		<el-drawer v-model="drawer" size="20%" :with-header="false" @closed="resetInfo">
			<el-form label-width="85px" class="mt-4" :rules="rules" :model="formData" ref="ruleFormRef">
				<el-form-item label="设备ID">
					<el-input v-model="formData.deviceCode" disabled></el-input>
				</el-form-item>
				<el-form-item label="设备描述">
					<el-input type="textarea" :autosize="{ minRows: 3 }" v-model="formData.deviceName"></el-input>
				</el-form-item>
				<el-form-item label="设备类型" prop="deviceType">
					<el-input v-model="formData.deviceType"></el-input>
				</el-form-item>
				<el-form-item label="设备主题">
					<el-select style="width: 100%" v-model="formData.deviceTopicId" clearable filterable>
						<el-option v-for="item in topicList" :key="item.id" :label="item.topicPrex" :value="item.id"> </el-option>
					</el-select>
				</el-form-item>
				<el-form-item label="分组">
					<el-select style="width: 100%" v-model="formData.groupId" clearable filterable>
						<el-option v-for="item in groupList" :key="item.id" :label="item.name" :value="item.id"> </el-option>
					</el-select>
				</el-form-item>
				<el-form-item style="float: right">
					<el-button type="primary" @click="save(ruleFormRef)">保存</el-button>
					<el-button @click="drawer = false">取消</el-button>
				</el-form-item>
			</el-form>
		</el-drawer>
	</div>
</template>

<script setup>
	import deviceApi from '@/api/components/Device/deviceApi'
	import groupApi from '@/api/components/Device/groupApi'
	import topicApi from '@/api/components/Device/topicApi'
	import projectApi from '@/api/components/Device/projectApi'
	import { useProject } from './hooks/useProject'
	import { Swall } from '@/utils/common'
	import { useDelete } from '@/utils/hooks/useDelete'
	const drawer = ref(false)
	const form = reactive({
		searchKey: ''
	})
	const ruleFormRef = ref(null)
	const rules = ref({
		deviceType: [{ required: true, message: '请填写', trigger: 'blur' }]
	})
	const { del } = useDelete(deviceApi.delete, query)
	const { projectList } = useProject()
	const groupList = ref([])
	const topicList = ref([])
	const actionType = ref('add')

	const formData = ref({})
	const tableList = ref([])
	const projectName = ref('')
	// -----------------------检索部分结束--------------------------

	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		query()
	}
	async function loadData() {
		const ret = await projectApi.getIotTrees({
			...form
		})
		if (ret.code == 200) {
			tableList.value = ret.data.children
			projectName.value = ret.data.desc
		}
	}
	function add() {
		actionType.value = 'add'
		drawer.value = true
	}
	async function toEdit(row, type) {
		await getDetail(row.key)
		actionType.value = type
		drawer.value = true
	}
	async function save(formEl) {
		if (!formEl) return
		await formEl.validate(async (valid, fields) => {
			if (valid) {
				const ret =
					actionType.value === 'edit' ? await deviceApi.edit(formData.value) : await deviceApi.add(formData.value)
				if (ret.code == 200) {
					drawer.value = false
					query()
					Swall('success', '操作成功')
				}
			}
		})
	}
	function resetInfo() {
		formData.value = {}
	}
	async function getDetail(id) {
		const ret = await deviceApi.detail({
			id
		})
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
			})
		}
	}
	async function getExtraList() {
		return Promise.all([groupApi.page(), topicApi.page()]).then(([groupRet, topicRet]) => {
			if (groupRet.code == 200 && topicRet.code == 200) {
				groupList.value = groupRet.data.records
				topicList.value = topicRet.data.records
			}
		})
	}
	function query() {
		loadData()
	}

	onMounted(async () => {
		query()
		await getExtraList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
