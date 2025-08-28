<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="项目状态">
				<el-select style="width: 180px" clearable v-model="form.projectStatus" @change="changeProjectStatus">
					<el-option
						v-for="(item, index) in projectStatus"
						:key="index"
						:label="item.label"
						:value="item.label"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item label="关键词">
				<el-input placeholder="" v-model="form.searchKey"></el-input>
			</el-form-item>
			<el-form-item label="项目类型">
				<el-select multiple collapse-tags collapse-tags-tooltip style="width: 180px" clearable v-model="bizPrjRange">
					<el-option
						v-for="(item, index) in myProjectType"
						:key="index"
						:label="item.label"
						:value="item.label"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>
		<TextTab v-model="isCardTab" />
		<div v-show="isCardTab" class="card">
			<ul class="grid grid-cols-5 gap-4">
				<li v-for="(item, index) in tableList" :key="index">
					<div class="card-content cursor-pointer" @click="toDetail(item)">
						<h4 class="text-[16px] pr-4">{{ item.bizPrjName }}</h4>
						<div class="tags mb-4">
							<!--							<el-tag type="danger" effect="dark">回款预警</el-tag>-->
							<!--							<el-tag type="danger">回款预警</el-tag>-->
							<el-tag v-if="item.projectStatus" type="warning">{{ item.projectStatus }}</el-tag>
							<el-tag type="info" effect="plain">进度{{ item.reportRate || 0 }}%</el-tag>
							<el-tag type="info" effect="plain">回款{{ item.prjRcmRate || 0 }}%</el-tag>
						</div>
						<div class="card-nape"><span>项目类型</span>{{ item.bizPrjType }}</div>
						<div class="card-nape">
							<span>计划工期</span>{{ item.planStartDate ? item.planStartDate + ' ~ ' + (item.planEndDate || '') : '' }}
						</div>
						<div class="card-nape">
							<span>实际工期</span>{{ item.realStartDate ? item.realStartDate + ' ~ ' + (item.realEndDate || '') : '' }}
						</div>
						<div class="card-nape" flex="dir:left box:first">
							<span>回款缺口</span>
							<div>
								<el-progress class="h-[30px]" :percentage="item.prjRcmLostRate || 0" />
							</div>
						</div>
					</div>
					<div class="card-foot" flex="dir:left box:last cross:center">
						<span>{{ item.dutyDeptName }}</span>
						<el-icon class="text-[20px] cursor-pointer" @click="toEdit(item, 'edit')"><Edit /></el-icon>
					</div>
				</li>
			</ul>
		</div>
		<JkNewTable
			v-model="tableList"
			:showTable="!isCardTab"
			max-height="630"
			ref="tableRef"
			:columns="Columuns"
			:queryApi="myProjectApi.pageList"
			:queryParms="form"
			hasPage
		></JkNewTable>
		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @closed="resetInfo">
			<JkFormArea title="项目基本情况" type="work" :disabled="actionType == 'see'" @save="save" v-model="actionType">
				<jk-form>
					<tr>
						<jk-form-item label="项目名称">
							<el-input placeholder="" v-model="formData.bizPrjName" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="项目属性">
							<el-input placeholder="" v-model="formData.bizPrjSource" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="项目类型">
							<el-input placeholder="" v-model="formData.bizPrjType" disabled></el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="建设地点">
							<el-input placeholder="" v-model="formData.bizPrjLocation" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="责任部门">
							<el-select
								value-key="id"
								clearable
								filterable
								v-model="formData.dutyDeptName"
								placeholder="请选择部门"
								@change="
									(val) => {
										formData.dutyDeptName = val.name
										formData.dutyDeptId = val.id
									}
								"
							>
								<el-option
									v-for="item in alldeptDictionary"
									:key="item.id"
									:label="item.name"
									:value="item"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="责任人">
							<el-select
								v-model="formData.dutyName"
								clearable
								filterable
								value-key="id"
								@change="
									(val) => {
										formData.dutyName = val.name
										formData.dutyId = val.id
									}
								"
							>
								<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item"> </el-option>
							</el-select>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="计划开工日期">
							<el-date-picker
								type="date"
								style="width: 100%"
								v-model="formData.planStartDate"
								placeholder="选择日期"
								value-format="YYYY-MM-DD"
								@change="setPlanDate"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="计划完工日期">
							<el-date-picker
								type="date"
								style="width: 100%"
								v-model="formData.planEndDate"
								placeholder="选择日期"
								value-format="YYYY-MM-DD"
								@change="setPlanDate"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="计划工期总日历天数">
							<el-input-number min="0" :controls="false" v-model="formData.planDates"></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="项目状态">
							<el-select style="width: 100%" clearable v-model="formData.projectStatus">
								<el-option
									v-for="(item, index) in projectStatus"
									:key="index"
									:label="item.label"
									:value="item.label"
								></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="开工日期">
							<el-date-picker
								type="date"
								style="width: 100%"
								v-model="formData.realStartDate"
								placeholder="选择日期"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="实际工期总日历天数">
							<el-input-number
								min="0"
								precision="0"
								:controls="false"
								v-model="formData.realDates"
								disabled
							></el-input-number>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="预计完工时间">
							<el-input placeholder="" v-model="formData.reportPreEndDate" disabled></el-input>
						</jk-form-item>
						<jk-form-item label="实际完工日期">
							<el-date-picker
								type="date"
								style="width: 100%"
								v-model="formData.realEndDate"
								placeholder="选择日期"
								value-format="YYYY-MM-DD"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="项目整体进度">
							<el-input placeholder="" v-model="formData.reportRate" disabled>
								<template #append>%</template>
							</el-input>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="备注">
							<el-input
								type="textarea"
								:autosize="{ minRows: 2 }"
								placeholder=""
								v-model="formData.projectMemo"
							></el-input>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup lang="jsx">
	import myProjectApi from '@/api/projectLedger/myProjectApi'
	import { Edit } from '@element-plus/icons-vue'
	import { useDelete } from '@/utils/hooks/useDelete'
	import tool from '@/utils/tool'
	import { Swall } from '@/utils/common'
	import TextTab from './component/TextTab.vue'
	import { projectStatus, myProjectType } from '@/utils/constants'
	import moment from 'moment'

	const alldeptDictionary = ref(tool.data.get('alldeptDictionary'))
	const allUserList = tool.data.get('allUserList')
	const isCardTab = ref(false)
	// -----------------------检索部分--------------------------
	const tableList = ref([])
	const form = reactive({
		searchKey: '',
		isHidden: '1'
	})
	function changeProjectStatus(value) {
		if (value) {
			form.isHidden = '0'
		} else {
			form.isHidden = '1'
		}
	}
	const bizPrjRange = computed({
		get() {
			if (form.bizPrjType) {
				return form.bizPrjType.split(',')
			} else {
				return []
			}
		},
		set(value) {
			if (Array.isArray(value) && value.length) {
				form.bizPrjType = value.join(',')
			} else {
				form.bizPrjType = ''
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
			label: '项目名称',
			prop: 'bizPrjName',
			width: 200
		},
		{
			label: '项目属性',
			prop: 'bizPrjSource',
			width: 100
		},
		{
			label: '项目类型',
			prop: 'bizPrjType',
			width: 100
		},
		{
			label: '建设地点',
			prop: 'bizPrjLocation',
			width: 100
		},
		{
			label: '责任部门',
			prop: 'dutyDeptName',
			width: 100
		},
		{
			label: '责任人',
			prop: 'dutyName'
		},
		{
			label: '计划工期',
			prop: 'planStartDate',
			width: 140,
			render: (h, scope) => {
				if (scope.row.planStartDate) {
					return scope.row.planStartDate + ' ~ ' + (scope.row.planEndDate || '')
				}
			}
		},
		{
			label: '计划工期总日历天数',
			prop: 'planDates',
			width: 120
		},
		{
			label: '实际工期',
			prop: 'realStartDate',
			width: 140,
			render: (h, scope) => {
				if (scope.row.realStartDate) {
					return scope.row.realStartDate + ' ~ ' + (scope.row.realEndDate || '')
				}
			}
		},
		{
			label: '实际工期天数',
			prop: 'realDates',
			width: 120
		},
		{
			label: '预计完工时间',
			prop: 'reportPreEndDate',
			width: 120
		},
		{
			label: '项目整体进度',
			prop: 'reportRate',
			width: 120,
			render: (h, scope) => {
				if (scope.row.reportRate) return scope.row.reportRate + '%'
			}
		},
		{
			label: '投资额（元）',
			prop: 'prjScaleSum',
			width: 120
		},
		{
			label: '项目合同金额（元）',
			prop: 'prjHtSum',
			width: 160
		},
		{
			label: '项目合同建科所占金额（元）',
			prop: 'prjJkSum',
			width: 160
		},
		{
			label: '项目回款总额（元）',
			prop: 'prjHsSum',
			width: 160
		},
		{
			label: '回款进度',
			prop: 'prjRcmRate',
			width: 100,
			render: (h, scope) => {
				if (scope.row.prjRcmRate) return scope.row.prjRcmRate + '%'
			}
		},
		{
			label: '回款进度缺口',
			prop: 'prjRcmLostRate',
			width: 120,
			render: (h, scope) => {
				if (scope.row.prjRcmLostRate) return scope.row.prjRcmLostRate + '%'
			}
		},
		{
			label: '备注',
			prop: 'projectMemo',
			width: 160,
			showOverflowTooltip: true
		},
		{
			label: '项目状态',
			prop: 'projectStatus',
			width: 100,
			fixed: 'right',
			render: (h, scope) => {
				return (
					<el-text type={['进行中', '已完工', '已结项'].includes(scope.row.projectStatus) ? 'success' : 'info'}>
						{scope.row.projectStatus}
					</el-text>
				)
			}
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
						<ElButton size="small" type="primary" onClick={() => toDetail(scope.row)}>
							详情
						</ElButton>
						<ElButton size="small" type="primary" onClick={() => toEdit(scope.row, 'edit')}>
							编辑
						</ElButton>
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
		Object.keys(form).forEach((key) => {
			if (key != 'isHidden') form[key] = ''
		})
		form.isHidden = '1'
		nextTick(() => {
			tableRef.value.getList(true)
		})
	}
	const { del } = useDelete(myProjectApi.delete, query)
	const selection = ref([])
	function handleDel() {
		if (selection.value.length == 0) {
			return Swall('warning', '请选择要删除的数据')
		}
		let ids = selection.value.map((v) => ({ id: v.id }))
		del(ids)
	}
	// -----------------------检索部分结束--------------------------
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	watch(
		() => formData.value.realStartDate,
		(newVal, oldVal) => {
			if (newVal) {
				formData.value.realDates = moment().diff(moment(formData.value.realStartDate), 'days')
			}
		}
	)
	function add() {
		actionType.value = 'add'
		drawer.value = true
	}
	async function toEdit(row, type) {
		formData.value = {
			...row
		}
		actionType.value = type
		drawer.value = true
	}
	const router = useRouter()
	function toDetail(row) {
		router.push({ path: '/projectLedger/myProjectDetail', query: { id: row.id } })
	}
	const rules = []
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		try {
			tool.checkRequired(rules, formDataFmt)
		} catch (error) {
			return false
		}
		const ret = actionType.value == 'edit' ? await myProjectApi.edit(formDataFmt) : await myProjectApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
			actionType.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {}
	}
	function setPlanDate() {
		if (formData.value.planEndDate && formData.value.planStartDate) {
			formData.value.planDates = moment(formData.value.planEndDate).diff(moment(formData.value.planStartDate), 'days')
		}
	}
	// -----------------------抽屉部分结束--------------------------
</script>

<style lang="scss" scoped>
	ul,
	li {
		list-style: none;
	}
	@import '@/style/printArea.scss';
	.card {
		li {
			height: 300px;
			border: 1px solid #eef2f5;
			border-radius: 8px;
			background: linear-gradient(to bottom, #f4fbff, #feffff);
			overflow: hidden;
			&:hover {
				box-shadow: 0 0px 16px rgba(0, 0, 0, 0.15);
			}
			h4 {
				display: -webkit-box;
				-webkit-box-orient: vertical;
				-webkit-line-clamp: 2; /* 限制显示的行数 */
				overflow: hidden;
				text-overflow: ellipsis;
			}
		}
		.li-danger {
			background: linear-gradient(to bottom, #fff0f0, #fffefe);
		}
		.card-content {
			padding: 20px 0 15px 20px;
			border-bottom: 1px solid #e7e8ea;
			.tags {
				.el-tag {
					margin-right: 5px;
					&:last-child {
						margin-right: 0;
					}
				}
			}
			.card-nape {
				font-size: 15px;
				line-height: 2em;
				span {
					color: #999999;
					margin-right: 15px;
				}
			}
		}
		.card-foot {
			padding: 0 20px;
			line-height: 44px;
		}
	}
</style>
