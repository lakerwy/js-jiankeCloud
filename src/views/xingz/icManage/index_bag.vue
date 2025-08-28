<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default" @submit.native.prevent>
			<el-form-item label="">
				<el-input v-model="form.searchKey" placeholder="请输入关键词" clearable></el-input>
			</el-form-item>

			<el-form-item label="成立日期">
				<el-date-picker
					v-model="form.timeRange"
					type="daterange"
					range-separator="-"
					start-placeholder="开始日期"
					end-placeholder="结束日期"
				>
				</el-date-picker>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="tableRef.refresh()">查询</el-button>
				<el-button v-if="hasPerm('icOperate')" type="primary" @click="toEdit({}, 'add')">新增</el-button>
				<el-button @click="reset">重置</el-button>
			</el-form-item>
		</el-form>

		<JKTable ref="tableRef" :columns="Columuns" :loadData="loadData" isSerial>
			<el-table-column fixed="right" label="操作" width="120">
				<template #default="scope">
					<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
						查看
					</el-button>

					<el-button
						v-if="hasPerm('icOperate')"
						size="small"
						type="danger"
						@click="del(scope.row.id)"
						class="op_button_css"
					>
						删除
					</el-button>
				</template>
			</el-table-column>
		</JKTable>

		<el-drawer v-model="drawer" :with-header="false" :destroy-on-close="true" :size="1100" @close="onClose">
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
				<el-form :disabled="actionType == 'see'">
					<JkDynamicTable v-model="formData.shareholderInfoJson" isSerial>
						<el-table-column label="股东名称" width="140" labelClassName="labelRequired">
							<template #default="scope">
								<el-input placeholder="" v-model="scope.row.name"></el-input>
							</template>
						</el-table-column>

						<el-table-column label="统一社会信用代码" width="150" labelClassName="labelRequired">
							<template #default="scope">
								<el-input placeholder="" v-model="scope.row.corpCode"></el-input>
							</template>
						</el-table-column>

						<el-table-column label="持股比例" width="140" labelClassName="labelRequired">
							<template #default="scope">
								<el-input type="number" placeholder="" v-model="scope.row.percent" class="no-number">
									<template #append>%</template></el-input
								>
							</template>
						</el-table-column>

						<el-table-column label="认缴出资额(万元)" width="140">
							<template #default="scope">
								<el-input placeholder="" v-model="scope.row.subMoney" type="number" class="no-number"> </el-input>
							</template>
						</el-table-column>

						<el-table-column label="认缴出资日期" width="140">
							<template #default="scope">
								<el-date-picker
									type="date"
									v-model="scope.row.subDate"
									placeholder="选择日期"
									class="time-picker"
									style="width: 100%"
									value-format="YYYY-MM-DD"
								></el-date-picker>
							</template>
						</el-table-column>

						<el-table-column label="实缴出资额(万元)" width="140">
							<template #default="scope">
								<el-input placeholder="" v-model="scope.row.paidMoney" type="number" class="no-number"> </el-input>
							</template>
						</el-table-column>

						<el-table-column label="实缴出资日期" width="140">
							<template #default="scope">
								<el-date-picker
									type="date"
									v-model="scope.row.paidDate"
									placeholder="选择日期"
									class="time-picker"
									style="width: 100%"
									value-format="YYYY-MM-DD"
								></el-date-picker>
							</template>
						</el-table-column>
					</JkDynamicTable>
				</el-form>

				<h4>主要人员</h4>
				<el-form :disabled="actionType == 'see'">
					<JkDynamicTable v-model="formData.mainPersonnelJson" isSerial>
						<el-table-column label="姓名" width="150" labelClassName="labelRequired">
							<template #default="scope">
								<el-input placeholder="请填写" v-model="scope.row.name"></el-input>
							</template>
						</el-table-column>
						<el-table-column label="职务" width="200" labelClassName="labelRequired">
							<template #default="scope">
								<el-select
									style="width: 100%"
									placeholder="请选择或输入"
									clearable
									filterable
									allow-create
									v-model="scope.row.position"
								>
									<el-option
										v-for="(item, index) in positionOptions"
										:key="index"
										:label="item.label"
										:value="item.label"
									></el-option>
								</el-select>
							</template>
						</el-table-column>

						<el-table-column label="备注" align="center">
							<template #default="scope">
								<el-input
									placeholder="请填写"
									type="textarea"
									:autosize="{ minRows: 2 }"
									v-model="scope.row.memo"
								></el-input>
							</template>
						</el-table-column>
					</JkDynamicTable>
				</el-form>

				<h4>工商变更记录</h4>
				<el-form :disabled="actionType == 'see'">
					<JkDynamicTable v-model="formData.icUpdateRecordJson" isSerial>
						<el-table-column label="时间" prop="date" width="150" sortable>
							<template #default="scope">
								<el-date-picker
									type="date"
									v-model="scope.row.date"
									placeholder="选择日期"
									class="time-picker"
									style="width: 100%"
									value-format="YYYY-MM-DD"
								></el-date-picker>
								<!-- <el-input placeholder="请选择" v-model="scope.row.date"></el-input> -->
							</template>
						</el-table-column>
						<el-table-column label="变更事项" prop="item" width="300">
							<template #default="scope">
								<el-select
									style="width: 100%"
									placeholder="请选择或输入"
									clearable
									filterable
									allow-create
									multiple
									collapse-tags
									collapse-tags-tooltip
									:max-collapse-tags="2"
									v-model="scope.row.changeItem"
								>
									<el-option
										v-for="(item, index) in changeOptions"
										:key="index"
										:label="item.label"
										:value="item.label"
									></el-option>
								</el-select>
							</template>
						</el-table-column>
						<el-table-column label="经办人" prop="operator" width="100">
							<template #default="scope">
								<el-input placeholder="请填写" v-model="scope.row.operator"></el-input>
							</template>
						</el-table-column>
						<el-table-column label="附件上传" prop="attach" width="150">
							<template #default="scope">
								<XnNewUpload v-model="scope.row.attach" size="small" :key="scope.row.id"></XnNewUpload>
							</template>
						</el-table-column>
						<el-table-column label="备注" prop="memo" width="300">
							<template #default="scope">
								<el-input
									placeholder="请填写"
									type="textarea"
									:autosize="{ minRows: 2 }"
									v-model="scope.row.memo"
								></el-input>
							</template>
						</el-table-column>
					</JkDynamicTable>
				</el-form>
			</JkFormArea>
		</el-drawer>
	</div>
</template>

<script setup>
	import { ElMessage, ElMessageBox } from 'element-plus'
	import icManageApi from '@/api/xingz/icManageApi'
	import { Columuns, typeOptions, positionOptions, changeOptions, cmRules, shareRules, personRules } from './index'
	import { Swall } from '@/utils/common'
	import { timeFmt, timeFmtEnd } from '@/utils'
	import tool from '@/utils/tool'
	import _ from 'lodash'
	import moment from 'moment'

	import { useRoute } from 'vue-router'
	const route = useRoute()
	const curPath = ref('/icManage/head')
	const typeDict = {
		'/icManage/head': '总公司',
		'/icManage/sub': '子公司',
		'/icManage/branch': '分公司',
		'/icManage/joint': '合资公司'
	}
	// -----------------------检索部分开始--------------------------
	const userInfo = ref(tool.data.get('USER_INFO'))
	const drawer = ref(false)
	const tableRef = ref()
	const total = ref(1)
	const formData = ref({})

	const form = ref({
		searchKey: '',
		type: '总公司',
		timeRange: []
	})

	const actionType = ref()

	// table 数据

	async function loadData(parameter) {
		let data = {
			searchKey: form.value.searchKey || undefined,
			type: form.value.type || undefined,
			startEstablishTime: timeFmt(form.value.timeRange && form.value.timeRange[0]),
			endEstablishTime: timeFmtEnd(form.value.timeRange && form.value.timeRange[1])
		}

		return icManageApi
			.page(
				Object.assign(parameter, {
					...data
				})
			)
			.then((ret) => {
				let res = ret.data

				total.value = ret.data.length
				res.records.forEach((item) => {
					item.timeRange = [item.businessTermStart, item.businessTermEnd]
					item.shareholderInfoJson = item.shareholderInfoJson ? JSON.parse(item.shareholderInfoJson) : []
					item.mainPersonnelJson = item.mainPersonnelJson ? JSON.parse(item.mainPersonnelJson) : []
					item.icUpdateRecordJson = item.icUpdateRecordJson ? JSON.parse(item.icUpdateRecordJson) : []
					item.establishText = moment(item.establishTime).format('YYYY-MM-DD')
					item.updateTime = item.updateTime || item.createTime
					return item
				})

				return res
			})
	}

	// -----------------------检索部分结束--------------------------
	async function save() {
		// if (!formData.value.shareholderInfoJson?.length || !formData.value.mainPersonnelJson?.length) {
		// 	Swall('error', '股东信息和主要人员不能为空')
		// 	return
		// }
		// const totalPercent = _.sumBy(formData.value.shareholderInfoJson, (item) => Number(item.percent) || 0)
		// if (totalPercent != 100) {
		// 	Swall('error', '股东持股比例之和不为100')
		// 	return
		// }

		// if (!formData.value.timeRange?.[0] || !formData.value.timeRange?.[1]) {
		// 	Swall('error', '经营期限错误')
		// 	return
		// }
		// formData.value.businessTermStart = moment(formData.value.timeRange?.[0]).format('YYYY-MM-DD HH:mm:ss')
		// formData.value.businessTermEnd = moment(formData.value.timeRange?.[1]).format('YYYY-MM-DD HH:mm:ss')

		console.log('save', formData.value)

		const endRule = [{ label: '经营期限结束日期', prop: 'businessTermEnd' }]
		if (formData.value.businessTermType == '有期限时间') tool.checkRequired(endRule, formData.value)
		tool.checkRequired(cmRules, formData.value)

		// formData.value.shareholderInfoJson?.map((item) => {
		// 	tool.checkRequired(shareRules, item)
		// })

		// formData.value.mainPersonnelJson?.map((item) => {
		// 	tool.checkRequired(personRules, item)
		// })

		let formDataFmt = { ...formData.value }
		formDataFmt.shareholderInfoJson = JSON.stringify(formData.value.shareholderInfoJson)
		formDataFmt.mainPersonnelJson = JSON.stringify(formData.value.mainPersonnelJson)
		formDataFmt.icUpdateRecordJson = JSON.stringify(formData.value.icUpdateRecordJson)
		const ret = formData.value.id ? await icManageApi.edit(formDataFmt) : await icManageApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			tableRef.value.refresh(true)
			drawer.value = false
		} else {
			Swall('error', ret.msg)
		}
	}
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const ret = await icManageApi.delete([{ id: id }])
			if (ret.code == 200) {
				Swall('success', '操作成功')
				tableRef.value.refresh(true)
			} else {
				Swall('error', ret.msg)
			}
		})
	}
	function reset() {
		form.value = {
			keyWord: '',
			type: '',
			timeRange: []
		}
		tableRef.value.refresh()
	}

	function onClose() {
		tableRef.value.refresh()
	}

	async function toEdit(row, type) {
		drawer.value = true
		formData.value = row
		if (type == 'add') formData.value.type = form.value.type
		if (formData.value?.icUpdateRecordJson?.length) {
			formData.value.icUpdateRecordJson = _.orderBy(formData.value.icUpdateRecordJson, ['date'], ['desc'])
		}
		actionType.value = type
	}

	async function resetInfo() {
		formData.value = {}

		drawer.value = false
	}

	onMounted(async () => {
		curPath.value = route.path
		form.value.type = typeDict[curPath.value] || '子公司'
		tableRef.value.refresh(true)
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
