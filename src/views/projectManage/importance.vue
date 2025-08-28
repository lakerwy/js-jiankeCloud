<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			@row-dblclick="(row) => toEdit(row.id, 'see')"
		>
			<el-table-column
				v-for="item in column"
				:label="item.label"
				:prop="item.prop"
				:showOverflowTooltip="item.showOverflowTooltip"
			>
			</el-table-column>
			<el-table-column label="操作" width="180">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row.id, 'see')" class="op_button_css"
						>查看</el-button
					>
					<el-button size="small" type="primary" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
		<el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="formData = {}" :destroy-on-close="true">
			<div style="padding: 10px 0 0 30px">
				<div style="margin-bottom: 10px">
					<el-button type="primary" class="el-icon-circle-check" @click="save" v-if="actionType !== 'see'">
						保存</el-button
					>
					<el-button type="warning" @click="actionType = 'see'" v-if="actionType !== 'see' && actionType !== ''">
						取消</el-button
					>
					<el-button
						type="primary"
						class="el-icon-circle-check"
						@click="actionType = 'edit'"
						v-show="actionType == 'see'"
					>
						编辑</el-button
					>
					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
				</div>
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>重点项目信息</h2>
						<div>
							<p style="margin-top: 25px">流水号 {{ formData.sn || '--' }}</p>
						</div>
					</div>
					<div class="pra-line"></div>
					<el-form :disabled="actionType == 'see'" size="large">
						<h4>基本信息 Basic Information</h4>
						<jk-form>
							<tr>
								<jk-form-item label="项目名称" colspan="7">
									<el-input placeholder="" v-model="formData.name"></el-input
								></jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="项目规模" colspan="7">
									<el-input placeholder="" v-model="formData.scale"></el-input
								></jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="投标限价" colspan="7">
									<el-input placeholder="" v-model="formData.bidLimit"></el-input
								></jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="资格要求" colspan="7">
									<el-input placeholder="" v-model="formData.requirement"></el-input
								></jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="联合体名称单位" colspan="7">
									<el-input placeholder="" v-model="formData.unitName"></el-input
								></jk-form-item>
							</tr>

							<tr>
								<td class="table-cell" colspan="">
									<div class="static-content-item">分值权重</div>
								</td>

								<jk-form-item label="技术">
									<el-input placeholder="" v-model="formData.scoreSkill"></el-input
								></jk-form-item>
								<jk-form-item label="商务">
									<el-input placeholder="" v-model="formData.scoreBusiness"></el-input
								></jk-form-item>
								<jk-form-item label="报价">
									<el-input placeholder="" v-model="formData.scorePrice"></el-input
								></jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="评标方法" colspan="7">
									<el-input placeholder="" v-model="formData.evaluationMethod"></el-input
								></jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="扣分情况" colspan="7">
									<el-input placeholder="" v-model="formData.deduction"></el-input
								></jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="报价得分计算方法" colspan="7">
									<el-input placeholder="" v-model="formData.scoreMethod"></el-input
								></jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="项目类型" colspan="7">
									<el-input placeholder="" v-model="formData.type"></el-input
								></jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="开标时间" colspan="7">
									<el-date-picker
										type="date"
										v-model="formData.bidTime"
										placeholder="选择日期"
										size="large"
										class="time-picker"
										style="width: 100%"
										value-format="YYYY-MM-DD"
									></el-date-picker>
								</jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="对接人" colspan="7">
									<el-input placeholder="" v-model="formData.contact"></el-input
								></jk-form-item>
							</tr>

							<tr>
								<jk-form-item label="备注" colspan="7">
									<el-input
										placeholder=""
										size="default"
										clearable
										type="textarea"
										v-model="formData.memo"
										:rows="5"
									></el-input
								></jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="招标文件上传" colspan="7">
									<XnNewUpload v-model="formData.attach"></XnNewUpload
								></jk-form-item>
							</tr>
						</jk-form>
					</el-form>
				</div>
			</div>
		</el-drawer>
	</div>
</template>

<script setup>
	import importanceApi from '@/api/crm/importanceApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessageBox } from 'element-plus'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	const userInfo = ref(tool.data.get('USER_INFO'))

	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = ref({
		keyWord: ''
	})
	const actionType = ref()
	const tableList = ref()
	const column = ref([
		{
			label: '流水号',
			prop: 'sn'
		},
		{
			label: '项目名称',
			prop: 'name',
			showOverflowTooltip: true
		},
		{
			label: '开标时间',
			prop: 'bidTime',
			showOverflowTooltip: true
		},
		{
			label: '投标限价',
			prop: 'bidLimit'
		},
		{
			label: '项目类型',
			prop: 'type'
		},
		{
			label: '对接人',
			prop: 'contact'
		},
		{
			label: '备注',
			prop: 'memo'
		}
	])
	async function getTableList() {
		const ret = await importanceApi.page({
			searchKey: form.value.keyWord || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.bidDate = v.bidDate && moment(v.bidDate).format('YYYY-MM-DD')
				v.optDate = v.optDate && moment(v.optDate).format('YYYY-MM-DD')
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await importanceApi.delete([{ id }])
				if (ret.code == 200) {
					Swall('success', '删除成功')
					query()
				}
			})
			.catch(() => {})
	}

	function reset() {
		form.value = {
			keyWord: '',
			timeRange: []
		}
		query()
	}
	async function toExcel() {
		let expList
		const ret = await importanceApi.page({
			searchKey: form.value.keyWord || undefined
		})
		if (ret.code == 200) {
			expList = ret.data.records.map((v) => {
				v.bidDate = v.bidDate && moment(v.bidDate).format('YYYY-MM-DD')
				v.optDate = v.optDate && moment(v.optDate).format('YYYY-MM-DD')
				return v
			})
		}
		const dictMap = {}
		const data = expList.map((v) =>
			column.value.map((v) => v.prop).map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j]))
		)
		export_json_to_excel({
			header: column.value.map((v) => v.label),
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	async function toEdit(id, type) {
		actionType.value = type
		drawer.value = true
		await getDetail(id)
	}
	async function getDetail(id) {
		const ret = await importanceApi.detail({ id })
		if (ret.code == 200) {
			formData.value = { ...ret.data }
		}
	}
	function query() {
		queryParms.page = 1
		getTableList()
	}
	function sizeChange(e) {
		queryParms.page = 1
		queryParms.size = e
		getTableList()
	}
	function pageChange(e) {
		queryParms.page = e
		getTableList()
	}
	// 抽屉部分
	const formData = ref({})
	const drawer = ref(false)
	function add() {
		actionType.value = ''
		drawer.value = true
	}
	async function save() {
		const ret =
			actionType.value == 'edit' ? await importanceApi.edit(formData.value) : await importanceApi.add(formData.value)
		if (ret.code == 200) {
			Swall('success', actionType.value == 'edit' ? '修改成功' : '添加成功')
			drawer.value = false
			query()
		}
	}

	onMounted(() => {
		query()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
