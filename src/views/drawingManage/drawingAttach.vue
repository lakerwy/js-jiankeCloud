<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
			</el-form-item>
		</el-form>
		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData">
			<el-table-column label="操作" width="200" fixed="right">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>
				</template>
			</el-table-column>
		</JKTable>
		<el-drawer v-model="drawer" :with-header="false" :size="1100" destroy-on-close @closed="formData = {}">
			<JkFormArea
				type="work"
				title="原始资料录入"
				:sn="formData.sn"
				v-model="actionType"
				@save="save"
				:disabled="actionType == 'see'"
			>
				<h4>本次操作类型 ActionType</h4>
				<jk-form>
					<tr>
						<jk-form-item label="登记人单位" required>
							<el-radio-group v-model="formData.unitType" size="small" :disabled="disabledFmt">
								<el-radio label="总部"> </el-radio>
								<el-radio label="分公司"> </el-radio>
								<el-radio label="零星"> </el-radio>
							</el-radio-group>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="登记人姓名" required>
							<el-input
								placeholder="请填写实际操作人姓名"
								v-model="formData.optName"
								:disabled="disabledFmt"
							></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>关联合同信息 Related Contract Information</h4>

				<jk-form>
					<tr>
						<jk-form-item label="合同名称" colWidth="450" required>
							<el-select
								:disabled="disabledFmt"
								value-key="id"
								placeholder=""
								clearable
								style="width: 100%"
								filterable
								remote
								:filter-method="queryLazy"
								v-model="formData.htProjectName"
								@change="setItems"
							>
								<el-option
									v-for="(item, index) in selsetList"
									:key="index"
									:label="item.label"
									:value="item.value"
								></el-option> </el-select
						></jk-form-item>
						<jk-form-item label="项目合同编号">
							<el-input disabled placeholder="" v-model="formData.htContractNo"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="项目负责人">
							<el-input disabled placeholder="" v-model="formData.htOwner"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注">
							<el-input type="textarea" :autosize="{ minRows: 4 }" v-model="formData.memo"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>
					附件信息 Attachment Information
					<span style="color: red">(原始资料只允许上传，不允许删除、修改，请谨慎操作)</span>
				</h4>
				<jk-form>
					<tr v-for="item in attachArrayFmt">
						<jk-form-item :label="item.label">
							<XnBigUplpad :isEdit="false" v-model="formData[item.prop]"></XnBigUplpad>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup>
	import hetongApi from '@/api/crm/hetongApi'
	import drawingAttachApi from '@/api/info/drawingAttachApi'
	import { Swall } from '@/utils/common'
	import { processStatus } from '@/utils/constants'
	import tool from '@/utils/tool'
	const attachArrayFmt = ref([
		{
			label: '勘察大纲',
			prop: 'kcdgAttach'
		},
		{
			label: '钻孔平面图',
			prop: 'zkpmtAttach'
		},
		{
			label: '劳务队伍进场照片',
			prop: 'lwdwjczpAttach'
		},
		{
			label: '现场钻孔视频资料',
			prop: 'xczkspzlAttach'
		},
		{
			label: '钻孔岩芯照片',
			prop: 'zkyxtpAttach'
		},
		{
			label: '土木实验报告',
			prop: 'tmsybgAttach'
		},
		{
			label: '勘察报告',
			prop: 'kcbgAttach'
		},
		{
			label: '项目其他资料',
			prop: 'xmqtzlAttach'
		}
	])
	const form = reactive({
		searchKey: ''
	})
	const drawer = ref(false)
	const tableRef = ref()
	const actionType = ref()
	const formData = ref({})
	const Columuns = ref([
		{
			label: '合同名称',
			prop: 'htProjectName',
			width: 550
		},
		{
			label: '登记人',
			prop: 'optName'
		},
		{
			label: '创建时间',
			prop: 'createTime'
		},
		{
			label: '更新时间',
			prop: 'updateTime'
		}
	])
	// -----------------------检索部分结束--------------------------
	function add() {
		drawer.value = true
		nextTick(() => {
			actionType.value = ''
		})
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.refresh()
	}
	function loadData(parameter) {
		return drawingAttachApi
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

	async function toEdit(row, type) {
		await getDetail(row.id)
		actionType.value = type
		drawer.value = true
	}
	async function getDetail(id) {
		const ret = await drawingAttachApi.detail({
			id
		})
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
			})
		}
	}
	async function save() {
		let formDataFmt = { ...formData.value }
		tool.checkRequired(['unitType', 'optName', 'htProjectName'], formDataFmt)
		const ret =
			actionType.value == 'edit' ? await drawingAttachApi.edit(formDataFmt) : await drawingAttachApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			tableRef.value.refresh()
			drawer.value = false
			actionType.value = 'see'
		}
	}
	const selsetList = ref([])
	async function queryLazy(query) {
		const ret = await hetongApi.page({
			searchKey: query,
			size: 20,
			current: 0
		})
		if (ret.code == 200) {
			nextTick(() => {
				selsetList.value = ret.data.records
					.filter((v) => v.status == processStatus.COMPLETED)
					.map((item) => ({
						label: item.projectName,
						value: item
					}))
			})
		}
	}
	function setItems(item) {
		nextTick(async () => {
			formData.value.htContractNo = item.contractNo
			formData.value.htProjectName = item.projectName
			formData.value.htContractAmount = item.contractAmount
			formData.value.htOwner = item.owner
			formData.value.htProjectType = item.bizProjectType
			formData.value.htId = item.id
		})
	}
	// 新增过后不允许修改
	const disabledFmt = computed(() => {
		return actionType.value == 'edit'
	})
	onMounted(async () => {
		tableRef.value.refresh(true)
		queryLazy()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
