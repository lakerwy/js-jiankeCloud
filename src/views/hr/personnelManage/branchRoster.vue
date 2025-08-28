<template>
	<div>
		<a-row>
			<a-col :span="5" v-if="hasPerm('BRANCH_EDITE')">
				<a-card class="cardImp" :bordered="false">
					<a-tree
						:defaultExpandAll="true"
						v-if="parList.length > 0"
						:tree-data="parList"
						@select="treeSelect"
						:field-names="treeFieldNames"
					/>
					<a-empty v-else :image="Empty.PRESENTED_IMAGE_SIMPLE" />
				</a-card>
			</a-col>
			<a-col :span="hasPerm('BRANCH_EDITE') ? 19 : 24">
				<el-form :model="form" inline style="margin-bottom: 20px">
					<el-form-item>
						<el-input placeholder="姓名" v-model="searchKey.name"></el-input>
					</el-form-item>

					<el-form-item>
						<el-input placeholder="部门" v-model="searchKey.dept"></el-input>
					</el-form-item>
					<el-form-item>
						<el-input placeholder="职称专业" v-model="searchKey.highTitleProfession"></el-input>
					</el-form-item>
					<el-form-item>
						<el-select v-model="searchKey.hrStatus" placeholder="人员状态" clearable>
							<el-option label="在职" value="0"></el-option>
							<el-option label="离职" value="1"></el-option>
						</el-select>
					</el-form-item>
					<el-form-item>
						<el-button type="primary" @click="query">查询</el-button>
						<el-button @click="reset">重置</el-button>
						<el-button type="primary" @click="add" v-if="hasPerm('BRANCH_EDITE')">新增</el-button>
						<el-button type="primary" plain @click="toExcel">导出Excel</el-button>
					</el-form-item>
				</el-form>
				<el-table
					v-if="hasPerm('BRANCH_EDITE')"
					:data="titleList"
					:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
					max-height="250"
					border
					class="mb-2"
					style="width: 100%; float: right"
					size="small"
				>
					<el-table-column label="类型" prop="type" width="80" align="center"> </el-table-column>
					<el-table-column label="人数分布" lable="type">
						<template #default="scope">
							<el-table
								:headerCellStyle="{ backgroundColor: 'rgb(250,250,250)' }"
								:data="scope.row.total"
								size="small"
								border
							>
								<template v-for="item in Object.keys(scope.row.total[0])">
									<el-table-column
										v-if="['正高级工程师', '高级工程师', '工程师', '助理工程师'].includes(item)"
										:label="item"
										:prop="item"
										align="center"
									>
									</el-table-column>
								</template>
							</el-table>
						</template>
					</el-table-column>
				</el-table>
				<el-table
					:data="tableList"
					border
					:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
					@row-dblclick="(row) => toEdit(row, 'see')"
					class="tableAuto"
					max-height="600"
				>
					<el-table-column v-for="(item, index) in columns" show-overflow-tooltip v-bind="item"> </el-table-column>

					<el-table-column label="审批状态" width="90" fixed="right">
						<template #default="scope">
							<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
								scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
							}}</el-tag>
						</template>
					</el-table-column>
					<el-table-column label="在职状态" prop="hrStatus" width="90" fixed="right">
						<template #default="scope">
							<el-tag :type="scope.row.hrStatus == processStatus.ACTIVE ? 'success' : 'warning'">{{
								scope.row.hrStatus == processStatus.ACTIVE ? '在职' : '离职'
							}}</el-tag>
						</template>
					</el-table-column>
					<el-table-column label="操作" width="140" fixed="right">
						<template #default="scope">
							<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css"
								>查看</el-button
							>
							<el-button
								size="small"
								type="primary"
								@click="del(scope.row.id)"
								class="op_button_css"
								v-if="hasPerm('BRANCH_EDITE')"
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
			/></a-col>
		</a-row>

		<a-drawer v-model:visible="drawer" width="1100" @close="resetInfo" destroy-on-close :closable="false">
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
						v-if="hasPerm('BRANCH_EDITE')"
						@click="actionType = 'edit'"
						v-show="actionType == 'see'"
					>
						编辑</el-button
					>

					<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印</el-button>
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
											<el-input type="text" clearable placeholder="" v-model="formData.fileNo"></el-input>
										</td>
										<td class="table-cell">
											<div class="static-content-item">状态</div>
										</td>
										<td>
											<el-select v-model="formData.hrStatus" placeholder="">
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
											<el-select
												v-model="formData.dept"
												clearable
												placeholder=""
												filterable
												value-key="id"
												@change="setItem"
											>
												<el-option v-for="item in deptList" :key="item.id" :label="item.name" :value="item"></el-option>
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
											<div class="static-content-item">身份证号</div>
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
											<el-input type="text" clearable v-model="formData.age"></el-input>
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
											<div class="static-content-item">社保所在地</div>
										</td>
										<td colspan="7">
											<el-select v-model="formData.insUnit" placeholder="请选择" clearable>
												<el-option v-for="item in insUnitOptions" :label="item.value" :value="item.value"></el-option>
											</el-select>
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
						<h4>职称信息 Professional information</h4>
						<div class="table-container">
							<table class="table-layout">
								<tr>
									<JkFormItem label="职称级别">
										<el-select v-model="formData.highTitleLever" placeholder="请选择" clearable>
											<el-option
												v-for="item in highTitleLeverOptions"
												:label="item.value"
												:value="item.value"
											></el-option>
										</el-select>
									</JkFormItem>
								</tr>
								<tr>
									<td class="table-cell">
										<div class="static-content-item">职称专业</div>
									</td>
									<td colspan="7">
										<el-input clearable v-model="formData.highTitleProfession"></el-input>
									</td>
								</tr>
								<tr>
									<td class="table-cell">
										<div class="static-content-item">执业证书</div>
									</td>
									<td colspan="7">
										<el-input placeholder="执业资格证/注册证" clearable v-model="formData.highTitleNo"></el-input>
									</td>
								</tr>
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
											<div class="static-content-item">转正时间</div>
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

						<JkDynamicTable v-model="formData.subRegisters">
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
									<template v-for="(item, index) in formData.subDegrees">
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
												<el-select v-model="item.degree" placeholder="" filterable>
													<el-option
														v-for="item in CULTURE_LEVEL"
														:key="item.value"
														:label="item.label"
														:value="item.value"
													></el-option>
												</el-select>
											</td>
											<td>
												<el-select v-model="item.degreeClass" placeholder="" filterable>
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
													v-model="item.graduateDate"
													placeholder="选择日期"
													class="time-picker"
													style="width: 100%"
													value-format="YYYY-MM-DD"
												></el-date-picker>
											</td>
											<td>
												<el-input type="text" clearable v-model="item.GraduateSchool"></el-input>
											</td>
											<td>
												<el-input type="text" clearable v-model="item.Major"></el-input>
											</td>
											<td>
												<el-input type="text" clearable v-model="item.Note"></el-input>
											</td>
										</tr>
									</template>
								</tbody>
							</table>
						</div>
						<h4>成长历程 Growth Process</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<tr>
										<JkFormItem label="工作经历">
											<el-input type="textarea" clearable v-model="formData.workExperience" rows="3"></el-input>
										</JkFormItem>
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

						<h4>证书信息 Certificate Information</h4>

						<JkDynamicTable v-model="formData.subCerts">
							<el-table-column label="证书类别">
								<template #default="scope">
									<el-input v-model="scope.row.certType"> </el-input>
								</template>
							</el-table-column>
							<el-table-column label="工种/专业">
								<template #default="scope">
									<el-input v-model="scope.row.major"></el-input>
								</template>
							</el-table-column>
							<el-table-column label="证书号">
								<template #default="scope">
									<el-input v-model="scope.row.certNo"></el-input>
								</template>
							</el-table-column>
							<el-table-column label="印章号">
								<template #default="scope">
									<el-input v-model="scope.row.stampNo"></el-input>
								</template>
							</el-table-column>
							<el-table-column label="有效期至">
								<template #default="scope">
									<el-date-picker
										type="date"
										v-model="scope.row.invalidDate"
										placeholder="选择日期"
										value-format="YYYY-MM-DD"
									></el-date-picker>
								</template>
							</el-table-column>
							<el-table-column label="附件" width="200">
								<template #default="scope">
									<XnNewUpload :limitNumber="1" v-model="scope.row.attachments"></XnNewUpload>
								</template>
							</el-table-column>
						</JkDynamicTable>
						<h4>其他附件上传 Other Attachment upload</h4>
						<div class="table-container">
							<table class="table-layout">
								<tbody>
									<JkFormItem label="附件">
										<XnNewUpload v-model="formData.attachments"></XnNewUpload>
									</JkFormItem>
								</tbody>
							</table>
						</div>
					</el-form>
				</div>
			</div>
		</a-drawer>
	</div>
	<ProcessDetail ref="processDetailRef" />
</template>

<script setup>
	import { message, Empty } from 'ant-design-vue'
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import moment from 'moment'
	import ImgUpload from '@/components/Upload/ImgUpload.vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import tool from '@/utils/tool'
	import { orgAll } from '@/api/webapp'
	import subPersonnelApi from '@/api/hr/subPersonnelApi'
	import { insUnitOptions, highTitleLeverOptions } from '@/views/hr/personnelManage/constant'
	const processDetailRef = ref()
	const NATION = tool.dictList('NATION')
	const GENDER = tool.dictList('GENDER')
	const CULTURE_LEVEL = tool.dictList('CULTURE_LEVEL')
	const INCUMBENT_STATUS = tool.dictList('INCUMBENT_STATUS')
	const formData = ref({
		employNature: '试用',
		subDegrees: [{ degree: '', degreeClass: '', graduateDate: '', GraduateSchool: '', Major: '', Note: '' }, {}, {}]
	})
	const searchKey = reactive({})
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

	const columns = ref([
		{
			label: '姓名',
			prop: 'name'
		},
		{
			label: '入职日期',
			prop: 'hireDate',
			width: '100px'
		},
		{
			label: '部门',
			prop: 'dept'
		},
		{
			label: '身份证号',
			prop: 'idNumber',
			width: '100px'
		},
		{
			label: '性别',
			prop: 'sex'
		},
		{
			label: '年龄',
			prop: 'age'
		},
		{
			label: '最高学历',
			prop: 'highestEducation',
			width: '100px'
		},
		{
			label: '职务',
			prop: 'duty'
		},
		{
			label: '职称级别',
			prop: 'highTitleLever',
			width: '100px'
		},
		{
			label: '职称专业',
			prop: 'highTitleProfession',
			width: '100px'
		},
		{
			label: '执业/资格证',
			prop: 'highTitleNo',
			width: '110px'
		},
		{
			label: '社保所在地',
			prop: 'insUnit',
			width: '100px'
		}
	])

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
	const tableList = ref()
	const titleList = ref()
	const titleOrderBy = ['正高级工程师', '高级工程师', '工程师', '助理工程师']
	async function getTableList() {
		const ret = await subPersonnelApi.page({
			...searchKey,
			size: queryParms.size,
			current: queryParms.page,
			sortField: 'hireDate',
			sortOrder: 'DESCEND'
		})
		const titleResult = await subPersonnelApi.titleTotal({
			deptId: searchKey.deptId
		})

		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => ({
				...v,
				birth: v.birth && moment(v.birth).format('YYYY-MM-DD'),
				duty: v.dutyName ? v.dutyName : v.duty,
				age: v.idNumber ? tool.checkIDNumber(v.idNumber).age : '',
				hireDate: v.hireDate && moment(v.hireDate).format('YYYY-MM-DD')
			}))
			queryParms.total = ret.data.total
		}
		if (titleResult.code == 200) {
			titleResult.data.forEach((item) => {
				let sortedTotal = {}
				// 按照order的顺序遍历，如果存在就放入sortedTotal
				titleOrderBy.forEach((position) => {
					if (item.total[position] !== undefined) {
						sortedTotal[position] = item.total[position]
					}
				})
				// 将原对象的total属性替换为排序后的对象
				item.total = sortedTotal
			})
			titleList.value = titleResult.data.map((v) => ({
				...v,
				total: [v.total]
			}))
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
				const ret = await subPersonnelApi.delete([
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
	function setItem(item) {
		nextTick(() => {
			formData.value.dept = item.name
			formData.value.deptId = item.orgId
		})
	}
	async function toExcel() {
		let expList
		const ret = await subPersonnelApi.page({
			...searchKey,
			sortField: 'hireDate',
			sortOrder: 'DESCEND'
		})
		expList = ret.data.records.map((v) => ({
			...v,
			birth: v.birth && moment(v.birth).format('YYYY-MM-DD'),
			duty: v.dutyName ? v.dutyName : v.duty,
			age: tool.checkIDNumber(v.idNumber).age || '',
			hireDate: v.hireDate && moment(v.hireDate).format('YYYY-MM-DD')
		}))
		const tHeader = []
		const filterVal = []
		let temArr = [...columns.value, { label: '用工性质', prop: 'employNature' }]
		temArr.map((v) => {
			tHeader.push(v.label)
			filterVal.push(v.prop)
		})
		const dictMap = {}
		let data = expList.map((v) => filterVal.map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: tHeader,
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	async function toEdit(row, type) {
		if (row.status == processStatus.COMPLETED) {
			actionType.value = type
			drawer.value = true
			await getDetail(row.id)
		} else {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		}
	}
	async function getDetail(id) {
		const ret = await subPersonnelApi.detail({ id })
		if (ret.code == 200) {
			nextTick(() => {
				formData.value = { ...ret.data }
				formData.value.subDegrees = formData.value.subDegrees.length > 0 ? formData.value.subDegrees : [{}, {}, {}]
				formData.value.image && ImageRef.value.getFileById(formData.value.image)
			})
		}
	}
	const queryFlag = ref(false)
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
	import { Swall } from '@/utils/common'
	import partnerApi from '@/api/info/partnerApi'
	const globalStore = useGlobalStore()
	async function save() {
		try {
			tool.checkRequired(['name', 'deptId', 'duty', 'phone', 'hireDate'], formData.value)
			if (!phoneRegex.test(formData.value.phone)) {
				Swall('error', '请输入正确手机号')
				return
			}

			const ret =
				actionType.value == 'edit'
					? await subPersonnelApi.edit(formData.value)
					: await subPersonnelApi.add(formData.value)
			if (ret.code == 200) {
				Swall('success', '操作成功')
				drawer.value = false
				query()
			} else {
				Swall('error', ret.msg)
				return
			}
		} catch (error) {}
	}

	function resetInfo() {
		Object.keys(formData.value).forEach((key) => {
			formData.value[key] = null
			if (['subTitles', 'subRegisters', 'subCerts'].includes(key)) {
				formData.value[key] = []
			}
			if (key == 'subDegrees') {
				formData.value[key] = [{}, {}, {}]
			}
			if ((key = 'id')) {
				formData.value[key] = undefined
			}
			if ((key = 'states')) {
				formData.value[key] = '1'
			}
			if ((key = 'employNature')) {
				formData.value[key] = '试用'
			}
		})
		nextTick(() => {
			ImageRef.value.imageUrl = null
		})
	}
	const parList = ref([])
	function convertArrayToTreeData(arr) {
		const result = []
		const regionMap = {}
		let idCounter = 0
		arr.forEach((item) => {
			const { region } = item
			if (!regionMap[region]) {
				regionMap[region] = {
					name: region + '区域',
					id: idCounter,
					children: []
				}
				idCounter++
			}
			regionMap[region].children.push({
				id: idCounter,
				...item
			})
			idCounter++
		})
		for (const region in regionMap) {
			result.push(regionMap[region])
		}
		return result
	}
	const deptList = ref()
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			deptList.value = ret.data.records
			parList.value = convertArrayToTreeData(
				ret.data.records.filter((v) => v.partnerType == '分公司（注册）' || v.partnerType == '分公司')
			)
		}
	}

	const treeFieldNames = { children: 'children', title: 'name', key: 'idCounter' }
	// 点击树查询
	const treeSelect = (selectedKeys, e) => {
		searchKey.deptId = e.node.orgId || '0'
		query()
	}

	onMounted(async () => {
		await getPartnerList()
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
