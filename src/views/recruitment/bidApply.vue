<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词"></el-input>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData">
			<el-table-column label="序号" type="index" width="60" fixed="left"></el-table-column>

			<el-table-column fixed="right" label="操作" width="200">
				<template #default="scope">
					<el-button size="small" type="info" @click="toFlow(scope.row, 'see')" class="op_button_css">
						流程图
					</el-button>

					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>
				</template>
			</el-table-column>
		</JKTable>

		<!-- 详情 -->
		<a-drawer v-model:visible="drawer" :with-header="false" :width="1100" :closable="false">
			<JkFormArea type="flow" title="招采申请发起" :sn="formData.sn" disabled>
				<h4>基本信息 Basic Information</h4>
				<jk-form>
					<tr>
						<jk-form-item label="已审批招采计划" required>
							<el-input placeholder="" clearable v-model="formData.planName"></el-input>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="采购主体" required>
							<el-select v-model="formData.purchaseSubject" placeholder="">
								<el-option value="公司招采中心"></el-option>
								<el-option value="项目部"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="采购方式" required>
							<el-select v-model="formData.purchaseWay" placeholder="">
								<el-option value="公开招标"></el-option>
								<el-option value="邀请招标"></el-option>
								<el-option value="询价采购"></el-option>
								<el-option value="竞价采购"></el-option>
							</el-select>
						</jk-form-item>
						<jk-form-item label="定价方式" required>
							<el-select v-model="formData.pricingWay" placeholder="">
								<el-option value="锁定单价"></el-option>
								<el-option value="浮动单价"></el-option>
								<el-option value="其他"></el-option>
							</el-select>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="采购日期" required>
							<el-date-picker
								type="date"
								v-model="formData.purchaseTime"
								placeholder="选择日期"
								format="YYYY-MM-DD"
								class="time-picker"
								value-format="YYYY-MM-DD HH:mm:ss"
							></el-date-picker>
						</jk-form-item>
						<jk-form-item label="采购预算总额（万）" labelWidth="160" required>
							<a-input-number
								disabled
								clearable
								placeholder=""
								:controls="false"
								:bordered="false"
								v-model:value="formData.purchaseMoney"
								style="width: 100%"
							/>
						</jk-form-item>
					</tr>

					<tr>
						<jk-form-item label="推荐物资供方及联系方式" labelWidth="200">
							<el-input placeholder="" clearable v-model="formData.phone"></el-input>
						</jk-form-item>
					</tr>
				</jk-form>

				<h4>招采计划详情</h4>
				<jk-form>
					<tr>
						<jk-form-item label="采购计划" required>
							<XnUploadNio v-model="formData.attachment" :attachmentJson="formData.attachmentJson"></XnUploadNio>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="招标文件" required>
							<XnUploadNio
								v-model="formData.biddingDocument"
								:attachmentJson="formData.biddingDocumentJson"
							></XnUploadNio>
						</jk-form-item>
					</tr>
					<tr>
						<jk-form-item label="合同文本" required>
							<XnUploadNio v-model="formData.contractText" :attachmentJson="formData.contractTextJson"></XnUploadNio>
						</jk-form-item>
					</tr>
				</jk-form>
			</JkFormArea>
		</a-drawer>

		<!-- 查看流程 -->
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import bidPlanApi from '@/api/recruitment/bidPlanApi'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import _ from 'lodash'

	// -----------------------检索部分开始--------------------------
	const userDictionary = tool.data.get('userDictionary')
	const userInfo = ref(tool.data.get('USER_INFO'))
	const drawer = ref(false)
	const tableRef = ref()
	const formData = ref({})
	const Columuns = ref([
		{
			label: '招采计划名称',
			prop: 'planName'
		},
		{
			label: '采购方式',
			prop: 'purchaseWay',
			width: 120
		},
		{
			label: '采购预算总额（万元）',
			prop: 'purchaseMoney',
			width: 120
		},
		{
			label: '采购日期',
			prop: 'purchaseTime',
			width: 180
		}
	])

	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})

	const form = ref({
		searchKey: ''
	})

	// table 数据
	async function loadData(parameter) {
		let data = {
			sortField: 'createTime',
			sortOrder: 'DESCEND',
			systemName: 'EPC系统招采申请审批通过'
		}

		return bidPlanApi
			.page(
				Object.assign(parameter, {
					...data
				})
			)
			.then((ret) => {
				let res = ret.data

				res.records.forEach((item) => {
					let fromExtJson = JSON.parse(item.fromExtJson)

					item.planName = fromExtJson?.planName || ''
					item.purchaseSubject = fromExtJson?.purchaseSubject || ''
					item.pricingWay = fromExtJson?.pricingWay || ''
					item.purchaseMoney = fromExtJson?.purchaseMoney || ''
					item.businessKey = fromExtJson?.businessKey || ''
					item.processInstanceId = fromExtJson?.processInstanceId
					item.sn = fromExtJson?.sn || ''
					item.applyUser = fromExtJson?.applyUser || ''
					item.applyTime = fromExtJson?.applyTime || ''

					item.attachment = fromExtJson?.attachment || ''
					item.attachmentJson = fromExtJson?.attachmentJson || ''
					item.biddingDocument = fromExtJson?.biddingDocument || ''
					item.biddingDocumentJson = fromExtJson?.biddingDocumentJson || ''
					item.contractText = fromExtJson?.contractText || ''
					item.contractTextJson = fromExtJson?.contractTextJson || ''
				})

				return res
			})
	}

	// -----------------------检索部分结束--------------------------

	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await bidPlanApi.delete([{ id: id }])
			if (ret.code == 200) {
				Swall('success', '操作成功')
				query()
			} else {
				Swall('error', ret.msg)
			}
		})
	}
	function reset() {
		form.value = {
			keyWord: '',
			classifySearchParam: []
		}
		tableRef.value.refresh()
	}

	// -----------------------流程部分开始--------------------------
	const processDetailRef = ref()
	async function toFlow(row, type) {
		processDetailRef.value.onOpen({ id: row.processInstanceId })
	}

	// -----------------------流程部分结束--------------------------

	async function toEdit(row, type) {
		formData.value = row
		console.log('formData.value ', formData.value)
		drawer.value = true
	}

	async function query() {
		queryParms.page = 1
		tableRef.value.refresh()
	}

	async function resetInfo() {
		formData.value = {}

		drawer.value = false
	}

	onMounted(async () => {
		// await query()
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
