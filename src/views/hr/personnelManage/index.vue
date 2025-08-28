<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline style="margin-bottom: 20px">
			<el-form-item>
				<el-input placeholder="姓名" v-model="searchKey.name"></el-input>
			</el-form-item>
			<el-form-item>
				<el-input placeholder="电话" v-model="searchKey.phone"></el-input>
			</el-form-item>
			<el-form-item>
				<el-date-picker v-model="searchKey.hireDate" type="date" placeholder="入职日期" />
			</el-form-item>
			<el-form-item>
				<el-date-picker v-model="searchKey.positiveTime" type="date" placeholder="转正日期" />
			</el-form-item>
			<el-form-item>
				<el-input placeholder="部门" v-model="searchKey.dept"></el-input>
			</el-form-item>
			<el-form-item>
				<el-input placeholder="职务" v-model="searchKey.duty"></el-input>
			</el-form-item>
			<el-form-item>
				<el-select v-model="searchKey.status" placeholder="人员状态" clearable>
					<el-option label="在职" value="0"></el-option>
					<el-option label="离职" value="1"></el-option>
					<el-option label="其他" value="2"></el-option>
				</el-select>
			</el-form-item>
			<br />
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>
				<el-button @click="reset">重置</el-button>
				<el-button type="primary" @click="add" v-if="hasPerm('HR_ADD_PERSONNEL')">新增</el-button>
				<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
			</el-form-item>
		</el-form>
		<el-table
			:data="tableList"
			border
			:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
			@row-dblclick="(row) => hasPerm('HR_ADD_PERSONNEL') && toEdit(row.id, 'see')"
			class="tableAuto"
		>
			<el-table-column
				v-for="item in columns"
				:key="item.dataIndex"
				:label="item.title"
				:prop="item.dataIndex"
				:show-overflow-tooltip="item.ellipsis"
			>
			</el-table-column>
			<el-table-column label="在职状态" prop="status" width="90">
				<template #default="scope">
					<el-tag :type="scope.row.status == '在职' ? 'success' : 'warning'">{{ scope.row.status }}</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="操作" width="180" fixed="right">
				<template #default="scope">
					<el-button
						size="small"
						type="primary"
						@click="toEdit(scope.row.id, 'see')"
						class="op_button_css"
						v-if="hasPerm('HR_SEE_PERSONNEL')"
						>查看</el-button
					>
					<el-button
						v-if="hasPerm('HR_ADD_PERSONNEL')"
						size="small"
						type="primary"
						@click="del(scope.row.id)"
						class="op_button_css"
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
			layout="total, prev, pager, jumper, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>

		<!-- 抽屉 -->
		<a-drawer v-model:visible="drawer" width="1100" @close="resetInfo" :closable="false">
			<div style="padding: 10px 0 0 30px">
				<div style="margin-bottom: 10px">
					<el-button type="primary" style="margin-right: 15px" @click="save" v-if="actionType !== 'see'">
						保存</el-button
					>

					<el-button
						type="warning"
						style="margin-right: 15px"
						@click="actionType = 'see'"
						v-if="actionType !== 'see' && actionType !== ''"
					>
						取消</el-button
					>

					<el-button
						type="primary"
						style="margin-right: 15px"
						@click="actionType = 'edit'"
						v-show="actionType == 'see'"
					>
						编辑</el-button
					>

					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>

					<el-button type="success" @click="getResumeList()">同步入职信息</el-button>
				</div>
				<div id="printArea" style="width: 999px">
					<h2>人员档案</h2>
					<div class="pra-line"></div>
					<el-form ref="vForm" label-width="80px" size="default" :disabled="actionType == 'see'">
						<!-- rowspan="1" colspan="1" -->
						<h4>基本信息 Basic Information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">档案号</div>
										</td>
										<td>
											<el-input
												type="text"
												clearable
												placeholder=""
												v-model="formData.fileNo"
												:disabled="actionType == ''"
											></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">状态</div>
										</td>
										<td>
											<el-select v-model="formData.status" placeholder="">
												<el-option
													v-for="item in INCUMBENT_STATUS"
													:key="item.value"
													:label="item.label"
													:value="item.value"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item required">部门</div>
										</td>
										<td>
											<el-select v-model="formData.dept" placeholder="" value-key="id" filterable @change="deptChange">
												<el-option
													v-for="item in deptDictionary"
													:key="item.id"
													:label="item.name"
													:value="item"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item required">职务</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="formData.duty"></el-input>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
						<h4>人员信息 Personnel Information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item required">姓名</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="formData.name"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">性别</div>
										</td>
										<td>
											<el-select v-model="formData.sex" placeholder="" filterable>
												<el-option
													v-for="item in GENDER"
													:key="item.value"
													:label="item.label"
													:value="item.value"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item required">身份证号</div>
										</td>
										<td colspan="2">
											<el-input type="text" clearable v-model="formData.idNumber"></el-input>
										</td>

										<td rowspan="4">
											<ImgUpload @success="setImage" ref="ImageRef"></ImgUpload>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">出生日期</div>
										</td>
										<td>
											<el-date-picker
												disabled
												type="date"
												v-model="formData.birth"
												placeholder="选择日期"
												class="time-picker"
												style="width: 100%"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">年龄</div>
										</td>
										<td>
											<el-input disabled type="text" clearable v-model="formData.age"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">身份证有效期</div>
										</td>
										<td colspan="2">
											<el-input placeholder="" v-model="formData.idInvalid"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">民族</div>
										</td>
										<td>
											<el-select v-model="formData.nation" placeholder="" filterable>
												<el-option
													v-for="item in NATION"
													:key="item.value"
													:label="item.label"
													:value="item.value"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">政治面貌</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="formData.politicsStatus"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">籍贯</div>
										</td>
										<td colspan="2">
											<el-input type="text" clearable v-model="formData.origo"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">户籍所在地</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="formData.census"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item required">手机</div>
										</td>
										<td>
											<el-input type="text" v-model="formData.phone"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">E-Mail</div>
										</td>
										<td colspan="2">
											<el-input type="text" clearable v-model="formData.email"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">婚姻状况</div>
										</td>
										<td>
											<el-select v-model="formData.maritalStatus" placeholder="" filterable>
												<el-option value="已婚"></el-option>
												<el-option value="未婚"></el-option>
												<el-option value="离异"></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">生育情况</div>
										</td>
										<td>
											<el-select v-model="formData.fertilityStatus" placeholder="" filterable>
												<el-option value="未育"></el-option>
												<el-option value="已育"></el-option>
												<el-option value="一个子女"></el-option>
												<el-option value="二个子女"></el-option>
												<el-option value="三个及以上子女"></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">紧急联系人</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="formData.emergency"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">联系电话</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="formData.contact"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">现居住地址</div>
										</td>
										<td colspan="7">
											<el-input type="text" clearable v-model="formData.address"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">最高学历</div>
										</td>
										<td colspan="2">
											<el-select v-model="formData.highestEducation" placeholder="" filterable>
												<el-option
													v-for="item in CULTURE_LEVEL"
													:key="item.value"
													:label="item.label"
													:value="item.value"
												></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">毕业院校</div>
										</td>
										<td colspan="2">
											<el-input type="text" clearable v-model="formData.graduateSchool"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">专业</div>
										</td>
										<td colspan="2">
											<el-input type="text" clearable v-model="formData.major"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">备注</div>
										</td>
										<td colspan="7">
											<el-input type="textarea" clearable v-model="formData.notes" rows="3"></el-input>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
						<h4>任职信息 Employment Information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<td class="table-cell">
											<div class="static-content-item required">入职日期</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="formData.hireDate"
												placeholder="选择日期"
												class="time-picker"
												style="width: 100%"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item required">用工性质</div>
										</td>
										<td>
											<el-select v-model="formData.employNature" placeholder="" filterable>
												<el-option value="正式" label="正式"></el-option>
												<el-option value="试用" label="试用"></el-option>
												<el-option value="劳务" label="劳务"></el-option>
												<el-option value="返聘" label="返聘"></el-option>
											</el-select>
										</td>
										<td class="table-cell">
											<div class="static-content-item">司龄起算日</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="formData.startDate"
												placeholder="选择日期"
												class="time-picker"
												style="width: 100%"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">入职司龄</div>
										</td>
										<td>
											<el-input disabled type="text" clearable v-model="formData.enterage"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">试用期</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="formData.trialPeriod"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item required">转正时间</div>
										</td>
										<td>
											<el-date-picker
												type="date"
												v-model="formData.positiveTime"
												placeholder="选择日期"
												class="time-picker"
												style="width: 100%"
												value-format="YYYY-MM-DD"
											></el-date-picker>
										</td>
										<td class="table-cell">
											<div class="static-content-item">合同续签次数</div>
										</td>
										<td>
											<el-input type="text" clearable v-model="formData.renewTime"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">转正司龄</div>
										</td>
										<td>
											<el-input disabled type="text" clearable v-model="formData.positiveAge"></el-input>
										</td>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">首次合同起止</div>
										</td>
										<td colspan="3">
											<el-input type="text" clearable v-model="formData.firstContract"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">签约单位</div>
										</td>
										<td colspan="3">
											<el-input type="text" clearable v-model="formData.contractUnit"></el-input>
										</td>
									</tr>
								</tbody>
							</table>
						</div>
						<h4>签约信息（劳动、劳务合同） Subscription Information</h4>
						<JkDynamicTable v-model="formData.personnelFileRegisterList">
							<el-table-column label="签约单位">
								<template #default="scope">
									<el-input v-model="scope.row.signUnit"></el-input>
								</template>
							</el-table-column>
							<el-table-column label="开始时间">
								<template #default="scope">
									<el-date-picker
										type="date"
										v-model="scope.row.startDate"
										placeholder="选择日期"
										value-format="YYYY-MM-DD"
									></el-date-picker>
								</template>
							</el-table-column>
							<el-table-column label="结束时间">
								<template #default="scope">
									<el-date-picker
										type="date"
										v-model="scope.row.expireDate"
										placeholder="选择日期"
										value-format="YYYY-MM-DD"
									></el-date-picker>
								</template>
							</el-table-column>

							<el-table-column label="合同附件" width="200">
								<template #default="scope">
									<XnNewUpload :limitNumber="1" v-model="scope.row.attachments"></XnNewUpload>
								</template>
							</el-table-column>
						</JkDynamicTable>
						<h4>教育信息 Education Information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<template v-for="(i, index) in ['first', 'second', 'third']" :key="index">
										<tr>
											<td class="table-cell" style="height: 35px">
												<div class="static-content-item">{{ `第${classNumFmt[index]}学历` }}</div>
											</td>
											<td class="table-cell">
												<div class="static-content-item">学历分类</div>
											</td>
											<td class="table-cell">
												<div class="static-content-item">毕业时间</div>
											</td>
											<td class="table-cell">
												<div class="static-content-item">毕业院校</div>
											</td>
											<td class="table-cell">
												<div class="static-content-item">专业</div>
											</td>
											<td class="table-cell">
												<div class="static-content-item">备注</div>
											</td>
										</tr>
										<tr>
											<td>
												<el-select v-model="formData[`${i}Degree`]" placeholder="" filterable>
													<el-option
														v-for="item in CULTURE_LEVEL"
														:key="item.value"
														:label="item.label"
														:value="item.value"
													></el-option>
												</el-select>
											</td>
											<td>
												<el-select v-model="formData[`${i}DegreeClass`]" placeholder="" filterable>
													<el-option value="全日制"></el-option>
													<el-option value="成教"></el-option>
													<el-option value="函授"></el-option>
													<el-option value="网络教育"></el-option>
													<el-option value="自考"></el-option>
													<el-option value="在读"></el-option>
												</el-select>
											</td>
											<td>
												<el-date-picker
													type="date"
													v-model="formData[`${i}GraduateDate`]"
													placeholder="选择日期"
													class="time-picker"
													style="width: 100%"
													value-format="YYYY-MM-DD"
												></el-date-picker>
											</td>
											<td>
												<el-input type="text" clearable v-model="formData[`${i}GraduateSchool`]"></el-input>
											</td>
											<td>
												<el-input type="text" clearable v-model="formData[`${i}Major`]"></el-input>
											</td>
											<td>
												<el-input type="text" clearable v-model="formData[`${i}Note`]"></el-input>
											</td>
										</tr>
									</template>
								</tbody>
							</table>
						</div>
						<h4>转正历程 Conversion Process</h4>
						<JkForm>
							<tr>
								<JkFormItem label="试用期考核责任">
									<div
										class="text-blue-400 pl-5 cursor-pointer min-h-10 leading-10"
										@click="toDetail(formData.dutyProcessInstanceId)"
									>
										{{ formData.dutyProcessInstanceId ? '查看' : ' ' }}
									</div>
								</JkFormItem>
							</tr>
							<tr>
								<JkFormItem label="试用期转正考核">
									<div
										class="text-blue-400 pl-5 cursor-pointer min-h-10 leading-10"
										@click="toDetail(formData.turnProcessInstanceId)"
									>
										{{ formData.turnProcessInstanceId ? '查看' : ' ' }}
									</div>
								</JkFormItem>
							</tr>
						</JkForm>
						<h4>成长历程 Growth Process</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<jk-form-item label="工作经历">
											<el-input type="textarea" clearable v-model="formData.workExperience" rows="3"></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<td class="table-cell">
											<div class="static-content-item">异动记录</div>
										</td>
										<td colspan="7">
											<el-input type="textarea" clearable v-model="formData.moveRecord" rows="3"></el-input>
										</td>
									</tr>
								</tbody>
							</table>
						</div>

						<h4>其他附件上传 Other Attachment upload</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<jk-form-item label="附件">
											<XnNewUpload v-model="formData.attachments"></XnNewUpload>
										</jk-form-item>
									</tr>
								</tbody>
							</table>
						</div>
					</el-form>
				</div>
			</div>
		</a-drawer>

		<!-- 入职流程 -->
		<el-dialog v-model="dialogVisible" destroy-on-close width="50%">
			<div style="margin-bottom: 12px">
				查询到有同姓名的入职流程，<br />
				请<span class="text-red-500">仅选择一项</span>对应的流程进行同步！
			</div>
			<el-table :data="tabelList" border :headerCellStyle="{ backgroundColor: '#f5f5f5' }">
				<el-table-column label="选择" width="80" align="center">
					<template #default="scope">
						<el-checkbox v-model="scope.row.checked" @change="handleCheckedChange(scope.row)"> </el-checkbox>
					</template>
				</el-table-column>
				<el-table-column prop="name" label="姓名" width="120"></el-table-column>
				<el-table-column prop="idNumber" label="身份证号"></el-table-column>
				<el-table-column prop="interviewSn" label="入职流程流水号"></el-table-column>
			</el-table>
			<template #footer>
				<div class="dialog-footer" style="text-align: center">
					<el-button type="primary" @click="cancelSelect()">取消</el-button>
					<el-button type="primary" @click="confirmSelect()" style="margin-left: 22px"> 确定 </el-button>
				</div>
			</template>
		</el-dialog>
		<ProcessDetail ref="processDetailRef" />
		<Start ref="StartRef" />
	</div>
</template>

<script setup>
	import { columns, fields } from './constant'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import moment from 'moment'
	import ImgUpload from '@/components/Upload/ImgUpload.vue'
	import tool from '@/utils/tool'
	import { orgAll } from '@/api/webapp'
	import personnelApi from '@/api/hr/personnelApi'
	const NATION = tool.dictList('NATION')
	const GENDER = tool.dictList('GENDER')
	const CULTURE_LEVEL = tool.dictList('CULTURE_LEVEL')
	const INCUMBENT_STATUS = tool.dictList('INCUMBENT_STATUS')
	const formData = ref({
		employNature: '试用'
	})
	const searchKey = reactive({
		type: '',
		sex: '',
		hireDate: '',
		positiveTime: '',
		dept: '',
		duty: '',
		name: ''
	})
	watch(
		() => formData.value.idNumber,
		(newVal, oldVal) => {
			formData.value.birth = ''
			formData.value.age = ''
			nextTick(() => {
				const regex = /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/
				if (!regex.test(newVal)) {
					return // 不是合格的身份证号，不做操作
				}
				const { birthDate, age } = tool.checkIDNumber(formData.value.idNumber)
				formData.value.birth = birthDate
				formData.value.age = age
			})
		},
		{ immediate: true }
	)

	// 部门字典
	const deptDictionary = ref({})
	async function getDeptDictionary() {
		const ret = await orgAll()
		if (ret.code == 200) {
			deptDictionary.value = ret.data
		}
	}

	const classNumFmt = ref(['一', '二', '三'])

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
	provide('childDisabled', actionType)
	const tableList = ref()
	async function getTableList() {
		const ret = await personnelApi.page({
			...searchKey,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.birth = v.birth && moment(v.birth).format('YYYY-MM-DD')

				v.hireDate = v.hireDate && moment(v.hireDate).format('YYYY-MM-DD')
				v.status = v.status == 0 ? '在职' : v.status == 1 ? '离职' : '其他'
				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// -----------------------检索部分结束--------------------------
	// 抽屉部分
	async function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await personnelApi.delete([{ id }])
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
		queryFlag.value = false

		Object.keys(searchKey).forEach((key) => {
			searchKey[key] = ''
		})

		query()
	}
	async function toExcel() {
		const flag = Object.values(searchKey).some((value) => value !== null && value !== undefined && value !== '')
		const tHeader = columns.map((v) => v.title)
		const filterVal = columns.map((v) => v.dataIndex).slice(0, -1)
		let expList, data
		const statusMap = { 0: '在职', 1: '离职', default: '其他' }

		if (flag && queryFlag.value) {
			const ret = await personnelApi.page({ ...searchKey })
			expList = ret.data.records
		} else {
			const ret = await personnelApi.page()
			expList = ret.data.records
		}

		expList.forEach((v) => {
			v.status = statusMap[v.status] || statusMap.default
		})

		data = expList.map((v) => filterVal.map((j) => v[j]))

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
		const ret = await personnelApi.detail({ id })
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
				console.log(formData.value)
				formData.value.image && ImageRef.value.getFileById(formData.value.image)
			})
		}
	}
	const queryFlag = ref(false)
	function query() {
		queryFlag.value = true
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
	// -----------------------流程部分开始--------------------------
	import Start from '@/components/Process/Start.vue'
	import { Swall } from '@/utils/common'
	const StartRef = ref()
	function toTask(row, id) {
		if (id == '1680830209430962177') {
			if (row.status == '在职' && row.employNature == '试用') {
				StartRef.value.toTask(row, id)
			} else {
				Swall('error', '仅试用员工可以发起转正申请!')
			}
		} else {
			if (row.status == '在职') {
				StartRef.value.toTask(row, id)
			} else {
				Swall('error', '仅在职员工可以发起调岗申请!')
			}
		}
	}
	// -----------------------流程部分结束--------------------------
	const drawer = ref(false)
	// 设置文件
	const ImageRef = ref()
	function setImage(obj) {
		formData.value.image = obj
	}
	function add() {
		actionType.value = ''
		drawer.value = true
		resetInfo()
	}

	const phoneRegex = /^1[3456789]\d{9}$/
	//缓存更新
	import { useGlobalStore } from '@/store'
	import { processStatus } from '@/utils/constants'
	const globalStore = useGlobalStore()

	const dialogVisible = ref(false)
	const tabelList = ref([])
	const rowSelected = ref({})
	async function getResumeList() {
		if (!formData.value.name) return Swall('warning', '请先填写员工姓名')
		dialogVisible.value = false
		const ret = await personnelApi.resumeList({
			name: formData.value.name
		})
		if (ret.data?.length) {
			if (ret.data.length == 1) {
				setInfo(ret.data[0])
			} else {
				tabelList.value = ret.data
				dialogVisible.value = true
			}
		} else {
			tabelList.value = []
			Swall('warning', ret.msg)
		}

		console.log('getResumeList', tabelList.value)
	}

	function handleCheckedChange(row) {
		console.log('row', row)
		if (row.checked) {
			tabelList.value.forEach((v) => {
				console.log('equal', v.interviewSn != row.interviewSn)
				if (v.interviewSn != row.interviewSn) {
					v.checked = false
				}
			})

			rowSelected.value = row
		} else {
			rowSelected.value = {}
		}
	}
	function cancelSelect() {
		dialogVisible.value = false
	}

	function confirmSelect() {
		if (rowSelected.value?.name) {
			setInfo(rowSelected.value)
			dialogVisible.value = false
		} else {
			Swall('warning', '请选择一条数据')
		}
	}

	function setInfo(detail) {
		console.log('detail', detail)
		fields.map((v) => {
			formData.value[v] = formData.value[v] || detail[v]
		})
	}

	const rulesDict = {
		name: '姓名',
		deptId: '部门',
		duty: '职务',
		phone: '手机',
		hireDate: '入职日期',
		idNumber: '身份证号',
		positiveTime: '转正时间'
	}
	const rulesFields = ['name', 'deptId', 'duty', 'phone', 'hireDate', 'positiveTime', 'idNumber']
	async function save() {
		for (const v of rulesFields) {
			if (!formData.value[v]) return Swall('error', `${rulesDict[v]}不能为空`)
		}

		console.log('aaa')
		if (!phoneRegex.test(formData.value.phone)) {
			return Swall('error', '请输入正确手机号')
		}

		const ret =
			actionType.value == 'edit' ? await personnelApi.edit(formData.value) : await personnelApi.add(formData.value)
		if (ret.code == 200) {
			Swall('success', '保存成功')
			globalStore.getUserList()
			globalStore.getUserDictionary()
			drawer.value = false
			query()
			resetInfo()
		} else {
			return Swall('error', ret.msg)
		}
	}

	const processDetailRef = ref()
	function toDetail(id) {
		if (id) {
			processDetailRef.value.onOpen({ id })
		} else {
			// ElMessage.warning('该立项为旧数据未经过流程，无详细信息')
		}
	}

	function resetInfo() {
		Object.keys(formData.value).forEach((key) => {
			formData.value[key] = null

			if (key == 'personnelFileTitleList' || key == 'personnelFileRegisterList' || key == 'personnelFileCertList') {
				formData.value[key] = []
			}
			if ((key = 'id')) formData.value[key] = undefined
			if ((key = 'states')) formData.value[key] = '1'
			if ((key = 'employNature')) formData.value[key] = '试用'
		})
		nextTick(() => {
			ImageRef.value.imageUrl = null
		})
	}
	function deptChange(item) {
		nextTick(() => {
			formData.value.dept = item.name
			formData.value.deptId = item.id
		})
	}
	onMounted(() => {
		getDeptDictionary()
		getTableList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';

	.sex {
		:deep() .el-input {
			width: 80px;
		}
	}
</style>
