<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="状态">
				<el-select v-model="form.status" placeholder="" clearable>
					<el-option value="无证书"></el-option>
					<el-option value="错误"></el-option>
					<el-option value="正确"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
			<div style="float: right" flex="">
				<div>
					当前状态：
					<el-tag size="large" class="mr-4" :type="nowStatus ? 'warning' : 'success'">{{
						nowStatus ? '同步中' : '空闲中'
					}}</el-tag>
				</div>

				<el-button type="success" :disabled="nowStatus" @click="visible = true">数据同步</el-button>
			</div>
		</el-form>
		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData"> </JKTable>
		<el-dialog title="开始同步" width="600px" v-model="visible" @close="onClose">
			<el-form label-width="80px">
				<el-form-item label="同步模式">
					<el-radio-group v-model="syncMode">
						<el-radio label="0"> 组织架构</el-radio>
						<el-radio label="1">Excel文件 </el-radio>
					</el-radio-group>
				</el-form-item>
			</el-form>
			<div v-if="syncMode == '1'">
				<upload-excel drag :on-success="handleSuccess" />
				<el-table :data="importList" border :headerCellStyle="{ backgroundColor: '#f5f5f5' }" class="mt-4" height="250">
					<el-table-column label="序号" type="index" align="center" width="60"></el-table-column>
					<el-table-column v-for="(value, key) in maps" :label="key" :prop="value"></el-table-column>
				</el-table>
			</div>

			<template #footer>
				<div class="dialog-footer">
					<el-button @click="onClose">取 消</el-button>
					<el-button type="primary" @click="handleOk">确 定</el-button>
				</div>
			</template>
		</el-dialog>
	</div>
</template>

<script setup>
	import jzscmohurdApi from '@/api/info/jzscmohurdApi'
	import { Swall } from '@/utils/common'
	import { processStatus } from '@/utils/constants'
	import tool from '@/utils/tool'
	const nowStatus = ref(false)
	const form = reactive({
		searchKey: ''
	})

	const syncMode = ref('0')
	const importList = ref([])
	const visible = ref(false)
	const tableRef = ref()
	const actionType = ref()
	const formData = ref({})
	const Columuns = ref([
		{
			label: '姓名',
			prop: 'name',
			width: 140
		},
		{
			label: '监管证书名称',
			prop: 'regTypeName',
			width: 250
		},
		{
			label: '注册专业',
			prop: 'regProfName',
			width: 180
		},
		{
			label: '注册编号/执业印章号',
			prop: 'certRegNo',
			width: 200
		},

		{
			label: '注册单位',
			prop: 'qyName'
		},

		// {
		// 	label: '监管注册证书所在单位名称',
		// 	prop: 'ryInQymc'
		// },

		{
			label: '证书状态',
			prop: 'status',
			align: 'center',
			width: 100
		}
	])
	const maps = {
		姓名: 'name',
		身份证号: 'idNumber'
	}
	// -----------------------检索部分结束--------------------------

	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.refresh()
	}
	function loadData(parameter) {
		return jzscmohurdApi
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

	function onClose() {
		syncMode.value = '0'
		importList.value = []
		visible.value = false
	}
	async function handleOk() {
		const ret = await jzscmohurdApi.sync({
			users: importList.value,
			whiteList: ['湖北建科国际工程有限公司', '湖北建科工程技术有限公司'],
			type: syncMode.value
		})
		if (ret.code == 200) {
			Swall('success', '开始同步')
			query()
		} else {
			Swall('error', ret.msg)
		}
		visible.value = false
	}

	function handleSuccess({ header, results }) {
		importList.value = tool.excelToJson(results, maps)
	}
	async function getNowStatus() {
		const ret = await jzscmohurdApi.syncStatus()
		if (ret.code == 200) {
			nowStatus.value = ret.data
		} else {
			Swall('error', ret.msg)
		}
	}
	function query() {
		tableRef.value.refresh()
		getNowStatus()
	}
	onMounted(async () => {
		tableRef.value.refresh(true)
		getNowStatus()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
