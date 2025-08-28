<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default">
			<el-form-item label="" prop="">
				<el-input placeholder="请输入关键词" v-model="form.searchKey"></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增简历</el-button>
			</el-form-item>
		</el-form>
		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData" isKey>
			<el-table-column label="审批状态" width="90" fixed="right">
				<template #default="scope">
					<div v-if="scope.row.interviewList && scope.row.interviewList.length > 0">
						<el-tag :type="statusOptions[scope.row.interviewList[0].status].type">{{
							statusOptions[scope.row.interviewList[0].status].label
						}}</el-tag>
					</div>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="300" fixed="right">
				<template #default="scope">
					<el-form size="small">
						<template
							v-if="
								(scope.row.interviewList.length > 0 && ['2', '3', '4'].includes(scope.row.interviewList[0].status)) ||
								scope.row.interviewList.length == 0
							"
						>
							<el-button type="primary" @click="toTask(scope.row)"> 入职流程 </el-button>
						</template>
						<el-button type="primary" @click="toEdit(scope.row)"> 查看 </el-button>
						<el-button type="success" @click="toCopy(scope.row.id)"> 复制链接 </el-button>
						<template v-if="scope.row.interviewList.length == 0">
							<el-button type="danger" @click="del(scope.row.id)"> 删除 </el-button>
						</template>
						<template v-else>
							<el-button type="info" @click="toEdit(scope.row, 'detail')"> 流程图 </el-button>
						</template>
					</el-form>
				</template>
			</el-table-column>
		</JKTable>
		<el-drawer
			v-model="drawer"
			title="批量新增简历(简历格式：姓名_手机号_应聘岗位)"
			size="25%"
			@closed="resetInfo"
			destroy-on-close
		>
			<el-form label-position="top" style="margin-top: -20px">
				<el-form-item prop="sex">
					<XnNewUpload :isEdit="false" v-model="formData.resumeAttach" @success="resumeAttachSuccess"></XnNewUpload>
				</el-form-item>
				<el-form-item style="float: right">
					<el-button type="primary" :loading="saveLoding" @click="save">保存</el-button>
				</el-form-item>
			</el-form>
		</el-drawer>
		<el-drawer v-model="infoDrawer" title="编辑信息" size="25%" @closed="resetInfo" destroy-on-close>
			<el-form label-position="top" style="margin-top: -20px">
				<el-form-item label="姓名">
					<el-input placeholder="" v-model="formData.name"></el-input>
				</el-form-item>
				<el-form-item label="电话">
					<el-input placeholder="" v-model="formData.phone"></el-input>
				</el-form-item>
				<el-form-item label="岗位">
					<el-input placeholder="" v-model="formData.applyPost"></el-input>
				</el-form-item>
				<el-form-item label="应聘信息来源">
					<el-input placeholder="" v-model="formData.infoResource"></el-input>
				</el-form-item>
				<el-form-item label="简历">
					<XnNewUpload style="margin-left: -10px" v-model="formData.resumeAttach"></XnNewUpload>
				</el-form-item>
				<el-form-item style="float: right">
					<el-button type="primary" :loading="saveLoding" @click="saveInfo">保存</el-button>
				</el-form-item>
			</el-form>
		</el-drawer>
	</div>
	<startProcess ref="startProcessRef" @startSuccess="query()" />
	<ProcessDetail ref="processDetailRef" />
</template>

<script setup lang="jsx">
	import { Swall } from '@/utils/common'
	import { useDelete } from '@/utils/hooks/useDelete'
	import socialResumeApi from '@/api/hr/social/socialResumeApi'
	import useClipboard from 'vue-clipboard3'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { ElMessageBox, ElMessage } from 'element-plus'

	const processDetailRef = ref()
	const saveLoding = ref(false)
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '姓名',
			prop: 'name',
			width: 150
		},
		{
			label: '电话',
			prop: 'phone',
			width: 200
		},
		{
			label: '岗位',
			prop: 'applyPost'
		},
		{
			label: '应聘信息来源',
			prop: 'infoResource'
		},

		{
			label: '简历',
			prop: 'resumeAttach',
			notExport: true,
			render: (h, scope) => {
				return <XnNewUpload disabled isEdit={false} v-model={scope.row.resumeAttach}></XnNewUpload>
			}
		}
	])

	// -----------------------检索部分开始--------------------------
	const form = reactive({})

	// -----------------------检索部分结束--------------------------
	// -----------------------流程部分开始--------------------------

	import startProcess from '@/views/flw/task/newTask/startProcess.vue'
	import processMyApi from '@/api/flw/processMyApi'

	import { processStatus, statusOptions } from '@/utils/constants'
	const formData = ref({})
	const startProcessRef = ref()
	async function toTask(row) {
		const ret = await processMyApi.processMyModelDetail({
			id: import.meta.env.DEV ? '1806495377358163969' : '1808795593437949953'
		})
		if (ret) {
			startProcessRef.value.onOpen(ret, 'NEW', row)
		} else {
			Swall('error', '获取模型详情失败')
		}
	}

	// -----------------------流程部分结束--------------------------
	const fileList = ref([])
	async function resumeAttachSuccess(val) {
		if (val && val.length > 0) {
			fileList.value = val.map((item) => ({
				fileId: item.response ? item.response?.data[0].fileId : item.fileId,
				name: item.name
			}))
		}
	}
	async function save() {
		if (fileList.value.length == 0) {
			Swall('error', '请上传简历附件')
			return
		}
		const ret = await socialResumeApi.save({
			fileList: fileList.value
		})
		if (ret.code == 200) {
			Swall('success', '保存成功')
			drawer.value = false
			query()
		}
	}

	function loadData(parameter) {
		return socialResumeApi
			.page(
				Object.assign(parameter, {
					...form
				})
			)
			.then((ret) => {
				let res = ret.data
				res.records.forEach((item) => {})
				return res
			})
	}

	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		query()
	}
	const drawer = ref(false)
	const infoDrawer = ref(false)
	async function getDetail(id) {
		const ret = await socialResumeApi.detail({ id })
		if (ret.code == 200) {
			formData.value = ret.data
		}
	}
	function toEdit(row, type) {
		if (type == 'detail') {
			if (row.interviewList[0].processInstanceId) {
				processDetailRef.value.onOpen({ id: row.interviewList[0].processInstanceId })
			} else {
				Swall('warning', '流程id不存在')
			}
		} else {
			getDetail(row.id)
			infoDrawer.value = true
		}
	}
	async function saveInfo() {
		const ret = await socialResumeApi.edit(formData.value)
		if (ret.code == 200) {
			Swall('success', '保存成功')
			infoDrawer.value = false
			query()
		}
	}

	function add() {
		drawer.value = true
	}
	const { toClipboard } = useClipboard()
	async function toCopy(id) {
		let text = `${import.meta.env.DEV ? 'http://10.0.22.72:9011' : 'https://yun.hbjkjt.com'}/jianli/#/social?id=${id}`
		await toClipboard(text)
		ElMessage.success('复制成功')
	}
	const { del } = useDelete(socialResumeApi.delete, query)
	function resetInfo() {
		nextTick(() => {
			formData.value = {}
			fileList.value = []
		})
	}
	function query() {
		tableRef.value.refresh(true)
	}
	onMounted(async () => {
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped></style>
