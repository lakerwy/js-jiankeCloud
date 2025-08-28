<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default">
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词" clearable></el-input>
			</el-form-item>
			<el-form-item label="成立日期">
				<el-date-picker
					v-model="timeRange"
					type="daterange"
					range-separator="-"
					value-format="YYYY-MM-DD"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button v-if="hasPerm('icOperate')" type="primary" @click="add">新增</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<JkNewTable ref="tableRef" :columns="Columuns" :queryApi="icManageApi.page" :queryParms="form" hasPage></JkNewTable>
		<a-drawer v-model:visible="drawer" :with-header="false" :destroy-on-close="true" :width="1100" @close="resetInfo">
			<JkFormArea
				:title="`工商信息`"
				:type="hasPerm('icOperate') ? 'work' : 'flow'"
				:disabled="actionType == 'see'"
				@save="save"
				v-model="actionType"
			>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="公司名称" required colspan="5">
							<el-input v-model="formData.companyName" placeholder="请填写"></el-input>
						</jk-form-item>
						<jk-form-item label="统一社会信用代码" required>
							<el-input v-model="formData.corpCode" placeholder="仅填写18位数字"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="类别" required>
							<el-select style="width: 100%" placeholder="请选择" clearable v-model="formData.type" disabled>
								<el-option
									v-for="(item, index) in typeOptions"
									:key="index"
									:label="item.label"
									:value="item.label"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="注册资本（万元）" required>
							<el-input
								type="number"
								clearable
								v-model="formData.registeredCapital"
								class="no-number"
								placeholder="仅填写数字"
							></el-input>
						</jk-form-item>
						<jk-form-item label="实缴资本（万元）" required>
							<el-input
								type="number"
								clearable
								v-model="formData.paidinCapital"
								class="no-number"
								placeholder="仅填写数字"
							></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="法定代表人" required>
							<el-input v-model="formData.legalRepresentative" placeholder="请填写"></el-input>
						</jk-form-item>
						<jk-form-item label="法人身份信息" required>
							<el-input v-model="formData.legalRepresentativeId" placeholder="仅填写18位身份证号码"></el-input>
						</jk-form-item>
						<jk-form-item label="成立日期" required>
							<el-date-picker
								type="date"
								v-model="formData.establishTime"
								placeholder="选择日期"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="经营期限类型" required>
							<el-select placeholder="请选择" v-model="formData.businessTermType">
								<el-option label="长期" value="长期"></el-option>
								<el-option label="有期限时间" value="有期限时间"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="开始日期" popTitle="经营期限开始日期" required>
							<el-date-picker
								type="date"
								v-model="formData.businessTermStart"
								placeholder="选择日期"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker
						></jk-form-item>

						<jk-form-item
							label="结束日期"
							popTitle="经营期限结束日期"
							:required="formData.businessTermType === '有期限时间'"
						>
							<el-date-picker
								type="date"
								v-model="formData.businessTermEnd"
								placeholder="选择日期"
								class="time-picker"
								style="width: 100%"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="住所" required>
							<el-input v-model="formData.address" placeholder="请填写"></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="经营范围" required>
							<el-input
								type="textarea"
								:autosize="{ minRows: 2 }"
								v-model="formData.businessScope"
								placeholder="请填写"
							></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="备注">
							<el-input
								type="textarea"
								:autosize="{ minRows: 2 }"
								v-model="formData.memo"
								placeholder="请填写"
							></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
				<h4>股东信息</h4>
				<JkNewTable
					class="tableArea mb-4"
					size="small"
					v-model="formData.shareholderInfoJson"
					:columns="ColumnA"
					isAddColumn
				></JkNewTable>
				<h4>主要人员</h4>
				<JkNewTable
					class="tableArea mb-4"
					size="small"
					v-model="formData.mainPersonnelJson"
					:columns="ColumnB"
					isAddColumn
				></JkNewTable>
				<h4>工商变更记录</h4>
				<JkNewTable
					class="tableArea mb-4"
					size="small"
					v-model="formData.icUpdateRecordJson"
					:columns="ColumnC"
				></JkNewTable>
			</JkFormArea>
			<ProcessDetail ref="processDetailRef" />
		</a-drawer>
	</div>
</template>

<script setup lang="jsx">
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import icManageApi from '@/api/xingz/icManageApi'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import { positionOptions, changeOptions, typeOptions, cmRules } from './index'

	import { useRoute } from 'vue-router'
	const route = useRoute()
	const curPath = ref('/icManage/head')
	const typeDict = {
		'/icManage/head': '总公司',
		'/icManage/sub': '子公司',
		'/icManage/branch': '分公司',
		'/icManage/joint': '合资公司'
	}
	const form = ref({
		searchKey: '',
		type: '',
		startEstablishTime: '',
		endEstablishTime: ''
	})
	curPath.value = route.path
	form.value.type = typeDict[curPath.value] || '子公司'

	const timeRange = computed({
		get() {
			return [form.value.startEstablishTime, form.value.endEstablishTime]
		},
		set(value) {
			if (Array.isArray(value) && value.length === 2) {
				form.value.startEstablishTime = value[0]
				form.value.endEstablishTime = value[1]
			} else {
				form.value.startEstablishTime = ''
				form.value.endEstablishTime = ''
			}
		}
	})
	const tableRef = ref()
	const Columuns = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center',
			notExport: true
		},
		{
			label: '公司名称',
			prop: 'companyName',
			width: 300
		},
		{
			label: '类别',
			prop: 'type',
			width: 120
		},
		{
			label: '经营范围',
			prop: 'businessScope',
			width: 300,
			showOverflowTooltip: true
		},
		{
			label: '成立日期',
			prop: 'establishTime',
			formatter: (row) => (row.establishTime ? moment(row.establishTime).format('YYYY-MM-DD') : '')
		},
		{
			label: '法定代表人',
			prop: 'legalRepresentative'
		},
		{
			label: '最后一次更新时间',
			prop: 'updateTime'
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200,
			fixed: 'right',
			notExport: true,
			render: (h, scope) => {
				return (
					<div>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'see')}>
							查看
						</ElButton>
						{hasPerm('icOperate') && (
							<ElButton size="small" type="danger" onClick={() => del(scope.row.id)}>
								删除
							</ElButton>
						)}
					</div>
				)
			}
		}
	])
	function query() {
		nextTick(() => {
			tableRef.value.getList()
		})
	}
	function reset() {
		Object.keys(form.value).forEach((key) => {
			if (key !== 'type') form.value[key] = ''
		})
		nextTick(() => {
			tableRef.value.getList(true)
		})
	}
	const { del } = useDelete(icManageApi.delete, query)
	// -----------------------检索部分结束--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	function add() {
		actionType.value = 'add'
		formData.value.type = form.value.type
		drawer.value = true
	}
	async function toEdit(row, type) {
		formData.value = {
			...row
		}
		formData.value.shareholderInfoJson = row.shareholderInfoJson ? JSON.parse(row.shareholderInfoJson) : []
		formData.value.mainPersonnelJson = row.mainPersonnelJson ? JSON.parse(row.mainPersonnelJson) : []
		formData.value.icUpdateRecordJson = row.icUpdateRecordJson ? JSON.parse(row.icUpdateRecordJson) : []
		actionType.value = type
		drawer.value = true
	}
	const rules = []
	async function save() {
		const endRule = [{ label: '经营期限结束日期', prop: 'businessTermEnd' }]
		if (formData.value.businessTermType == '有期限时间') tool.checkRequired(endRule, formData.value)
		tool.checkRequired(cmRules, formData.value)
		let formDataFmt = { ...formData.value }
		formDataFmt.shareholderInfoJson = JSON.stringify(formData.value.shareholderInfoJson)
		formDataFmt.mainPersonnelJson = JSON.stringify(formData.value.mainPersonnelJson)
		formDataFmt.icUpdateRecordJson = JSON.stringify(formData.value.icUpdateRecordJson)
		const ret = formData.value.id ? await icManageApi.edit(formDataFmt) : await icManageApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	const ColumnA = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center'
		},
		{
			label: '股东名称',
			prop: 'name',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.name} />
			}
		},
		{
			label: '统一社会信用代码',
			prop: 'corpCode',
			width: 150,
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.corpCode} placeholder="" />
			}
		},
		{
			label: '持股比例(%)',
			prop: 'percent',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.percent}></ElInputNumber>
			}
		},
		{
			label: '认缴出资额(万元)',
			prop: 'subMoney',
			labelClassName: 'labelRequired',
			render: (h, scope) => <ElInputNumber controls={false} v-model={scope.row.subMoney} />
		},
		{
			label: '认缴出资日期',
			prop: 'subDate',
			width: 140,
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-date-picker
						type="date"
						v-model={scope.row.subDate}
						placeholder="选择日期"
						style="width: 100%"
						value-format="YYYY-MM-DD"></el-date-picker>
				)
			}
		},
		{
			label: '实缴出资额(万元)',
			prop: 'paidMoney',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInputNumber controls={false} v-model={scope.row.paidMoney} />
			}
		},
		{
			label: '实缴出资日期',
			prop: 'paidDate',
			width: 140,
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-date-picker
						type="date"
						v-model={scope.row.paidDate}
						placeholder="选择日期"
						style="width: 100%"
						value-format="YYYY-MM-DD"></el-date-picker>
				)
			}
		}
	])
	const ColumnB = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center'
		},
		{
			label: '姓名',
			prop: 'name',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput v-model={scope.row.name} placeholder="" />
			}
		},
		{
			label: '职务',
			prop: 'position',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return (
					<el-select
						style="width: 100%"
						placeholder="请选择或输入"
						clearable
						filterable
						allow-create
						v-model={scope.row.position}>
						{positionOptions.map((item, index) => {
							return <el-option value={item.label} key={index}></el-option>
						})}
					</el-select>
				)
			}
		},
		{
			label: '备注',
			prop: 'memo',
			labelClassName: 'labelRequired',
			render: (h, scope) => {
				return <ElInput type="textarea" autosize={{ minRows: 2 }} v-model={scope.row.memo} placeholder="" />
			}
		}
	])
	const ColumnC = ref([
		{
			label: '序号',
			type: 'index',
			width: 60,
			align: 'center'
		},
		{
			label: '时间',
			prop: 'date',
			width: 140,
			render: (h, scope) => (
				<el-date-picker
					disabled={scope.row.processInstanceId}
					type="date"
					v-model={scope.row.date}
					placeholder="选择日期"
					className="time-picker"
					style="width: 100%"
					value-format="YYYY-MM-DD"></el-date-picker>
			)
		},
		{
			label: '变更事项',
			prop: 'changeItem',
			width: 300,
			render: (h, scope) => {
				return (
					<el-select
						disabled={scope.row.processInstanceId}
						style="width: 100%"
						placeholder="请选择或输入"
						clearable
						filterable
						allow-create
						multiple
						collapse-tags
						collapse-tags-tooltip
						max-collapse-tags={2}
						v-model={scope.row.changeItem}>
						{changeOptions.map((item, index) => (
							<el-option value={item.label} key={index}></el-option>
						))}
					</el-select>
				)
			}
		},
		{
			label: '经办人',
			prop: 'operator',
			render: (h, scope) => {
				return (
					<el-input disabled={scope.row.processInstanceId} placeholder="请填写" v-model={scope.row.operator}></el-input>
				)
			}
		},
		{
			label: '附件上传',
			prop: 'attach',
			width: 200,
			render: (h, scope) => {
				return (
					<XnNewUpload disabled={scope.row.processInstanceId} v-model={scope.row.attach} size="small"></XnNewUpload>
				)
			}
		},
		{
			label: '备注',
			prop: 'memo',
			render: (h, scope) => {
				return (
					<ElInput
						disabled={scope.row.processInstanceId}
						type="textarea"
						autosize={{ minRows: 2 }}
						v-model={scope.row.memo}
						placeholder=""
					/>
				)
			}
		},
		{
			label: '操作',
			prop: 'controls',
			align: 'center',
			width: 100,
			renderHeader: () => {
				return (
					<el-button type="primary" size="small" onClick={() => addPay()}>
						添加
					</el-button>
				)
			},
			render: (h, scope) => {
				return scope.row.processInstanceId ? (
					<el-form disabled={false}>
						<el-button type="info" size="small" onClick={() => toView(scope.row)}>
							流程图
						</el-button>
					</el-form>
				) : (
					<el-button type="danger" size="small" onClick={() => delPayment(scope.$index)}>
						删除
					</el-button>
				)
			}
		}
	])
	const processDetailRef = ref()
	async function toView(row) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
	}
	function addPay() {
		nextTick(() => {
			formData.value.icUpdateRecordJson.push({})
		})
	}
	function delPayment(index) {
		nextTick(() => {
			formData.value.icUpdateRecordJson.splice(index, 1)
		})
	}
</script>

<style scoped lang="scss">
	@import '@/style/printArea.scss';
</style>
