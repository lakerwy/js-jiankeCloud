<template>
	<div>
		<a-drawer v-model:visible="drawer" :with-header="false" :width="1100" @close="closeDrawer" :closable="false">
			<div style="padding: 0 0 0 45px">
				<div>
					<el-button v-if="false && actionType !== 'see'" type="primary" class="el-icon-circle-check" @click="save">
						保存</el-button
					>
					<el-button
						v-if="false && actionType !== 'see' && actionType !== ''"
						type="warning"
						@click="actionType = 'see'"
					>
						取消</el-button
					>
					<el-button
						v-if="false"
						type="primary"
						class="el-icon-circle-check"
						@click="actionType = 'edit'"
						v-show="actionType == 'see'"
					>
						编辑</el-button
					>
					<el-button v-if="false" type="primary" class="el-icon-printer" v-print="'#printArea'">打印</el-button>

					<el-button
						v-if="curPath == '/recruitment/supplier/library'"
						@click="blackAdd"
						type="primary"
						class="el-icon-circle-check"
					>
						加入黑名单</el-button
					>

					<el-button
						v-if="curPath == '/recruitment/supplier/blacklist'"
						@click="blackEdit('remove')"
						type="primary"
						class="el-icon-circle-check"
					>
						移出黑名单</el-button
					>
				</div>

				<div id="printArea" style="width: 999px">
					<div flex="main:justify">
						<h2>供应商管理</h2>
						<div>
							<div flex="main:justify">
								<div class="top-area">申请人: {{ formData.opt }}</div>
								<div class="top-area">日期: {{ formData.optDate || '--' }}</div>
								<div class="top-area">SN:{{ formData.sn || '--' }}</div>
							</div>
						</div>
					</div>
					<div class="pra-line"></div>

					<el-form ref="vForm" label-position="top" label-width="80px" disabled size="large">
						<h4>基本信息 Basic Information</h4>
						<JkForm>
							<tr>
								<JkFormItem label="公司名称" required>
									<el-input type="text" clearable v-model="formData.companyName"></el-input>
								</JkFormItem>

								<JkFormItem label="成立日期">
									<el-date-picker
										type="date"
										v-model="formData.establishTime"
										placeholder="选择日期"
										size="large"
										class="time-picker"
										style="width: 100%"
										value-format="YYYY-MM-DD"
									></el-date-picker>
								</JkFormItem>

								<JkFormItem label="注册资本（元)">
									<a-input-number
										disabled
										:controls="false"
										clearable
										:bordered="false"
										v-model:value="formData.registeredCapital"
										style="width: 100%"
									/>
								</JkFormItem>
							</tr>

							<tr>
								<JkFormItem label="法定代表人">
									<el-input type="text" clearable v-model="formData.legalRepresentative"></el-input>
								</JkFormItem>
								<JkFormItem label="法人身份证号">
									<el-input type="text" clearable v-model="formData.idNumber"></el-input>
								</JkFormItem>
								<JkFormItem label="企业组织形式">
									<el-input type="text" clearable v-model="formData.companyType"></el-input>
								</JkFormItem>
							</tr>

							<tr>
								<JkFormItem label="统一社会信用代码">
									<el-input type="text" clearable v-model="formData.corpCode"></el-input>
								</JkFormItem>
								<JkFormItem label="公司邮箱">
									<el-input type="text" clearable v-model="formData.mailbox"></el-input>
								</JkFormItem>
							</tr>

							<tr>
								<JkFormItem label="住所">
									<el-cascader
										clearable
										style="width: 100%"
										:options="pcTextArr"
										v-model="formData.homeArray"
										:props="{ expandTrigger: 'hover' }"
									></el-cascader>
								</JkFormItem>

								<JkFormItem label="详细地址">
									<el-input v-model="formData.homeAddress"></el-input>
								</JkFormItem>
							</tr>

							<tr>
								<JkFormItem label="办公地址">
									<el-cascader
										clearable
										style="width: 100%"
										:options="pcTextArr"
										v-model="formData.officeArray"
										:props="{ expandTrigger: 'hover' }"
									></el-cascader>
								</JkFormItem>
								<JkFormItem label="详细地址">
									<el-input v-model="formData.workAddress"></el-input>
								</JkFormItem>
							</tr>

							<tr>
								<JkFormItem label="服务地区">
									<el-cascader
										clearable
										style="width: 100%"
										:options="pcTextArr"
										:props="{ expandTrigger: 'hover', multiple: true }"
										v-model="formData.serviceArray"
									></el-cascader>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="不涉及服务城区/区县">
									<el-input type="text" clearable v-model="formData.memo"></el-input>
								</JkFormItem>
							</tr>

							<tr>
								<JkFormItem label="经营范围" required>
									<el-cascader
										style="width: 100%"
										filterable
										collapse-tags-tooltip
										v-model="formData.scopeArray"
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
								</JkFormItem>
							</tr>

							<tr>
								<JkFormItem label="营业执照扫描件" required>
									<XnImageUpload v-model="formData.businessLicenseImage" isReplace size="small"></XnImageUpload>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="法人身份证扫描件">
									<XnImageUpload v-model="formData.legalPersonImage" isReplace size="small"></XnImageUpload>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="公司LOGO">
									<XnImageUpload v-model="formData.companylogo" isReplace size="small"></XnImageUpload>
								</JkFormItem>
							</tr>
						</JkForm>

						<h4>联系信息</h4>
						<JkForm>
							<tr>
								<JkFormItem label="管理员姓名">
									<el-input type="text" clearable v-model="formData.relationObj.adminName"></el-input>
								</JkFormItem>

								<JkFormItem label="管理员手机号">
									<el-input type="text" clearable v-model="formData.relationObj.adminPhone"></el-input>
								</JkFormItem>

								<JkFormItem label="管理员身份证号">
									<el-input type="text" clearable v-model="formData.relationObj.adminIdentityCard"></el-input>
								</JkFormItem>
							</tr>

							<tr>
								<JkFormItem label="备用管理员姓名">
									<el-input type="text" clearable v-model="formData.relationObj.standbyadminName"></el-input>
								</JkFormItem>

								<JkFormItem label="备用管理员手机号">
									<el-input type="text" clearable v-model="formData.relationObj.standbyadminPhone"></el-input>
								</JkFormItem>

								<JkFormItem label="备用管理员身份证号">
									<el-input type="text" clearable v-model="formData.relationObj.standbyadminIdentityCard"></el-input>
								</JkFormItem>
							</tr>

							<tr>
								<JkFormItem label="印章管理员姓名">
									<el-input type="text" clearable v-model="formData.relationObj.signetadminName"></el-input>
								</JkFormItem>

								<JkFormItem label="印章管理员手机号">
									<el-input type="text" clearable v-model="formData.relationObj.signetadminPhone"></el-input>
								</JkFormItem>
								<JkFormItem label="印章管理员身份证号">
									<el-input type="text" clearable v-model="formData.relationObj.signetadminIdentityCard"></el-input>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="业务负责人姓名" required>
									<el-input type="text" clearable v-model="formData.relationObj.businessadminName"></el-input>
								</JkFormItem>

								<JkFormItem label="业务负责人手机号" required>
									<el-input type="text" clearable v-model="formData.relationObj.businessadminPhone"></el-input>
								</JkFormItem>
								<JkFormItem label="业务负责人微信号" required>
									<el-input type="text" clearable v-model="formData.relationObj.wechatNumber"></el-input>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="投标专用手机号">
									<el-input type="text" clearable v-model="formData.relationObj.dedicatedPhone"></el-input>
								</JkFormItem>

								<JkFormItem label="印章管理员邮箱">
									<el-input type="text" clearable v-model="formData.relationObj.signetadminMailbox"></el-input>
								</JkFormItem>
								<JkFormItem label="业务负责人邮箱">
									<el-input type="text" clearable v-model="formData.relationObj.businessadminMailbox"></el-input>
								</JkFormItem>
							</tr>

							<tr>
								<jk-form-item label="管理员照片">
									<XnImageUpload v-model="formData.relationObj.adminImage" isReplace size="small"></XnImageUpload>
								</jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="备用管理员照片">
									<XnImageUpload
										v-model="formData.relationObj.standbyadminImage"
										isReplace
										size="small"
									></XnImageUpload>
								</jk-form-item>
							</tr>
							<tr>
								<jk-form-item label="业务负责人身份证扫描件">
									<XnImageUpload
										v-model="formData.relationObj.businessadminImage"
										isReplace
										size="small"
									></XnImageUpload>
								</jk-form-item>
							</tr>
						</JkForm>

						<JKDynamicArea v-model="formData.bankInformationList" title="银行开户信息" :idFlag="false" :addShow="false">
							<template v-slot="{ scope, index }">
								<jk-form>
									<tr>
										<jk-form-item label="账户名称">
											<el-input placeholder="" v-model="scope.accountName"></el-input>
										</jk-form-item>

										<jk-form-item label="银行账号">
											<el-input placeholder="" v-model="scope.banknumber"></el-input>
										</jk-form-item>
									</tr>

									<tr>
										<jk-form-item label="开户行名称">
											<el-input placeholder="" v-model="scope.bankNo"></el-input>
										</jk-form-item>

										<jk-form-item label="联行号">
											<el-input placeholder="" v-model="scope.correspondentNumber"></el-input>
										</jk-form-item>
									</tr>

									<tr>
										<jk-form-item label="开户行地址">
											<el-input placeholder="" v-model="scope.bankAddress"></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="开户许可证扫描件" required>
											<XnImageUpload v-model="scope.bankImage" isReplace size="small"></XnImageUpload>
										</jk-form-item>
									</tr>
								</jk-form>
							</template>
						</JKDynamicArea>

						<!-- <h4 style="margin-top: 0.5em">财务信息</h4>
						<JkDynamicTable v-model="formData.bpFinanceList" :idFlag="false">
							<el-table-column label="年度" prop="year">
								<template #default="scope">
									<el-input placeholder="" v-model="scope.row.year" size="small"></el-input>
								</template>
							</el-table-column>
							<el-table-column label="年度营业额（万元）" prop="annualTurnover">
								<template #default="scope">
									<a-input-number
										disabled
										:controls="false"
										clearable
										:bordered="false"
										v-model:value="scope.row.annualTurnover"
										style="width: 100%"
									/>
								</template>
							</el-table-column>

							<el-table-column label="期末资产总额（万元）" prop="endingAssets">
								<template #default="scope">
									<a-input-number
										disabled
										:controls="false"
										clearable
										:bordered="false"
										v-model:value="scope.row.endingAssets"
										style="width: 100%"
									/>
								</template>
							</el-table-column>

							<el-table-column label="年度净利润（万元）" prop="annualNetmargin">
								<template #default="scope">
									<a-input-number
										disabled
										:controls="false"
										clearable
										:bordered="false"
										v-model:value="scope.row.annualNetmargin"
										style="width: 100%"
									/>
								</template>
							</el-table-column>

							<el-table-column label="期末货币总额（万元）" prop="endingMoney">
								<template #default="scope">
									<a-input-number
										disabled
										:controls="false"
										clearable
										:bordered="false"
										v-model:value="scope.row.endingMoney"
										style="width: 100%"
									/>
								</template>
							</el-table-column>
						</JkDynamicTable> -->

						<h4 style="margin-top: 0.5em">资格证明</h4>
						<JkForm>
							<tr>
								<JkFormItem label="合作承诺函">
									<XnImageUpload v-model="formData.commitmentLetter"></XnImageUpload>
								</JkFormItem>
							</tr>

							<tr>
								<JkFormItem label="宣读视频">
									<XnNewUpload v-model="formData.video"></XnNewUpload>
								</JkFormItem>
							</tr>
						</JkForm>

						<h4 v-if="curPath == '/recruitment/supplier/blacklist'" style="margin-top: 0.5em">加入黑名单原因</h4>
						<JkForm v-if="curPath == '/recruitment/supplier/blacklist'">
							<tr>
								<JkFormItem label="加入黑名单原因">
									<el-input
										v-model="formData.blacklistReason"
										type="textarea"
										maxlength="100"
										show-word-limit
										:rows="6"
									></el-input>
								</JkFormItem>
							</tr>
						</JkForm>
					</el-form>
				</div>
			</div>
		</a-drawer>

		<!-- 加入黑名单 -->
		<el-dialog title="加入黑名单原因" width="600px" v-model="dialogVisable" draggable class="dialog">
			<el-form label-width="0px">
				<el-form-item>
					<el-input
						v-model="formData.blacklistReason"
						type="textarea"
						placeholder="请填写"
						maxlength="100"
						show-word-limit
						:rows="6"
					></el-input>
				</el-form-item>
			</el-form>
			<template #footer>
				<span class="dialog-footer">
					<el-button @click="dialogVisable = false">取消</el-button>
					<el-button type="primary" @click="blackEdit('add')">确定</el-button>
				</span>
			</template>
		</el-dialog>
	</div>
</template>

<script setup name="supplierForm">
	import dictApi from '@/api/dev/bizDictApi'
	import supplierApi from '@/api/recruitment/supplierApi'
	import { pcTextArr, provinceAndCityData } from 'element-china-area-data'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Delete, Bell } from '@element-plus/icons'
	import { taskStatusOptions } from '@/utils/constants'
	import _ from 'lodash'
	import moment from 'moment'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'

	import { useRoute } from 'vue-router'
	const route = useRoute()
	// /recruitment/supplier/index
	// /recruitment/supplier/library
	// /recruitment/supplier/blacklist
	const curPath = ref('')

	const userInfo = tool.data.get('USER_INFO')

	//  --------------------- 抽屉部分 --------------------------
	const formData = ref({})
	const formOptions = ref()

	const relationObj = ref([])
	const drawer = ref(false)
	const dialogVisable = ref(false)
	const actionType = ref()
	const addStatus = ref(true)

	const emit = defineEmits(['query'])
	function closeDrawer() {
		emit('query')
		dialogVisable.value = false
		drawer.value = false
	}

	function resetInfo() {
		Object.keys(formData.value).forEach((key) => {
			formData.value[key] = null
		})
	}

	// 打开抽屉
	async function openDrawer(params) {
		formData.value = params
		console.log('open', params)
		actionType.value = 'see'

		drawer.value = true
	}

	// 加入黑名单， 移出黑名单

	// 移出黑名单
	async function blackAdd() {
		dialogVisable.value = true
	}
	async function blackEdit(type) {
		const confirmMsg = type == 'add' ? '确定加入黑名单吗？' : '确定移出黑名单吗？'
		ElMessageBox.confirm(confirmMsg, '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		}).then(async () => {
			const data = {
				id: formData.value.id,
				isBlacklist: type == 'add' ? 'BLACKLIST' : 'NOT_BLACKLIST',
				blacklistReason: type == 'add' ? formData.value.blacklistReason : ''
			}
			const ret = await supplierApi.blackEdit(data)
			if (ret.code == 200) {
				Swall('success', '操作成功')
				closeDrawer()
			} else {
				Swall('error', ret.msg)
			}
		})
	}

	async function getCodeTree() {
		const param = {
			category: 'BP'
		}
		dictApi.dictTree(param).then((res) => {
			if (res.code == 200) {
				formOptions.value = res.data
			}
		})
	}

	onBeforeMount(async () => {
		nextTick(async () => {
			await getCodeTree()
			curPath.value = route.path
		})
	})

	defineExpose({
		openDrawer
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
