<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词" clearable></el-input>
			</el-form-item>
			<el-form-item label="" prop="">
				<el-select v-model="form.type" placeholder="请选择资质类别" clearable style="width: 100%">
					<el-option v-for="(item, index) in ZZLB" :key="index" :label="item.name" :value="item.name"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-select v-model="form.certStage" placeholder="请选择有效期状态" clearable style="width: 100%">
					<el-option value="临近六个月"></el-option>
					<el-option value="已过期"></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query" :loading="loading">查询</el-button>
				<el-button type="primary" @click="add" v-if="hasPerm('ZIZHI_EDITE')">新增</el-button>
				<el-button type="primary" plain @click="toExcel" v-if="hasPerm('ZIZHI_EDITE')">导出Excel</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table
			class="elTable"
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			@row-dblclick="(row) => toEdit(row.id, 'see')"
		>
			<el-table-column label="序号" type="index" width="55"> </el-table-column>
			<el-table-column label="持有单位" prop="company" width="210" show-overflow-tooltip> </el-table-column>
			<el-table-column label="资质类别" prop="type" show-overflow-tooltip width="150"> </el-table-column>
			<el-table-column label="资质获得时间" prop="gainDate" width="130"> </el-table-column>
			<el-table-column label="资质名称" prop="ziZhiName" show-overflow-tooltip width="380"> </el-table-column>
			<el-table-column label="颁发机构" prop="issueOrg" show-overflow-tooltip> </el-table-column>
			<el-table-column label="资质证书号" prop="certNo"> </el-table-column>
			<el-table-column label="有效期" prop="validity"> </el-table-column>
			<!-- <el-table-column label="排序" prop="sortCode" width="60" align="center"> </el-table-column> -->
			<el-table-column label="有效期状态" width="120">
				<template #default="scope">
					<el-tag v-if="scope.row.certStage" :type="tagTypeFmt(scope.row.certStage)">{{ scope.row.certStage }}</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="180">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row.id, 'see')" class="op_button_css"
						>查看</el-button
					>
					<el-button
						size="small"
						type="primary"
						@click="del(scope.row.id)"
						class="op_button_css"
						v-if="hasPerm('ZIZHI_EDITE')"
						>删除</el-button
					>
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
		<el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="resetInfo">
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
						v-if="hasPerm('ZIZHI_EDITE')"
					>
						编辑</el-button
					>
					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
				</div>
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>资质登记单</h2>
						<!-- <div>
							<p style="margin-top: 25px">编号 {{ formData.sn || '--' }}</p>
						</div> -->
					</div>
					<div class="pra-line"></div>
					<h4>基本信息 Basic Information</h4>
					<el-form size="large" :disabled="actionType == 'see'">
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<jk-form-item label="持有单位">
											<el-input type="text" clearable v-model="formData.company"></el-input
										></jk-form-item>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">资质类别</div>
										</td>
										<td colspan="1" style="width: 20%">
											<el-select filterable placeholder="" clearable v-model="formData.type" style="width: 100%">
												<el-option
													v-for="(item, index) in ZZLB"
													:key="index"
													:label="item.name"
													:value="item.name"
												></el-option>
											</el-select>
										</td>
										<jk-form-item label="资质名称" colspan="5">
											<el-input type="text" clearable v-model="formData.ziZhiName"></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">颁发时间</div>
										</td>
										<td colspan="1" style="width: 20%">
											<el-date-picker
												type="date"
												v-model="formData.gainDate"
												placeholder="选择日期"
												style="width: 100%"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">颁发机构</div>
										</td>
										<td colspan="5">
											<el-input type="text" clearable v-model="formData.issueOrg"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">有效期</div>
										</td>
										<td colspan="1" style="width: 20%">
											<el-date-picker
												type="date"
												placeholder="选择日期"
												v-model="formData.validity"
												style="width: 100%"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">资质证书号</div>
										</td>
										<td colspan="5">
											<el-input placeholder="" v-model="formData.certNo"></el-input>
										</td>
									</tr>
									<tr>
										<jk-form-item label="证书存管部门">
											<el-input placeholder="" v-model="formData.unit"></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="排序">
											<el-input-number :controls="false" placeholder="" v-model="formData.sortCode"></el-input-number>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="附件">
											<XnNewUpload v-model="formData.attachment"></XnNewUpload>
										</jk-form-item>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">备注</div>
										</td>
										<td colspan="7">
											<el-input
												placeholder=""
												size="default"
												clearable
												type="textarea"
												v-model="formData.memo"
												:rows="5"
											></el-input>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
					</el-form>
				</div>
			</div>
		</el-drawer>
	</div>
</template>

<script setup>
	import Sortable from 'sortablejs'
	import ziZhiApi from '@/api/info/ziZhiApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessageBox } from 'element-plus'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import tool from '@/utils/tool'
	import { tagTypeFmt } from './components/constant'
	import useWatermark from '@/views/salaryManage/utils/useWatermark'
	import { Swall } from '@/utils/common'
	useWatermark()
	const loading = ref(false)
	const userInfo = ref(tool.data.get('USER_INFO'))
	const ZZLB = tool.dictTypeList('ZZLB')

	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const form = reactive({})
	const actionType = ref()
	const tableList = ref()
	const Upload = ref()
	async function getTableList() {
		const ret = await ziZhiApi.page({
			...form,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records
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
				const ret = await ziZhiApi.delete([{ id }])
				if (ret.code == 200) {
					Swal({
						icon: 'success',
						text: '操作成功',
						button: false,
						timer: 1000
					})
					query()
				}
			})
			.catch(() => {})
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		query()
	}
	async function toExcel() {
		let expList
		const ret = await ziZhiApi.page({
			...form
		})
		if (ret.code == 200) {
			expList = ret.data.records
		}
		const tHeader = [
			'持有单位',
			'资质类别',
			'资质获得时间',
			'资质名称',
			'颁发机构',
			'资质证书号',
			'有效期',
			'有效期状态',
			'备注'
		]
		const filterVal = [
			'company',
			'type',
			'gainDate',
			'ziZhiName',
			'issueOrg',
			'certNo',
			'validity',
			'certStage',
			'memo'
		]
		const dictMap = {}
		const data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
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
		const ret = await ziZhiApi.detail({ id })
		if (ret.code == 200) {
			formData.value = { ...ret.data }
			nextTick(() => {
				Upload.value.getFileById(formData.value.attachments)
			})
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
		// resetInfo()
		actionType.value = ''
		drawer.value = true
	}
	async function save() {
		formData.value.opt = userInfo.value.name
		if (!formData.value.sortCode) {
			formData.value.sortCode = 0
		}
		const ret = actionType.value == 'edit' ? await ziZhiApi.edit(formData.value) : await ziZhiApi.add(formData.value)
		if (ret.code == 200) {
			Swall('success', '保存成功')
			drawer.value = false
			query()
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		Object.keys(formData.value).forEach((key) => {
			formData.value[key] = null
		})
	}
	const initSort = () => {
		const table = document.querySelector('.elTable .el-table__body-wrapper tbody')
		Sortable.create(table, {
			group: 'shared',
			animation: 150,
			ghostClass: 'sortable-ghost', //拖拽样式
			easing: 'cubic-bezier(1, 0, 0, 1)',
			onStart: (item) => {},

			// 结束拖动事件
			onEnd: (item) => {
				setNodeSort(item.oldIndex, item.newIndex)
			}
		})
	}
	const setNodeSort = (oldIndex, newIndex) => {
		if (oldIndex == newIndex) {
			return
		}
		let sortType = newIndex > oldIndex ? 'down' : 'up'
		let sourceId = tableList.value[oldIndex].id
		let beforeTargetId = tableList.value[sortType == 'up' ? newIndex - 1 : newIndex]?.id || ''
		let nextTargetId = tableList.value[sortType == 'up' ? newIndex : newIndex - 1]?.id || ''
		// 使用arr复制一份表格数组数据
		const arr = [...tableList.value]
		const currentRow = arr.splice(oldIndex, 1)[0]
		arr.splice(newIndex, 0, currentRow)
		// 原数组置空
		tableList.value = []
		nextTick(async () => {
			tableList.value = arr
			loading.value = true
			const ret = await ziZhiApi.adjSort({
				sourceId,
				beforeTargetId,
				nextTargetId
			})
			if (ret.code == 200) {
				getTableList()
				loading.value = false
			}
		})
	}
	onMounted(() => {
		query()
		if (hasPerm('IS_SORT')) {
			initSort()
		}
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
