<template>
	<div>
		<!-- 部门费用 -->
		<el-drawer v-model="drawer" :with-header="false" :size="1100" destroy-on-close>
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
						v-if="actionType == 'see'"
					>
						编辑</el-button
					>
					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
				</div>
				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>部门费用情况</h2>
					</div>
					<div class="pra-line"></div>

					<el-form ref="vForm" label-position="top" label-width="80px" size="large" :disabled="actionType == 'see'">
						<!-- rowspan="1" colspan="1" -->
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<jk-form-td label="部门" colspan="5" requiredFixed>
											<el-select
												placeholder="请选择一级部门/子公司"
												value-key="id"
												v-model="formData.deptName"
												@change="
													(val) => {
														formData.deptId = val.id
														formData.deptName = val.name
													}
												"
											>
												<el-option
													v-for="item in firstOrgOptions"
													:key="item.id"
													:label="item.name"
													:value="item"
												></el-option>
											</el-select>
										</jk-form-td>
									</tr>

									<tr>
										<jk-form-td label="年度" requiredFixed>
											<el-date-picker v-model="formData.year" type="year" value-format="YYYY" placeholder="请选择"
										/></jk-form-td>
										<jk-form-td label="季度" requiredFixed>
											<el-select v-model="formData.season" placeholder="请选择">
												<el-option label="一季度" value="1"></el-option>
												<el-option label="二季度" value="2"></el-option>
												<el-option label="三季度" value="3"></el-option>
												<el-option label="四季度" value="4"></el-option>
											</el-select>
										</jk-form-td>
										<jk-form-td label="部门费用" requiredFixed>
											<el-input type="number" v-model="formData.deptFee" placeholder="请填写"></el-input>
										</jk-form-td>
									</tr>

									<tr>
										<jk-form-td label="备注" colspan="5">
											<el-input
												type="textarea"
												clearable
												:autosize="{ minRows: 3 }"
												v-model="formData.memo"
												placeholder="请填写"
											></el-input
										></jk-form-td>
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
	import detpFeeApi from '@/api/output/deptFeeApi'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	const allUserList = tool.data.get('allUserList')

	function getFirstOrg() {
		const leaderIdMap = new Map()

		// 过滤非空领导ID并建立映射
		allUserList
			.filter((item) => item.firstOrgId && item.firstOrgId !== 'null')
			.forEach((item) => {
				if (!leaderIdMap.has(item.firstOrgId)) {
					leaderIdMap.set(item.firstOrgId, item.firstOrgName)
				}
			})

		// 转换为数组格式
		return Array.from(leaderIdMap.entries()).map(([id, name]) => ({ id, name }))
	}

	const firstOrgOptions = getFirstOrg()

	const drawer = ref(false)
	const actionType = ref('')
	const formData = ref({})

	function getView(row, type) {
		formData.value = { ...row }
		actionType.value = type
		drawer.value = true
	}
	const emits = defineEmits(['toSuccess'])
	async function save() {
		const ret = formData.value?.id ? await detpFeeApi.edit(formData.value) : await detpFeeApi.add(formData.value)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			drawer.value = false
			emits('toSuccess')
		} else {
			Swall('error', ret.msg)
		}
	}
	defineExpose({
		getView
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
