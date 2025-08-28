<template>
	<div class="app-container style-fmt">
		<!-- 合同部分 -->
		<div>
			<el-form :model="form" inline @submit.native.prevent label-width="auto" label-position="left">
				<el-form-item label="关键词">
					<el-input v-model="form.searchKey" style="width: 500px" placeholder="多个合同关键词用空格分开"></el-input>
				</el-form-item>
				<el-form-item>
					<el-button type="info" @click="isAdvanced = !isAdvanced">高级搜索</el-button>
					<el-button type="primary" @click="query">查询</el-button>
					<el-button type="primary" @click="add" v-if="hasPerm('DETAIL_EDITE') && hasPerm('HETONG_EDITE')"
						>新增</el-button
					>
					<el-button type="primary" plain @click="toExcel" :loading="toExcelLoding">导出Excel</el-button>
					<el-button @click="reset">重置</el-button>
				</el-form-item>
				<div class="advanced" v-if="isAdvanced">
					<el-form-item label="合同签订人">
						<el-input v-model="form.register" placeholder=""></el-input>
					</el-form-item>
					<el-form-item label="项目负责人">
						<el-input v-model="form.projectLeader" placeholder=""></el-input>
					</el-form-item>
					<el-form-item label="责任部门">
						<el-input v-model="form.companyOrDepartment" placeholder=""></el-input>
					</el-form-item>
					<el-form-item label="项目开拓部门">
						<el-input v-model="form.manageDept" placeholder=""></el-input>
					</el-form-item>
					<br />
					<el-form-item label="类别(旧)">
						<el-select style="width: 89%" value-key="" placeholder="" clearable filterable v-model="form.secondLevel">
							<el-option
								v-for="(item, index) in projectOptionsOld"
								:key="index"
								:label="item.label"
								:value="item.label"
							></el-option>
						</el-select>
					</el-form-item>
					<el-form-item label="行业分类">
						<el-cascader
							clearable
							style="width: 100%"
							:props="{ value: 'name', label: 'name' }"
							v-model="form.industryClassification"
							:options="industryOtions"
						/>
					</el-form-item>

					<br />

					<el-form-item label="责任人">
						<el-input v-model="form.owner" placeholder=""></el-input>
					</el-form-item>
					<el-form-item label="投资规模">
						<el-input v-model="form.investScale" placeholder=""></el-input>
					</el-form-item>
					<el-form-item label="项目规模描述">
						<el-input v-model="form.description" placeholder=""></el-input>
					</el-form-item>
					<el-form-item label="合同相对方">
						<el-input v-model="form.counterparty" placeholder=""></el-input>
					</el-form-item>
					<br />

					<el-form-item v-for="v in hasArray" :label="v.label" :key="v.value">
						<el-select v-model="form[v.value]" placeholder="" clearable>
							<el-option
								v-for="item in hasOptions"
								:key="item.value"
								:label="item.label"
								:value="item.value"
							></el-option>
						</el-select>
					</el-form-item>

					<br />
					<el-form-item label="盖章日期">
						<el-date-picker
							v-model="timeRange"
							type="daterange"
							range-separator="-"
							start-placeholder="开始日期"
							end-placeholder="结束日期"
						></el-date-picker>
					</el-form-item>
					<el-form-item label="项目类型">
						<el-select
							style="width: 89%"
							value-key=""
							placeholder=""
							clearable
							filterable
							v-model="form.bizProjectType"
						>
							<el-option
								v-for="(item, index) in projectOptions"
								:key="index"
								:label="item.label"
								:value="item.label"
							></el-option>
						</el-select>
					</el-form-item>
				</div>
			</el-form>

			<el-table
				:data="tableList"
				border
				@sort-change="
					(column) => {
						setSortObj(column)
					}
				"
				:headerCellStyle="{ backgroundColor: '#f5f5f5' }"
				@row-click="(row) => getViewTable(row)"
				table-layout="auto"
				class="tableAuto"
				@row-dblclick="(row) => toEdit(row, 'see')"
			>
				<el-table-column fixed label="合同编号" prop="contractNo" width="140"></el-table-column>
				<el-table-column label="合同名称" prop="projectName" width="250" show-overflow-tooltip></el-table-column>
				<el-table-column
					label="行业分类"
					prop="industryClassification"
					width="200"
					show-overflow-tooltip
				></el-table-column>
				<el-table-column label="项目类型" prop="bizProjectType" width="100" show-overflow-tooltip></el-table-column>
				<el-table-column label="类别(旧)" prop="secondLevel" width="100"></el-table-column>
				<el-table-column label="建科所占金额(元)" prop="contractAmount" width="160" sortable="custom"></el-table-column>
				<el-table-column label="合同相对方" prop="counterparty" width="250" show-overflow-tooltip></el-table-column>
				<el-table-column label="责任部门" prop="companyOrDepartment" width="100"></el-table-column>
				<el-table-column label="责任人" prop="owner" show-overflow-tooltip></el-table-column>
				<el-table-column label="合同盖章日期" prop="sealDate" width="120"></el-table-column>
				<el-table-column label="归档日期" prop="filingDate" width="100"></el-table-column>
				<!-- <el-table-column label="项目状态" prop="htstatus" width="100"></el-table-column> -->
				<el-table-column label="审批状态" fixed="right">
					<template #default="scope">
						<el-tag :type="scope.row.status == processStatus.COMPLETED ? 'success' : 'warning'">{{
							scope.row.status == processStatus.COMPLETED ? '已办结' : '审核中'
						}}</el-tag>
					</template>
				</el-table-column>
				<el-table-column fixed="right" label="操作" width="190">
					<template #default="scope">
						<el-button
							size="small"
							type="primary"
							@click="getParametersView(scope.row)"
							v-if="hasPerm('DETAIL_EDITE') && hasPerm('HETONG_EDITE') && scope.row.status == processStatus.COMPLETED"
							class="op_button_css"
						>
							参数录入
						</el-button>
						<el-button size="small" type="primary" @click="toEdit(scope.row, 'see')" class="op_button_css">
							查看
						</el-button>

						<el-button
							size="small"
							type="primary"
							@click="del(scope.row.id)"
							class="op_button_css"
							v-if="hasPerm('DETAIL_EDITE') && hasPerm('HETONG_EDITE') && scope.row.status == processStatus.COMPLETED"
						>
							删除
						</el-button>
					</template>
				</el-table-column>
			</el-table>
			<div id="printArea">
				<el-form size="large">
					<JkForm>
						<tr>
							<JkFormItem label="合同总额合计" labelWidth="200">
								<jk-inputmoney v-model="formData.sumAmountTotal" numberDisabled />
							</JkFormItem>
						</tr>
						<tr>
							<JkFormItem label="建科所占合同总额合计">
								<jk-inputmoney v-model="formData.contractAmountTotal" numberDisabled />
							</JkFormItem>
						</tr>
					</JkForm>
				</el-form>
			</div>

			<el-pagination
				:total="queryParms.total"
				:page-size="queryParms.size"
				:current-page="queryParms.page"
				layout="total, prev, pager, jumper, next, sizes"
				@size-change="sizeChange"
				@current-change="pageChange"
			/>

			<!-- 收入合同详情 -->
			<a-drawer
				v-model:visible="drawer"
				:with-header="false"
				width="1100"
				@close="resetArgInfo"
				:destroyOnClose="true"
				:closable="false"
			>
				<div style="padding: 10px 0 0 25px">
					<div>
						<el-button type="primary" class="el-icon-circle-check" @click="save" v-if="actionType !== 'see'">
							保存
						</el-button>
						<el-button type="warning" @click="actionType = 'see'" v-if="actionType !== 'see' && actionType !== ''">
							取消
						</el-button>
						<el-button
							type="primary"
							class="el-icon-circle-check"
							@click="changeAct()"
							v-show="actionType == 'see'"
							v-if="hasPerm('HETONG_EDITE')"
						>
							编辑
						</el-button>
						<el-button type="primary" class="el-icon-printer" v-print="'#printArea'"> 打印 </el-button>
					</div>
					<div id="printArea" class="printArea" style="width: 999px">
						<div flex="main:justify">
							<h2>收入合同详情</h2>
							<div>
								<p style="margin-top: 25px">合同编号： {{ argInfo.contractNo || '--' }}</p>
							</div>
						</div>
						<div class="arg-line"></div>

						<h4>基本信息 Basic Information</h4>
						<el-form :disabled="checkPermissions(actionType)" size="large">
							<div class="table-container" style="border-top: 1px solid #a52a2a">
								<table class="table-layout">
									<tbody>
										<tr>
											<td class="table-cell">
												<div class="static-content-item required">合同名称</div>
											</td>
											<td colspan="7">
												<el-input clearable v-model="argInfo.projectName"></el-input>
											</td>
										</tr>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">甲方</div>
											</td>
											<td colspan="7">
												<el-input type="text" clearable v-model="argInfo.counterparty"></el-input>
											</td>
										</tr>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">乙方</div>
											</td>
											<td colspan="7">
												<el-input type="text" clearable v-model="argInfo.secondparty"></el-input>
											</td>
										</tr>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">行业分类</div>
											</td>
											<td colspan="7">
												<el-input
													disabled
													type="text"
													clearable
													v-model="projectInfo.industryClassification"
												></el-input>
											</td>
										</tr>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">项目类型</div>
											</td>
											<td colspan="7">
												<el-input disabled type="text" clearable v-model="projectInfo.type"></el-input>
											</td>
										</tr>

										<tr>
											<td class="table-cell">
												<div class="static-content-item">责任单位</div>
											</td>
											<td>
												<el-autocomplete
													value-key="id"
													placeholder=""
													:fetch-suggestions="fetchSuggestions"
													clearable
													v-model="argInfo.companyOrDepartment"
													@select="setItems"
												>
													<template #default="{ item }">
														<div>{{ item.name }}</div>
													</template>
												</el-autocomplete>
											</td>
											<td class="table-cell">
												<div class="static-content-item">单位负责人</div>
											</td>
											<td>
												<el-input placeholder="" v-model="argInfo.owner"></el-input>
											</td>
											<td class="table-cell">
												<div class="static-content-item">合同签订人</div>
											</td>
											<td colspan="3">
												<template v-if="argInfo.register && !Array.isArray(argInfo.register)">
													<el-input v-model="argInfo.register"></el-input>
												</template>
												<template v-else>
													<JkUserSelect v-model="argInfo.register"></JkUserSelect>
												</template>
											</td>
										</tr>

										<tr>
											<td class="table-cell">
												<div class="static-content-item">建科所占金额</div>
											</td>
											<td>
												<a-input-number
													clearable
													placeholder="请填写"
													:controls="false"
													addon-after="元"
													:bordered="false"
													:disabled="actionType == 'see'"
													v-model:value="argInfo.contractAmount"
												/>
											</td>

											<td class="table-cell">
												<div class="static-content-item">合同类型</div>
											</td>
											<td>
												<el-select v-model="argInfo.contractType" placeholder="请选择">
													<el-option value="固定总价合同"></el-option>
													<el-option value="固定单价合同"></el-option>
												</el-select>
											</td>

											<td class="table-cell">
												<div class="static-content-item">质量保证金</div>
											</td>
											<td colspan="3">
												<a-input-number
													clearable
													placeholder="请填写"
													:controls="false"
													addon-after="元"
													:bordered="false"
													:disabled="actionType == 'see'"
													v-model:value="argInfo.qualityBondAmount"
												/>
											</td>
										</tr>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">合同总额</div>
											</td>
											<td colspan="7">
												<a-input-number
													clearable
													placeholder="请填写"
													:controls="false"
													addon-after="元"
													:bordered="false"
													:disabled="actionType == 'see'"
													v-model:value="argInfo.sumAmount"
												/>
											</td>
										</tr>

										<tr>
											<td class="table-cell">
												<div class="static-content-item">合同盖章日期</div>
											</td>
											<td>
												<el-date-picker
													class="time-picker"
													type="date"
													v-model="argInfo.sealDate"
													placeholder="选择日期"
													format="YYYY-MM-DD"
													style="width: 100%"
													size="default"
													value-format="YYYY-MM-DD HH:mm:ss"
												></el-date-picker>
											</td>

											<td class="table-cell">
												<div class="static-content-item">归档日期</div>
											</td>
											<td>
												<el-date-picker
													type="date"
													class="time-picker"
													v-model="argInfo.filingDate"
													placeholder="选择日期"
													style="width: 100%"
													size="default"
													format="YYYY-MM-DD"
													value-format="YYYY-MM-DD HH:mm:ss"
												></el-date-picker>
											</td>

											<td class="table-cell">
												<div class="static-content-item">是否归档</div>
											</td>
											<td>
												<el-select value-key="" placeholder="" clearable filterable v-model="argInfo.isFiling">
													<el-option
														v-for="(item, index) in isFileOptions"
														:key="index"
														:label="item.label"
														:value="item.label"
													></el-option>
												</el-select>
											</td>

											<td class="table-cell">
												<div class="static-content-item">合同生效日期</div>
											</td>
											<td>
												<el-date-picker
													type="date"
													class="time-picker"
													v-model="argInfo.effectiveDate"
													placeholder="选择日期"
													style="width: 100%"
													size="default"
													format="YYYY-MM-DD"
													value-format="YYYY-MM-DD"
												></el-date-picker>
											</td>
										</tr>

										<tr>
											<td class="table-cell">
												<div class="static-content-item">项目备忘日期</div>
											</td>
											<td>
												<el-date-picker
													type="date"
													class="time-picker"
													v-model="argInfo.memoDate"
													placeholder="选择日期"
													style="width: 100%"
													size="default"
													format="YYYY-MM-DD"
													value-format="YYYY-MM-DD HH:mm:ss"
												></el-date-picker>
											</td>
											<td class="table-cell">
												<div class="static-content-item">委托书日期</div>
											</td>
											<td>
												<el-date-picker
													type="date"
													class="time-picker"
													v-model="argInfo.designDate"
													placeholder="选择日期"
													style="width: 100%"
													size="default"
													format="YYYY-MM-DD"
													value-format="YYYY-MM-DD HH:mm:ss"
												></el-date-picker>
											</td>
											<td class="table-cell">
												<div class="static-content-item">投资规模</div>
											</td>
											<td>
												<el-input placeholder="" v-model="argInfo.investScale"
													><template #append> 万元 </template></el-input
												>
											</td>
											<td class="table-cell">
												<div class="static-content-item">项目负责人</div>
											</td>
											<td>
												<el-input placeholder="" v-model="argInfo.projectLeader"></el-input>
											</td>
										</tr>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">项目规模描述</div>
											</td>
											<td colspan="7">
												<el-input
													placeholder=""
													v-model="argInfo.description"
													type="textarea"
													:rows="6"
													resize="none"
												></el-input>
											</td>
										</tr>
									</tbody>
								</table>
							</div>
							<h4>关联立项信息 Related Project Information</h4>
							<el-form size="large">
								<jk-form style="border-top: 1px solid #a52a2a">
									<tr>
										<jk-form-item label="立项名称" colspan="4">
											<el-input disabled type="text" clearable v-model="projectInfo.name"></el-input>
										</jk-form-item>
										<jk-form-item label="项目编号" colspan="2">
											<el-input disabled type="text" clearable v-model="projectInfo.sn"></el-input>
										</jk-form-item>
									</tr>

									<tr>
										<jk-form-item label="行业分类" colspan="7">
											<el-input disabled type="text" clearable v-model="projectInfo.industryClassification"></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="项目类型" colspan="7">
											<el-input disabled type="text" clearable v-model="projectInfo.type"></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="项目开拓部门" colspan="7">
											<el-input disabled type="text" clearable v-model="projectInfo.manageDept"></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="是否联合体">
											<el-input disabled type="text" clearable v-model="projectInfo.isConsortium"></el-input>
										</jk-form-item>
										<jk-form-item label="是否EPC">
											<el-input disabled type="text" clearable v-model="projectInfo.isEpc"></el-input>
										</jk-form-item>
										<jk-form-item label="是否牵头">
											<el-input disabled type="text" clearable v-model="projectInfo.isLead"></el-input>
										</jk-form-item>
										<jk-form-item label="是否EPC+F">
											<el-input disabled type="text" clearable v-model="projectInfo.isEpcf"></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="建设地点" colspan="7">
											<el-input disabled type="text" clearable v-model="projectInfo.location"></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="所属大区" colspan="7">
											<el-input disabled type="text" clearable v-model="projectInfo.region"></el-input>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="相关附件" colspan="7">
											<el-form :disabled="true">
												<XnNewUpload
													:disabled="true"
													v-model="projectInfo.attachment"
													ref="XnNewUploadRef"
												></XnNewUpload>
											</el-form>
										</jk-form-item>
									</tr>
									<tr>
										<jk-form-item label="项目承接备忘录审批信息" colspan="7">
											<div class="h-[40px] leading-10 text-blue-400 cursor-pointer">
												<template v-for="(item, index) in prjMouList" :key="index">
													<span class="ml-3" v-if="item.sn" @click="toSeal(item.processInstanceId)">
														{{ item.sn }}
													</span>
												</template>
											</div>
										</jk-form-item>
									</tr>
								</jk-form></el-form
							>
							<h4>附件信息 Attachment information{{ argInfo.id }}</h4>

							<div class="table-container" style="border-top: 1px solid #a52a2a">
								<el-form :disabled="actionType == 'see'">
									<table class="table-layout">
										<tbody>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">合同扫描件</div>
												</td>
												<td colspan="7">
													<XnNewUpload :key="argInfo.id" downloadAll v-model="argInfo.attachments"></XnNewUpload>
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">中标通知书</div>
												</td>
												<td colspan="7">
													<XnNewUpload :key="`${argInfo.id}a`" v-model="argInfo.bidAttaches"></XnNewUpload>
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">图审合格证</div>
												</td>
												<td colspan="7">
													<XnNewUpload :key="`${argInfo.id}b`" v-model="argInfo.certificate"></XnNewUpload>
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">竣工资料</div>
												</td>
												<td colspan="7">
													<XnNewUpload :key="`${argInfo.id}c`" v-model="argInfo.compleData"></XnNewUpload>
												</td>
											</tr>
										</tbody>
									</table>
								</el-form>
							</div>

							<h4>状态信息 Status information</h4>
							<div class="table-container" style="border-top: 1px solid #a52a2a">
								<table class="table-layout">
									<tbody>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">项目状态</div>
											</td>
											<td>
												<el-select
													value-key=""
													placeholder=""
													clearable
													filterable
													v-model="argInfo.htstatus"
													style="width: 100%"
												>
													<el-option
														v-for="(item, index) in statusOptions"
														:key="index"
														:label="item.label"
														:value="item.label"
													></el-option>
												</el-select>
											</td>
										</tr>
									</tbody>
								</table>
							</div>

							<h4>财务信息 Financial information</h4>
							<div class="table-container" style="border-top: 1px solid #a52a2a">
								<table class="table-layout">
									<tbody>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">核定应收金额</div>
											</td>
											<td>
												<el-input type="text" clearable v-model="argInfo.shouldAmount"></el-input>
											</td>
											<td class="table-cell">
												<div class="static-content-item">已收金额</div>
											</td>
											<td>
												<el-input type="text" clearable v-model="argInfo.haveAmount"></el-input>
											</td>
											<td class="table-cell">
												<div class="static-content-item">未收金额</div>
											</td>
											<td>
												<el-input
													disabled
													type="text"
													clearable
													:value="argInfo.shouldAmount - argInfo.haveAmount || null"
												></el-input>
											</td>
										</tr>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">已开票金额</div>
											</td>
											<td>
												<el-input type="text" clearable v-model="argInfo.invoiceAmount"></el-input>
											</td>
											<td class="table-cell">
												<div class="static-content-item">未开票金额</div>
											</td>
											<td>
												<el-input
													type="text"
													clearable
													disabled
													:value="argInfo.shouldAmount - argInfo.invoiceAmount || null"
												></el-input>
											</td>
											<td class="table-cell">
												<div class="static-content-item">管理费</div>
											</td>
											<td>
												<el-input type="text" clearable v-model="argInfo.manageFee"></el-input>
											</td>
										</tr>
									</tbody>
								</table>
							</div>
							<h4>归档信息 Other information</h4>
							<div class="table-container" style="border-top: 1px solid #a52a2a">
								<table class="table-layout">
									<tbody>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">原件份数</div>
											</td>
											<td>
												<el-input type="text" clearable v-model="argInfo.copys"></el-input>
											</td>
											<td class="table-cell">
												<div class="static-content-item">页次</div>
											</td>
											<td>
												<el-input type="text" clearable v-model="argInfo.page"></el-input>
											</td>
											<td class="table-cell">
												<div class="static-content-item">原件存放位置</div>
											</td>
											<td>
												<el-input type="text" clearable v-model="argInfo.location"></el-input>
											</td>
										</tr>
										<tr>
											<td class="table-cell">
												<div class="static-content-item">备注</div>
											</td>
											<td colspan="7">
												<el-input type="textarea" rows="3" clearable v-model="argInfo.note"></el-input>
											</td>
										</tr>

										<tr>
											<td class="table-cell">
												<div class="static-content-item">其他附件</div>
											</td>
											<td colspan="7">
												<XnNewUpload :key="`${argInfo.id}qt`" v-model="argInfo.attachmentsNote"></XnNewUpload>
											</td>
										</tr>
									</tbody>
								</table>
							</div>
						</el-form>
					</div>
				</div>
				<ProcessDetail ref="prjMouProcessRef" />
			</a-drawer>

			<!-- 参数录入 -->
			<parametersView ref="parametersViewRef" @toSuccess="query"></parametersView>
		</div>
		<!-- 分栏部分 -->
		<el-tabs v-model="activeName" class="demo-tabs" style="margin-top: 50px">
			<el-tab-pane name="1" label="分包信息"><subView ref="subViewRef"></subView></el-tab-pane>
			<el-tab-pane name="2" label="合同收款信息"><cashView ref="cashViewRef"></cashView></el-tab-pane>
			<el-tab-pane name="3" label="开票信息"><invoicingView ref="invoicingViewRef"></invoicingView></el-tab-pane>
			<el-tab-pane name="4" label="用印信息"><sealView ref="sealViewRef"></sealView></el-tab-pane>
			<el-tab-pane name="5" label="分包拨付情况"><bfView ref="bfViewRef"></bfView></el-tab-pane>
		</el-tabs>
		<ProcessDetail ref="processDetailRef" />
	</div>
</template>

<script setup>
	import ProcessDetail from '@/views/flw/process/processDetail.vue'
	import hetongApi from '@/api/crm/hetongApi'
	import { userAll } from '@/api/webapp'
	import partnerApi from '@/api/info/partnerApi'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import { onMounted } from 'vue'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import {
		statusFmt,
		isFileOptions,
		projectOptions as projectOptionsOld,
		statusOptions,
		powerOptions
	} from '@/utils/argConstants'
	import _ from 'lodash'
	import moment from 'moment'
	import Swal from 'sweetalert'
	import { timeFmt } from '@/utils'
	import parametersView from './parametersView.vue'
	import subView from './subView.vue'
	import cashView from './cashView.vue'
	import invoicingView from './invoicingView.vue'
	import sealView from './sealView.vue'
	import bfView from './bfView.vue'
	import { Swall } from '@/utils/common'
	import { processStatus } from '@/utils/constants'
	import projectApi from '@/api/info/projectApi'
	import { htObj, hasArray, hasOptions } from './constant'
	import tool from '@/utils/tool'

	const projectOptions = tool.dictList('PROJECTTYPE')
	const industryOtions = tool.dictTypeList('INDUSTRY')
	const processDetailRef = ref()
	const isAdvanced = ref(false)
	const activeName = ref('1')
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})

	const form = ref({
		searchKey: '',
		bizProjectType: '',
		companyOrDepartment: '',
		owner: '',
		investScale: '',
		description: '',
		counterparty: '',
		checkList: []
	})
	const tableList = ref()
	const formData = ref({})
	const actionType = ref()

	const drawer = ref(false)

	const timeRange = ref([])
	const sortObj = ref({
		sortField: '',
		sortOrder: ''
	})
	function setSortObj(column) {
		sortObj.value.sortField = column?.prop
		sortObj.value.sortOrder = column?.order == 'descending' ? 'DESCEND' : 'ASCEND'
		getTableList()
	}
	const getTableList = async () => {
		const params = { ...form.value }
		params.industryClassification =
			form.value.industryClassification && form.value.industryClassification.length > 0
				? form.value.industryClassification.join(',')
				: ''
		const ret = await hetongApi.limitPage({
			...params,
			sortField: sortObj.value.sortField,
			sortOrder: sortObj.value.sortOrder,
			startSealDate: timeFmt(timeRange.value && timeRange.value[0]),
			endSealDate: timeFmt(timeRange.value && timeRange.value[1]),
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.sealDate = v.sealDate && moment(v.sealDate).format('YYYY-MM-DD')
				v.filingDate = v.filingDate && moment(v.filingDate).format('YYYY-MM-DD')

				v.sealProcessInstanceIdArr = v.sealProcessInstanceId ? v.sealProcessInstanceId.split(',') : []
				return v
			})
			queryParms.total = ret.data.total
		}
	}

	// 统计
	const getStatistic = async () => {
		const params = { ...form.value }
		params.industryClassification =
			form.value.industryClassification && form.value.industryClassification.length > 0
				? form.value.industryClassification.join(',')
				: ''
		const ret = await hetongApi.statistic({
			...params,
			sortField: sortObj.value.sortField,
			sortOrder: sortObj.value.sortOrder,
			startSealDate: timeFmt(timeRange.value && timeRange.value[0]),
			endSealDate: timeFmt(timeRange.value && timeRange.value[1]),
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			formData.value = ret.data
		} else {
			console.log(ret.msg)
			// Swall('error', ret.msg)
		}
	}

	// 参数录入
	const parametersViewRef = ref()
	function getParametersView(row) {
		parametersViewRef.value.addPar(row)
	}

	// 获取分包列表开始
	const subViewRef = ref()
	const cashViewRef = ref()
	const invoicingViewRef = ref()
	const sealViewRef = ref()
	const bfViewRef = ref()
	function getViewTable(row) {
		nextTick(() => {
			subViewRef.value.getViewTable(row.contractNo, false)
			cashViewRef.value.getViewTable(row.contractNo)
			invoicingViewRef.value.getViewTable(row.contractNo)
			sealViewRef.value.getViewTable(row)
			bfViewRef.value.getViewTable(row.id)
		})
	}
	// 获取分包列表结束
	function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await hetongApi.delete([{ id }])
				if (ret.code == 200) {
					Swal({
						icon: 'success',
						text: '操作成功',
						button: false,
						timer: 1000
					})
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
			bizProjectType: '',
			companyOrDepartment: '',
			owner: '',
			investScale: '',
			description: '',
			counterparty: ''
		}
		timeRange.value = []
		query()
	}
	const toExcelLoding = ref(false)
	const toExcel = async () => {
		toExcelLoding.value = true
		let expList
		const params = { ...form.value }
		params.industryClassification =
			form.value.industryClassification && form.value.industryClassification.length > 0
				? form.value.industryClassification.join(',')
				: ''
		const ret = await hetongApi.limitPage({
			...params,
			sortField: sortObj.value.sortField,
			sortOrder: sortObj.value.sortOrder,
			startSealDate: timeFmt(timeRange.value && timeRange.value[0]),
			endSealDate: timeFmt(timeRange.value && timeRange.value[1])
		})
		if (ret.code == 200) {
			toExcelLoding.value = false
			expList = ret.data.records.map((v) => {
				v.sealDate = v.sealDate && moment(v.sealDate).format('YYYY-MM-DD')
				v.filingDate = v.filingDate && moment(v.filingDate).format('YYYY-MM-DD')
				v.isConsortium = v.isConsortium == 1 ? '是' : '否'
				v.isEpc = v.isEpc == 1 ? '是' : '否'
				v.register = tool.serializeOrDeserialize(v.register, false)
				v.register = Array.isArray(v.register) ? v.register.map((v) => v.name).join(',') : v.register
				return v
			})
		}

		const dictMap = {}
		const data = expList.map((v) => Object.keys(htObj).map((j) => (dictMap[j] ? dictMap[j](v, j, v[j]) : v[j])))
		export_json_to_excel({
			header: Object.values(htObj),
			data,
			filename: `Excel-${moment().format('YYYYMMDD')}`
		})
	}
	async function toEdit(row, type) {
		if (row.status == processStatus.COMPLETED) {
			actionType.value = type
			drawer.value = true
			await getHetong(row.id)
		} else {
			processDetailRef.value.onOpen({ id: row.processInstanceId })
		}
	}
	// 查看用印
	const prjMouProcessRef = ref()
	async function toSeal(processInstanceId) {
		prjMouProcessRef.value.onOpen({ id: processInstanceId })
	}
	function query() {
		queryParms.page = 1
		getTableList()
		getStatistic()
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
	//新增部分
	const parList = ref([])
	const argInfo = ref({
		sealDate: null,
		filingDate: null,
		isFiling: '否',
		memoDate: null,
		designDate: null
	})
	watch(
		() => argInfo.value.filingDate,
		(newVal, oldVal) => {
			nextTick(() => {
				argInfo.value.isFiling = newVal ? '是' : '否'
			})
		},
		{
			deep: true
		}
	)

	function fetchSuggestions(queryString, callback) {
		let filteredList = parList.value.filter((item) => {
			return item.name.toLowerCase().indexOf(queryString.toLowerCase()) > -1
		})
		callback(filteredList)
	}

	const save = async () => {
		if (actionType.value !== 'edit') {
			argInfo.value.contractNo = 'HT'
		}
		if (!argInfo.value.projectName) {
			Swall('error', '请补全必填信息')
			return
		}
		let params = {
			...argInfo.value
		}
		if (Array.isArray(params.register)) {
			params.registerIds = argInfo.value.register.map((v) => v.id).join(',')
			params.register = JSON.stringify(argInfo.value.register)
		}
		const ret = actionType.value == 'edit' ? await hetongApi.edit(params) : await hetongApi.add(params)
		if (ret.code == 200) {
			Swall('success', '保存成功')
			getTableList()
			drawer.value = false
			actionType.value = 'see'
		}
	}
	function setItems(item) {
		argInfo.value.companyOrDepartment = item.name
		argInfo.value.partnerType = item.partnerType
		argInfo.value.partnerId = item.id
		argInfo.value.owner = item.contact
	}
	const projectInfo = ref({})
	async function getHetong(id) {
		const ret = await hetongApi.detail({ id })
		if (ret.code == 200) {
			argInfo.value = tool.serializeOrDeserialize({ ...ret.data }, false)
			console.log('argInfo.value', argInfo.value)
			if (argInfo.value.bizProjectId) {
				const res = await projectApi.detail({ id: argInfo.value.bizProjectId })
				if (res.code == 200) {
					projectInfo.value = { ...res.data }
					Object.keys(projectInfo.value).forEach((key) => {
						if (['isConsortium', 'isEpc', 'isLead', 'isEpcf'].includes(key)) {
							projectInfo.value[key] = projectInfo.value[key] == 1 ? '是' : '否'
						}
					})
					setPrjMouSn(id)
				}
			}
		}
	}
	import prjMouApi from '@/api/info/prjMouApi'
	const prjMouList = ref([])
	async function setPrjMouSn(id) {
		let res = await prjMouApi.getListById({
			hetongId: id
		})
		if (res.code == 200 && res.data.length) {
			prjMouList.value = res.data
		}
	}
	async function getPartnerList() {
		const ret = await partnerApi.page()
		if (ret.code == 200) {
			parList.value = ret.data.records
		}
	}
	function add() {
		resetArgInfo()
		actionType.value = ''
		drawer.value = true
	}

	function changeAct() {
		actionType.value = 'edit'
	}
	function resetArgInfo() {
		argInfo.value = {
			sealDate: null,
			filingDate: null,
			isFiling: '否',
			memoDate: null,
			designDate: null
		}
		projectInfo.value = {}
	}

	function checkPermissions(actionType) {
		if (actionType == 'see') {
			return true
		} else {
			if (hasPerm('DETAIL_EDITE')) {
				return false
			} else {
				return true
			}
		}
	}
	onMounted(async () => {
		query()

		await getPartnerList()
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	@import '@/style/printClass.scss';

	#printArea {
		padding-bottom: 20px;
	}

	:deep()#printArea .table-container table.table-layout {
		max-width: 1700px;
	}

	.time-picker {
		:deep(.el-input--default > .el-input__inner) {
			height: 36px !important;
			line-height: 36px !important;
		}
		:deep(.el-input--default .el-input__icon) {
			line-height: 22px;
			margin-top: 2px;
		}
	}
</style>
