<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline>
			<el-form-item label="">
				<el-date-picker
					v-model="form.timeRange"
					type="daterange"
					range-separator="至"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>
			<el-form-item label="">
				<el-input v-model="form.title" clearable placeholder="请输入标题"></el-input>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add">新增</el-button>
				<!--				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>-->
			</el-form-item>
		</el-form>
		<JKTable
			class="mt-1"
			ref="tableRef"
			:columns="Columuns"
			:loadData="loadData"
			:jkConfig="{ isPageable: true, isToExcel: false }"
		>
			<template #bmStatus="scope">
				<el-tag v-if="scope.row.bmStatus == '报名中'">{{ scope.row.bmStatus }}</el-tag>
				<el-tag v-else type="info">{{ scope.row.bmStatus }}</el-tag>
			</template>
			<template #hasClarify="scope">
				<el-tag v-if="scope.row.hasClarify == 'Y'">{{ scope.row.hasClarify }}</el-tag>
				<el-tag v-else type="info">{{ scope.row.hasClarify }}</el-tag>
			</template>
			<template #controls="scope">
				<el-button size="small" type="primary" @click="toEdit(scope.row, 'edit')" class="op_button_css">编辑</el-button>
				<el-button size="small" type="danger" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
			</template>
		</JKTable>
		<a-drawer
			v-model:visible="drawer"
			:with-header="false"
			destroyOnClose
			width="1100"
			@closed="resetInfo"
			:closable="false"
		>
			<div>
				<JkFormArea
					:title="bidType"
					type="work"
					:sn="formData.sn"
					:disabled="actionType == 'see'"
					@save="save"
					v-model="actionType"
				>
					<h4>基础信息</h4>
					<jk-form>
						<tr>
							<jk-form-item label="标题" required>
								<el-input placeholder="" v-model="formData.title"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item :label="bidType.substring(0, 2) + '编号'" required>
								<el-input placeholder="" v-model="formData.no"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="征集主体" required>
								<el-input placeholder="" v-model="formData.objName"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="开始日期" required>
								<el-date-picker
									style="width: 100%"
									v-model="formData.startTime"
									value-format="YYYY-MM-DD HH:mm:ss"
									type="datetime"
									placeholder="选择日期"
								></el-date-picker>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="截止日期" required>
								<el-date-picker
									style="width: 100%"
									v-model="formData.endTime"
									value-format="YYYY-MM-DD HH:mm:ss"
									type="datetime"
									placeholder="选择日期"
								></el-date-picker>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="联系人" required>
								<el-input placeholder="" v-model="formData.contact"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="联系方式" required>
								<el-input placeholder="" v-model="formData.phone"></el-input>
							</jk-form-item>
						</tr>
						<tr v-if="bidType.includes('竞价')">
							<jk-form-item label="报价次数" required>
								<el-input placeholder="" v-model="formData.bjTimes"></el-input>
							</jk-form-item>
						</tr>
						<tr v-if="bidType.includes('竞价')">
							<jk-form-item label="报价方式" required>
								<el-input placeholder="" v-model="formData.bjType"></el-input>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="征集内容" required>
								<JKEditor v-model="formData.content" :disabled="actionType == 'see'" width="885" />
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="其他要求">
								<el-input
									type="textarea"
									:autosize="{ minRows: 4, maxRows: 20 }"
									clearable
									v-model="formData.demand"
									placeholder="请输入内容"
								></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
					<h4>相关附件</h4>
					<jk-form>
						<tr>
							<jk-form-item label="相关附件">
								<XnNewUpload v-model="formData.attach" :disabled="isDisabled"></XnNewUpload>
							</jk-form-item>
						</tr>
						<tr>
							<jk-form-item label="附件下载费用（￥）">
								<el-input placeholder="" v-model="formData.price"></el-input>
							</jk-form-item>
						</tr>
						<tr v-if="bidType.includes('招标')">
							<jk-form-item label="招投标保证金（￥）">
								<el-input placeholder="" v-model="formData.bidBond" :disabled="isDisabled"></el-input>
							</jk-form-item>
						</tr>
						<tr v-if="bidType.includes('招标')">
							<jk-form-item label="招投标保证金缴纳时限（天）">
								<el-input placeholder="" v-model="formData.bidDeadline" :disabled="isDisabled"></el-input>
							</jk-form-item>
						</tr>
					</jk-form>
					<div v-if="actionType && bidType.includes('竞价')">
						<h4>相关澄清</h4>
						<jk-form>
							<tr>
								<jk-form-item label="相关澄清">
									<div class="ml-3 text-left leading-10 min-h-10">
										<template v-for="(item, index) in formData.clarifyList" :key="index">
											<el-text class="cursor-pointer" type="primary" @click="seeClarify(item, formData.attach)">{{
												item.title
											}}</el-text>
											<br
										/></template>
									</div>
								</jk-form-item>
							</tr>
						</jk-form>
					</div>
				</JkFormArea>
				<el-dialog title="请设置发布信息" v-model="dialog" width="45%" :before-close="handleClose">
					<div id="printArea">
						<el-form
							style="padding: 20px"
							:model="formData"
							ref="driverForm"
							size="large"
							:disabled="actionType == 'see'"
						>
							<jk-form>
								<tr>
									<jk-form-item label="征集主体所属供应商类别" required>
										<el-cascader
											style="width: 100%"
											filterable
											collapse-tags
											collapse-tags-tooltip
											v-model="formData.prvType"
											:options="formOptions"
											:props="{
												multiple: true,
												// checkStrictly: true,
												expandTrigger: 'hover',
												value: 'id',
												label: 'name'
											}"
											clearable
										>
											<template #default="{ node, data }">
												<span>{{ data.name }}</span>
												<span v-if="!node.isLeaf"> ({{ data.children.length }}) </span>
											</template>
										</el-cascader>
									</jk-form-item>
								</tr>
								<tr>
									<jk-form-item label="选择通知供应商渠道" required>
										<el-radio-group v-model="formData.noticeChannel" size="small">
											<el-radio v-for="item in ChannelOption" :label="item.value" :key="item.label">{{
												item.label
											}}</el-radio>
										</el-radio-group>
									</jk-form-item>
								</tr>
							</jk-form>
						</el-form>
					</div>
					<template #footer>
						<span class="dialog-footer">
							<el-button @click="dialog = false">取 消</el-button>
							<el-button type="primary" @click="handleSubmit">确 定</el-button>
						</span>
					</template>
				</el-dialog>
				<ClarifyDrawer ref="clarifyDrawerRef" actionType="see" :clarifyFormData="clarifyFormData" />
			</div>
		</a-drawer>
	</div>
</template>

<script setup>
	import ClarifyDrawer from '../components/ClarifyDrawer.vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import bidPriceApi from '@/api/recruitment/bidPriceApi'
	import moment from 'moment'
	import { useDelete } from '@/utils/hooks/useDelete'
	import { useRoute } from 'vue-router'
	import { useDict } from '@/utils/hooks/useDict'

	const { formOptions } = useDict()
	const route = useRoute()
	const bidType = route.meta.title
	/*------检索部分-------*/
	const form = reactive({
		title: '',
		timeRange: []
	})
	const Columuns = ref([
		{
			type: 'index',
			width: '60',
			label: '序号'
		},
		{
			label: '标题',
			prop: 'title'
		},
		{
			label: '征集主体',
			prop: 'objName'
		},
		{
			label: '开始时间',
			prop: 'startTime'
		},
		{
			label: '结束时间',
			prop: 'endTime'
		},
		{
			label: '报名状态',
			prop: 'bmStatus'
		},
		{
			label: '相关澄清',
			prop: 'hasClarify'
		},
		{
			label: '操作',
			prop: 'controls',
			width: 200
		}
	])
	function timeFmt(time, isEnd) {
		if (!time) return undefined // 提前返回undefined
		if (isEnd) return moment(time).format('YYYY-MM-DD') + ' 23:59:59'
		return moment(time).format('YYYY-MM-DD HH:mm:ss')
	}
	const ChannelOption = [
		{
			label: '全选',
			value: 1 | 2 | 4
		},
		{
			label: '短信',
			value: 1
		},
		{
			label: '邮箱',
			value: 2
		},
		{
			label: '微信公众号',
			value: 4
		}
	]
	function loadData(parameter) {
		let formFmt = {
			...form,
			type: bidType,
			startPublishTime: timeFmt(form.timeRange[0]),
			endPublishTime: timeFmt(form.timeRange[1], true)
		}
		delete formFmt.timeRange
		return bidPriceApi.page(Object.assign(parameter, formFmt)).then((ret) => {
			let res = ret.data
			return res
		})
	}
	const tableRef = ref()
	function query() {
		tableRef.value.refresh()
	}
	function reset() {
		Object.keys(form).forEach((key) => {
			form[key] = ''
		})
		tableRef.value.refresh(true)
	}
	const { del } = useDelete(bidPriceApi.delete, query)
	// -----------------------抽屉部分--------------------------
	const isDisabled = ref(false)
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({})
	const dialog = ref(false)
	function add() {
		formData.value = {}
		actionType.value = ''
		drawer.value = true
	}
	async function toEdit(row, type) {
		formData.value = {
			...row
		}
		actionType.value = type
		drawer.value = true
	}
	//保存
	async function saveCom(rules) {
		let formDataFmt = {
			...formData.value,
			type: bidType
		}
		tool.checkRequired(rules, formDataFmt)
		if (!actionType.value && !dialog.value) return (dialog.value = true)
		if (actionType.value !== 'edit') {
			formDataFmt.prvType = formData.value.prvType?.length > 0 ? JSON.stringify(formData.value.prvType) : ''
		}
		const ret = actionType.value == 'edit' ? await bidPriceApi.edit(formDataFmt) : await bidPriceApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
			dialog.value = false
			actionType.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}
	function save() {
		let rules = ['title', 'no', 'objName', 'startTime', 'endTime', 'contact', 'phone', 'bjTimes', 'bjType', 'content']
		if (!bidType.includes('竞价')) rules = rules.filter((item) => item !== 'bjTimes' && item !== 'bjType')
		saveCom(rules)
	}
	function handleSubmit() {
		let rules = ['prvType', 'noticeChannel']
		saveCom(rules)
	}
	function resetInfo() {
		formData.value = {}
		drawer.value = false
	}

	const clarifyFormData = ref({})
	const clarifyDrawerRef = ref(null)
	function seeClarify(item, attach) {
		clarifyFormData.value = {
			...item,
			noticeAttach: attach
		}
		clarifyDrawerRef.value.drawer = true
	}

	onMounted(async () => {
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep(#printArea .table-container table.table-layout) {
		width: 100%;
	}
	:deep(.el-dialog) {
		.el-dialog__body {
			padding: 0;
		}
		.el-dialog__header {
			text-align: center;
		}
	}
</style>
