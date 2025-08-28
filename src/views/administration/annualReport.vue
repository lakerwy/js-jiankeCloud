<template>
	   <!--分公司年报 -->
	<div>
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-input placeholder="请输入关键词" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="">
				<el-select v-model="form.type" placeholder="请选择公司类型" clearable>
					<el-option value="分公司"></el-option>
					<el-option value="子公司"></el-option>
				</el-select>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
				<el-button v-if="hasPerm('NOTIFY')" type="warning" @click="drawerSend = true">提醒</el-button>
			</el-form-item>
		</el-form>

		<el-table
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			@row-dblclick="(row) => toEdit(row, 'edit')"
		>
			<el-table-column label="序号" type="index" align="center" width="60"> </el-table-column>
			<el-table-column
				v-for="item in Columuns"
				:label="item.title"
				:prop="item.dataIndex"
				:width="item.width"
				showOverflowTooltip
			>
			</el-table-column>
			<el-table-column label="操作" width="140" align="center" fixed="right">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'edit')" class="op_button_css"
						>查看</el-button
					>
					<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
				</template>
			</el-table-column>
		</el-table>
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>

		<!-- 编辑 -->
		<el-drawer v-model="drawer" size="30%" @closed="resetInfo" title="分/子公司信息">
			<el-form size="default" label-width="100px" label-position="top">
				<el-form-item label="公司名称">
					<el-input placeholder="" v-model="formData.companyName"></el-input>
				</el-form-item>
				<el-form-item label="公司类型">
					<el-radio-group v-model="formData.type">
						<el-radio label="集团"> </el-radio>
						<el-radio label="总公司"> </el-radio>
						<el-radio label="分公司"> </el-radio>
						<el-radio label="子公司"> </el-radio>
					</el-radio-group>
				</el-form-item>
				<el-form-item label="公示状态">
					<el-radio-group v-model="formData.certNo">
						<el-radio label="已公示"> </el-radio>
						<el-radio label="未公示"> </el-radio>
					</el-radio-group>
				</el-form-item>
				<el-form-item label="权重">
					<el-input-number v-model="formData.indexSort"></el-input-number>
				</el-form-item>
				<el-form-item label="备注">
					<el-input rows="4" type="textarea" v-model="formData.memo" />
				</el-form-item>

				<el-form-item style="float: right">
					<el-button type="primary" @click="save">保存</el-button>
				</el-form-item>
			</el-form>
		</el-drawer>

		<!-- 提醒 -->
		<a-drawer
			v-model:visible="drawerSend"
			title="年报提醒"
			:with-header="false"
			:closable="false"
			width="40%"
			:destroy-on-close="true"
			@close="resetInfo"
		>
			<el-form size="default" label-width="100px" label-position="top">
				<el-form-item label="提醒对象" class="requiredFixed">
					<JkUserSelect v-model="formData.userList" :limit="100"></JkUserSelect>
				</el-form-item>

				<el-form-item label="提醒内容" class="requiredFixed">
					<el-input
						type="textarea"
						maxlength="200"
						show-word-limit
						:autosize="{ minRows: 3 }"
						v-model="formData.content"
						placeholder="请输入，提醒内容将以站内信与钉钉消息的形式发送至提醒对象"
					></el-input>
				</el-form-item>

				<div style="text-align: center">
					<el-button type="primary" @click="resetInfo()" style="margin-right: 36px">取消</el-button>
					<el-button type="primary" @click="doSend">确定</el-button>
				</div>
			</el-form>
		</a-drawer>
	</div>
</template>

<script setup name="annualReport">
	import { ref } from 'vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import companyApi from '@/api/administration/companyApi'
	import { sendMsg } from '@/api/webapp'
	import { Swall } from '@/utils/common'
	import _ from 'lodash'
	import moment from 'moment'

	const form = reactive({
		searchKey: ''
	})
	const drawer = ref(false)
	const drawerSend = ref(false)
	const actionType = ref()
	const formData = ref({
		userList: []
	})
	// -----------------------检索部分开始--------------------------
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})

	const tableList = ref([])
	const Columuns = ref([
		{
			title: '公司名称',
			dataIndex: 'companyName'
		},

		{
			title: '公司类型',
			dataIndex: 'type'
		},
		{
			title: '公示状态',
			dataIndex: 'certNo'
		},
		{
			title: '权重',
			dataIndex: 'indexSort'
		}
	])
	async function getTableList() {
		const ret = await companyApi.page({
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
	// 抽屉部分

	async function del(id) {
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await companyApi.delete([
					{
						id
					}
				])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch((error) => {
				ElMessage.warning('已取消操作')
			})
	}

	function reset() {
		queryFlag.value = false
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})

		query()
	}
	function add() {
		actionType.value = ''
		drawer.value = true
	}
	async function toExcel() {
		let expList
		const ret = await companyApi.page({
			...form
		})
		if (ret.code == 200) {
			expList = ret.data.records
		}
		const tHeader = []
		const filterVal = []
		Columuns.value.map((v) => {
			tHeader.push(v.title)
			filterVal.push(v.dataIndex)
		})

		const dictMap = {}
		let data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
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
	async function toEdit(row, type) {
		await getDetail(row.id)
		actionType.value = type
		drawer.value = true
	}
	async function getDetail(id) {
		const ret = await companyApi.detail({
			id
		})
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
			})
		}
	}
	const queryFlag = ref(false)
	function query() {
		queryParms.page = 1
		getTableList()
	}

	const save = async () => {
		let formDataFmt = { ...formData.value }
		const ret = actionType.value == 'edit' ? await companyApi.edit(formDataFmt) : await companyApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			getTableList()
			drawer.value = false
			actionType.value = 'see'
		}
	}

	// 通知
	async function doSend() {
		const data = {
			title: '年报提醒',
			userIdList: _.map(formData.value.userList, 'id'),
			content: formData.value.content
		}
		if (!data.userIdList?.length || !data.content) {
			Swall('error', '请完成必填信息')
			return
		}

		const ret = await sendMsg(data)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			resetInfo()
		} else {
			Swall('error', ret.msg)
		}
	}

	function resetInfo() {
		drawerSend.value = false
		formData.value = {
			userList: []
		}
	}

	onMounted(async () => {
		getTableList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';

	:deep().requiredFixed .el-form-item__label {
		padding-left: 20px;
	}
	.requiredFixed:before {
		content: '*';
		color: red;
		font-size: 14px;
		font-weight: bold;
		vertical-align: middle;
		display: flex;
		position: absolute;
		transform: translate(4px, 2px);
	}
</style>
