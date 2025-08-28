<template>
	<div class="hezuoContainer app-container style-fmt fomt">
		<!-- 抽屉 start -->
		<el-drawer title="企业信息详情" v-model="visible" size="1100" class="infoDrawer" direction="rtl">
			<el-tabs type="border-card">
				<el-tab-pane label="基本信息">
					<div class="rowTitle">
						<span>基本信息</span>
						<el-button v-if="!edit" type="primary" class="btnSave" @click="clickEdit">编辑</el-button>
						<el-button v-if="edit" type="warning" class="btnSave" @click="clickCancel"> 取消 </el-button>
						<el-button v-if="edit" type="primary" class="btnSave" @click="saveClick"> 保存基本信息 </el-button>
					</div>
					<div>
						<div id="printArea" style="width: 999px">
							<el-form :disabled="!edit" class="formView" ref="formDetail" :model="detail" :rules="formRules">
								<div class="table-container">
									<table class="table-layout">
										<tbody>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">企业名称</div>
												</td>
												<td colspan="1">
													<el-input v-model="detail.enterpriseName" clearable />
												</td>
												<td class="table-cell">
													<div class="static-content-item">建科联系人</div>
												</td>
												<td colspan="1">
													<el-input v-model="detail.jkContactor" clearable />
												</td>
												<td class="table-cell">
													<div class="static-content-item">部门</div>
												</td>
												<td colspan="1">
													<el-input v-model="detail.jkDept" clearable />
												</td>
												<td class="table-cell">
													<div class="static-content-item">联系方式</div>
												</td>
												<td colspan="1">
													<el-input v-model="detail.phone" clearable />
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">企业地址</div>
												</td>
												<td colspan="3">
													<el-input v-model="detail.address" clearable />
												</td>
												<td class="table-cell">
													<div class="static-content-item">组织机构代码</div>
												</td>
												<td colspan="4">
													<el-input v-model="detail.orgCode" disabled clearable />
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">所属行业门类</div>
												</td>
												<td colspan="1">
													<el-select v-model="detail.industryCategory" placeholder="请选择" @change="getIndustry()">
														<el-option
															v-for="item in industryOtions"
															:key="item.id"
															:label="item.name"
															:value="item.name"
														/>
													</el-select>
												</td>
												<td class="table-cell">
													<div class="static-content-item">所属行业大类</div>
												</td>
												<td colspan="1">
													<el-select v-model="detail.subCategory" placeholder="请选择">
														<el-option v-for="item in industry" :key="item.id" :label="item.name" :value="item.name" />
													</el-select>
												</td>

												<td class="table-cell">
													<div class="static-content-item">关系类型</div>
												</td>
												<td colspan="1">
	
													<el-tooltip
														class="box-item"
														effect="dark"
														:content="
															detail.relationType == '1'
																? '一般合作伙伴'
																: detail.relationType == '2'
																? '重要合作伙伴'
																: '战略合作伙伴'
														"
														placement="top-start"
													>
														<el-rate v-model="detail.relationType" :max="3" />
													</el-tooltip>
												</td>
												<td class="table-cell">
													<div class="static-content-item">与我司是否合作</div>
												</td>
												<td colspan="1">
													<el-input v-model="detail.isHz" clearable />
												</td>
											</tr>
											<tr>
												<td class="table-cell">
													<div class="static-content-item">主要特色</div>
												</td>
												<td colspan="3">
													<el-input v-model="detail.mainFeatures" clearable />
												</td>

												<td class="table-cell" style="height: 50px">
													<div class="static-content-item">与我司互补说明</div>
												</td>
												<td colspan="3">
													<el-input v-model="detail.explainMemo" clearable />
												</td>
											</tr>

											<tr>
												<td class="table-cell" style="height: 60px">
													<div class="static-content-item">备注</div>
												</td>
												<td colspan="7">
													<el-input v-model="detail.memo" clearable />
												</td>
											</tr>
										</tbody>
									</table>
								</div>
							</el-form>
						</div>
					</div>
					<div class="container">
						<!-- 联系人信息 -->
						<div class="infoRight">
							<div style="width: 1000px">
								<div class="rowTitle">
									<span style="margin-right: 12px">联系人信息</span>

									<el-button @click="clickLinkAdd" type="primary" :disabled="!edit">
										<PlusOutlined />
									</el-button>
								</div>
								<div id="printArea">
									<div class="table-container">
										<table class="table-layout">
											<tbody>
												<tr v-if="detail.linkMans.length > 0">
													<td class="table-cell">姓名</td>
													<td class="table-cell">性别</td>
													<td class="table-cell">职务</td>
													<td class="table-cell">生日</td>
													<td class="table-cell">联系方式</td>
													<td class="table-cell">操作</td>
												</tr>
												<tr v-for="item in detail.linkMans">
													<td><el-input v-model="item.name" :disabled="!edit" /></td>
													<td><el-input v-model="item.sex" :disabled="!edit" /></td>
													<td><el-input v-model="item.duty" :disabled="!edit" /></td>
													<td>
														<el-date-picker
															v-model="item.birthday"
															value-format="YYYY-MM-DD hh:mm:ss"
															type="date"
															:disabled="!edit"
														></el-date-picker>
													</td>
													<td><el-input v-model="item.phone" :disabled="!edit" /></td>
													<td>
														<!-- <el-button
															class="el-icon-delete iconAction"
															@click="clickDel(item.name, 'link')"
															:disabled="!edit"
															><DeleteOutlined
														/></el-button> -->
														<el-icon
															style="width: 100%"
															:class="edit ? '' : 'disabled'"
															@click="clickDel(item.name, 'link', edit)"
														>
															<DeleteOutlined />
														</el-icon>
													</td>
												</tr>
											</tbody>
										</table>
									</div>
								</div>
							</div>
						</div>
					</div>
				</el-tab-pane>

				<el-tab-pane label="拜访记录" v-if="actionType != 'add'">
					<!-- 拜访记录 -->
					<div class="rowTitle">
						<span style="margin-right: 12px">拜访记录</span>
						<!-- <span class="el-icon-plus" @click="clickRecord" style="cursor: pointer"></span> -->
						<a-button @click="clickRecord">
							<PlusOutlined />
						</a-button>
					</div>

					<!-- 添加拜访记录 -->
					<div class="recordAdd" v-if="recordAddStatus">
						<div id="printArea">
							<el-form ref="formRecord" :model="record">
								<div class="table-container">
									<table class="table-layout">
										<tbody>
											<tr>
												<td class="table-cell">拜访人</td>
												<td colspan="2">
													<el-select
														v-model="record.visitor"
														placeholder=""
														clearable
														filterable
														value-key="id"
														style="width: 100%"
														:disabled="!editRecord"
													>
														<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item.name">
														</el-option>
													</el-select>
												</td>
												<td class="table-cell">随行人员</td>
												<td colspan="1">
													<el-input v-model="record.retinue" clearable :disabled="!editRecord" />
												</td>
											</tr>
											<tr>
												<td>拜访纪要</td>
												<td colspan="2">
													<el-input type="textarea" v-model="record.summary" clearable :disabled="!editRecord" />
												</td>
												<td class="table-cell">拜访日期</td>
												<td colspan="1">
													<el-date-picker
														v-model="record.visitorTime"
														:disabled="!editRecord"
														value-format="YYYY-MM-DD HH:mm:ss"
														type="datetime"
														placeholder="选择日期"
													></el-date-picker>
												</td>
											</tr>
										</tbody>
									</table>
									<div style="margin-top: 20px; padding-left: 15px">
										<el-button type="warning" @click="cancelVisitRecord">取消</el-button>
										<el-button type="primary" class="btnSave" @click="addRecord"> 保存拜访记录 </el-button>
									</div>
								</div>
							</el-form>
						</div>
					</div>

					<!-- 拜访记录列表 -->
					<div class="recordList">
						<div class="itemRecord">
							<div v-for="record in detail.records" :key="record.id" class="record">
								<div class="rowItem">
									<div class="itemOne">
										<div class="eleTitle">拜访日期</div>
										<div class="eleContent">
											<el-date-picker
												v-model="record.visitorTime"
												value-format="YYYY-MM-DD HH:mm:ss"
												type="datetime"
												:disabled="recordRowid != record.id"
											></el-date-picker>
										</div>
									</div>
									<!-- 修改、删除拜访记录 -->
									<div class="itemOne itemSub" style="margin-left: 22px; float: right">
										<div>
											<span class="el-icon-delete iconAction" @click="clickDel(record.id, 'record')"
												><DeleteOutlined
											/></span>
											<span
												class="el-icon-delete iconAction"
												@click="editRecords(record.id)"
												v-if="!editRecord || recordRowid != record.id"
											>
												<FormOutlined />
											</span>
											<span
												class="el-icon-delete iconAction"
												@click="saveRecord(record)"
												v-if="editRecord && recordRowid == record.id"
											>
												<CheckOutlined />
											</span>
										</div>
									</div>
								</div>
								<div class="rowItem">
									<div class="itemOne itemSub">
										<div class="eleTitle">拜访人</div>
										<div class="eleContent">
											<el-select
												v-model="record.visitor"
												placeholder=""
												clearable
												filterable
												value-key="id"
												style="width: 100%"
												:disabled="recordRowid != record.id"
											>
												<el-option v-for="item in allUserList" :key="item.id" :label="item.name" :value="item.id">
												</el-option>
											</el-select>
										</div>
									</div>
								</div>
								<div class="rowItem">
									<div class="eleTitle">随行人员</div>
									<div class="eleContent">
										<el-input v-model="record.retinue" clearable :disabled="recordRowid != record.id" />
									</div>
								</div>
								<div class="rowItem">
									<div class="itemOne" style="width: 100%">
										<div class="eleTitle">拜访纪要</div>
										<div class="eleContent">
											<el-input
												type="textarea"
												v-model="record.summary"
												clearable
												:disabled="recordRowid != record.id"
											/>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</el-tab-pane>
			</el-tabs>
			<div class="infoMore"></div>
		</el-drawer>
		<!-- 抽屉 end -->

		<!-------------------------- 列表页 ------------------->
		<div class="content">
			<div class="left">
				<el-tree
					:data="industryOtions"
					node-key="id"
					:expand-on-click-node="false"
					@node-click="handleNodeClick"
					:props="props"
				>
					<template #default="{ node, data }">
						<span class="custom-tree-node">
							<span>{{ node.label }}</span>
						</span>
					</template>
				</el-tree>
			</div>
			<div class="tableBox">
				<el-form inline size="default">
					<div class="header">
						<div style="display: inline-block; margin-top: 0px">
							<el-select v-model="serchWord" @change="changeWord">
								<el-option
									v-for="item in searchOptions"
									:key="item.name"
									:label="item.label"
									:value="item.value"
								></el-option>
							</el-select>
						</div>

						<el-input
							v-model="keywords"
							@change="changeWord()"
							@clear="keywordsClear()"
							placeholder="请输入关键词"
						></el-input>

						<el-button type="primary" @click="doSearch">搜索</el-button>
						<el-button @click="keywordsClear">重置</el-button>

						<el-button @click="clickAdd" type="primary">新增</el-button>
					</div>
				</el-form>

				<el-table
					ref="selection"
					class="hezuoTable"
					style="width: 96%"
					border
					highlight-current-row
					:data="tableData"
					@size-change="handleSizeChange"
					@row-dblclick="(row) => getDetail(row.id)"
					:cell-class-name="addClass"
				>
					<el-table-column fixed label="所属行业分类" prop="industryCategory" width="180" />
					<el-table-column label="所属行业大类" prop="subCategory" width="180" />
					<el-table-column label="企业名称" prop="enterpriseName" width="180" />
					<el-table-column label="组织机构代码" prop="orgCode" width="100" />
					<el-table-column label="企业地址" prop="address" width="200" />
					<el-table-column label="关系类型" prop="relationType" width="100">
						<template #default="scope">
							<el-tooltip
								class="box-item"
								effect="dark"
								:content="
									scope.row.relationType == '1'
										? '一般合作伙伴'
										: scope.row.relationType == '2'
										? '重要合作伙伴'
										: scope.row.relationType == '3'
										? '战略合作伙伴'
										: '无'
								"
								placement="top-start"
							>
								<el-rate v-model="scope.row.relationType" :max="3" disabled />
							</el-tooltip>
						</template>
					</el-table-column>
					<el-table-column label="建科联系人" prop="jkContactor" width="80" />
					<el-table-column label="部门" prop="jkDept" width="100" />
					<el-table-column label="联系方式" prop="phone" width="110" />

					<el-table-column label="主要特色" prop="mainFeatures" width="240" />
					<el-table-column label="与我司互补性说明" prop="explainMemo" width="100" />
					<el-table-column label="是否与我司有合作" prop="isHz" />

					<el-table-column label="操作" prop="Operation" width="140" fixed="right">
						<template #default="scope">
							<el-button
								size="small"
								type="primary"
								@click="getDetail(scope.row.id, 'view')"
								class="op_button_css"
								style="margin-right: 16px"
							>
								查看
							</el-button>

							<!-- <el-button
                size="small"
                type="warning"
                @click="getDetail(scope.row.id, 'edit')"
                class="op_button_css"
                >编辑</el-button
              > -->

							<el-button size="small" type="primary" @click="handleDelete(scope.row.id)" class="op_button_css">
								删除
							</el-button>
						</template>
					</el-table-column>
				</el-table>

				<!-- 分页 -->
				<el-pagination
					style="margin-bottom: 50px"
					background
					layout="total, prev, pager, next , sizes"
					:current-page="queryParms.page"
					:page-sizes="[10, 20, 50, 100]"
					:total="queryParms.total"
					@size-change="handleSizeChange"
					@current-change="handleCurrentChange"
				/>
			</div>
		</div>
	</div>
</template>

<script setup>
	import { Swall } from '@/utils/common'
	import { GetDictByType } from '@/api/jianli'
	import ctmList from '@/api/yun/hezuo1'
	import { provinceAndCityData, codeToText } from 'element-china-area-data'
	import moment from 'moment'
	import tool from '@/utils/tool'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Plus } from '@element-plus/icons-vue'
	import { ref, watch } from 'vue'
	const industryOtions = tool.dictTypeList('INDUSTRY')
	console.log('industryOtions', industryOtions)
	const allUserList = tool.data.get('allUserList')
	const userDictionary = tool.data.get('userDictionary')
	const allDictionary = tool.data.get('allDictionary')
	const UserId = ref(0)
	const visible = ref(false)
	const edit = ref(false)
	const actionType = ref('edit')

	const detail = ref({
		linkMans: [{ libraryId: 1 }]
	})

	const typeArray = ref([])
	const serchWord = ref()
	const editRecord = ref(false)
	const props = {
		label: 'name'
	}
	const searchOptions = [
		{
			value: 'enterpriseName',
			label: '企业名称'
		},
		{
			value: 'jkContactor',
			label: '建科联系人'
		},
		{
			value: 'relationType',
			label: '关系类型(1为一般，2为重要，3为战略)'
		}
	]
	const serchWords = reactive({
		enterpriseName: '',
		jkContactor: '',
		relationType: ''
	})
	function changeWord() {
		switch (serchWord.value) {
			case 'enterpriseName':
				serchWords.enterpriseName = keywords.value
				serchWords.jkContactor = ''
				serchWords.relationType = ''
				break
			case 'jkContactor':
				serchWords.enterpriseName = ''
				serchWords.jkContactor = keywords.value
				serchWords.relationType = ''
				break
			case 'relationType':
				serchWords.enterpriseName = ''
				serchWords.jkContactor = ''
				serchWords.relationType = keywords.value
				break
		}
	}

	const optionsArea = provinceAndCityData
	const optionsLevel = ref([
		{ id: '1', value: '一般合作伙伴' },
		{ id: '2', value: '重要合作伙伴' },
		{ id: '3', value: '战略合作伙伴' }
	])
	const optionsArr = ref({
		1: '一般合作伙伴',
		2: '重要合作伙伴',
		3: '战略合作伙伴'
	})

	const arrNature = ref({
		1: '国企',
		2: '民企',
		3: '事业单位',
		4: '政府',
		5: '协会'
	})
	const optionsFirst = ref([
		{ id: '1', value: '经营类' },
		{ id: '2', value: '投融资类' },
		{ id: '3', value: '公共关系类' },
		{ id: '4', value: '技术合作类' }
	])
	const optionsSecond = ref({
		1: [
			{ id: '11', value: '客户' },
			{ id: '12', value: '供应商' },
			{ id: '13', value: '招投标伙伴' }
		],
		2: [
			{ id: '21', value: '银行' },
			{ id: '22', value: '风投公司' },
			{ id: '23', value: '投资型集团' }
		],
		3: [
			{ id: '31', value: '政府' },
			{ id: '32', value: '协会组织' }
		],
		4: [
			{ id: '41', value: '数字化合作伙伴' },
			{ id: '42', value: '技术合作类' }
		]
	})
	const currentSecond = ref([])
	const handleNodeClick = (data) => {
		if (data.children) {
			industryKey.industryCategory = data.name
			industryKey.subCategory = ''
		} else {
			industryKey.subCategory = data.name
			industryKey.industryCategory = ''
		}
		getList()
	}

	// 联系人
	const linkMans = ref([])
	const linkAddStatus = ref(false)
	const linkRowid = ref(0)
	const linkMan = ref({
		ctmLibraryId: 0,
		name: '',
		sex: '',
		job: '',
		birthDay: '',
		mobile: ''
	})
	const linkManArr = ref([])
	// 拜访记录
	const userList = ref([])
	const recordsList = ref([])
	const recordAddStatus = ref(false)
	const recordRowid = ref(0)
	const visitorSelected = ref('')
	const record = ref({})
	const formRules = {
		ctmName: [{ message: '请填写企业名称', trigger: 'blur' }],
		mainLinkMan: [{ message: '请填写建科联系人', trigger: 'blur' }],
		relationLevel: [{ message: '请选择关系类型', trigger: 'blur' }],
		tradeType: [{ message: '请选择行业', trigger: 'blur' }],
		firstType: [{ message: '请选择一级分类', trigger: 'blur' }],
		secondType: [{ message: '请选择二级分类', trigger: 'blur' }],
		nature: [{ message: '请选择企业性质', trigger: 'blur' }]
	}
	const recordRules = {
		visitor: [{ message: '请选择拜访人', trigger: 'blur' }],
		visitorTime: [{ message: '请选择日期', trigger: 'blur' }],
		memo: [{ message: '请填写拜访纪要', trigger: 'blur' }]
	}
	const linkRules = {
		name: [{ message: '请填写联系人姓名', trigger: 'blur' }],
		mobile: [{ message: '请填写手机号', trigger: 'blur' }]
	}
	const hangyeDict = ref([])
	const tableData = ref([])
	const keyArr = ref([])
	const keywords = ref('')
	const queryParms = reactive({
		size: 10,
		page: 1,
		total: 0
	})
	const industryKey = reactive({
		industryCategory: '',
		subCategory: ''
	})
	onBeforeMount(() => {
		const userdataInfo = tool.data.get('USER_INFO')
		UserId.value = userdataInfo.id
		getHangyeDict()
	})
	onMounted(() => {
		nextTick(async () => {
			getList()
		})
	})
	// 细分行业字典
	async function getHangyeDict() {
		const ret = await GetDictByType({ type: 4 })
		if (ret.code === 200) {
			hangyeDict.value = ret.data
		}
	}
	async function getList() {
		// 获取列
		// 查询

		const ret = await ctmList.page({
			size: queryParms.size,
			current: queryParms.page,
			// searchKey: keywords.value,
			enterpriseName: serchWords.enterpriseName,
			jkContactor: serchWords.jkContactor,
			relationType: serchWords.relationType,
			industryCategory: industryKey.industryCategory,
			subCategory: industryKey.subCategory
		})
		if (ret.code === 200) {
			tableData.value = ret.data.records.map((v) => {
				v.relationType = Number(v.relationType)
				return v
			})

			queryParms.total = ret.data.total
		} else {
			ElMessage.error(res.data.message)
		}
	}
	const industry = ref()
	function getIndustry() {
		let perIns = detail.value.industryCategory

		if (perIns) {
			let perIns1 = industryOtions.filter((e) => e.name == perIns)

			industry.value = perIns1[0].children
		}
	}

	function handleCurrentChange(e) {
		queryParms.page = e
		getList()
	}
	// 修改分页大小
	function handleSizeChange(val) {
		queryParms.size = val
		getList()
	}
	function areaChange(val) {}
	function addClass({ row, column, rowIndex, columnIndex }) {
		if (columnIndex === 9) {
			return 'qualificationClass' // 修改的样式
		}
	}

	async function getDetail(id, type = 'view') {
		actionType.value = 'edit'
		edit.value = false
		const ret = await ctmList.detail({ id: id })

		if (ret.code === 200) {
			visible.value = true
			detail.value = ret.data
			detail.value.relationType = Number(detail.value.relationType)

			getIndustry()
			// 拜访记录
		} else {
			Swall('error', ret.data.message)
			return
		}
	}

	// 查询
	function doSearch() {
		getList()
	}

	function keywordsClear() {
		keywords.value = ''
		serchWord.value = ''
		industryKey.industryCategory = null
		industryKey.subCategory = null
		serchWords.enterpriseName = null
		serchWords.jkContactor = null
		serchWords.relationType = null
		getList()
	}

	// 新增
	function clickAdd() {
		detail.value = {
			linkMans: []
		}
		visible.value = true
		edit.value = true
		actionType.value = 'add'
		recordsList.value = []
		getList()
	}

	//编辑基本信息
	function clickEdit() {
		edit.value = true
		actionType.value = 'edit'
	}

	// 联系人操作
	async function saveLinkMans(scope) {
		const perdata = actionType.value == 'edit' ? await ctmList.edit(detail.value) : await ctmList.add(detail.value)
		getDetail(detail.value.id)
		linkRowid.value = 0
		linkAddStatus.value = false
	}
	function clickLinkCancel() {
		linkAddStatus.value = false

		linkRowid.value = 0
		// detail.value.linkMans = detail.value.linkMans.filter((item) => item.id > 0)

		let perdata = detail.value.linkMans.filter((item) => item.id > 0)

		detail.value.linkMans = perdata
	}
	function clickLinkAdd() {
		linkAddStatus.value = true
		detail.value.linkMans.unshift({})
	}
	function clickLinkEdit(row) {
		linkRowid.value = row.libraryId
	}
	async function handleDelete(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const res = await ctmList.delete([{ id }])
				if (res.code == 200) {
					ElMessage.success('成功')
					getList()
				}
			})
			.catch((error) => {})
	}

	// 新增拜访记录
	function clickRecord() {
		recordAddStatus.value = true
		recordRowid.value = 0
		visitorSelected.value = ''
		editRecord.value = true
	}
	// 取消拜访记录
	function cancelVisitRecord() {
		recordAddStatus.value = false
	}
	function clickCancel() {
		edit.value = false
	}

	async function saveClick() {
		edit.value = false
		linkAddStatus.value = false
		const perData = actionType.value == 'edit' ? await ctmList.edit(detail.value) : await ctmList.add(detail.value)

		if (perData.code == 200) {
			visible.value = false
			getList()
		}
	}
	async function clickDel(id, type, edit) {
		console.log(edit)
		if (!edit) {
			return
		}
		await ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				let ret
				if (type == 'record') {
					ret = await ctmList.deleteIns([
						{
							id
						}
					])
					editRecord.value = false
				}
				if (type === 'link') {
					const perdata = detail.value.linkMans.filter((e) => e.name != id)

					detail.value.linkMans = perdata
					ret = await ctmList.edit(detail.value)
				}

				if (ret.code === 200) {
					Swall('success', '操作成功')
					getDetail(detail.value.id)
				} else {
					Swall('error', ret.data.message)
				}
			})
			.catch((error) => {
				ElMessage.warning('已取消操作')
			})
	}
	//拜访记录
	// 添加拜访记录
	async function addRecord() {
		// record.value.visitorTime = moment(record.value.visitorTime).format('YYYY-MM-DD HH:mm:ss ')

		let perData = Object.assign({}, { libraryId: `${detail.value.id}` }, record.value)

		const ret = await ctmList.addIns(perData)

		recordAddStatus.value = false
		getDetail(detail.value.id)
	}

	async function saveRecord(data) {
		// data = data.map((e) => {
		// 	e.visitorTime = e.visitorTime && moment(e.visitorTime).format('')
		// })

		const ret = await ctmList.editIns(data)
		recordRowid.value = 0
		editRecord.value = false
	}
	function editRecords(id) {
		editRecord.value = true
		recordRowid.value = id
	}
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	:deep().qualificationClass {
		.cell {
			white-space: pre-wrap !important;
		}
	}

	.content {
		display: flex;
		.left {
			margin-top: 30px;
			width: 20%;
			align-items: center;
		}
		.tableBox {
			width: 80%;
			.header {
				margin-bottom: 10px;
			}
		}
	}

	.rowTitle {
		padding-left: 20px;
		margin-bottom: 10px;
		:deep() .el-button {
			margin-left: 20px;
		}
	}
	.itemRecord {
		font-size: 14px;
		.rowItem {
			.eleTitle {
				width: 80px;
				color: #666666;
				white-space: nowrap;
			}
			.eleContent {
				width: 80%;
				word-break: break-word;
				word-wrap: break-word;
				white-space: pre-wrap;
				letter-spacing: 1px;
			}
			.itemOne {
				display: -webkit-box;
			}
			.itemSub {
				width: 48%;
			}
		}
	}
	.itemRecord {
		.rowItem {
			margin-top: 12px;
		}

		.eleTitle {
			height: 20px;
			line-height: 32px;
			padding-left: 8px;
		}

		.eleContent {
			line-height: 20px;
		}
	}

	.rowItem {
		display: flex;
		.el-form-item {
			display: flex;
		}

		.record {
			padding-bottom: 12px;
			border-bottom: 1px grey dashed;
		}

		.iconAction {
			font-size: 20px;
			margin-left: 12px;
			cursor: pointer;
		}
		.iconAction :hover {
			color: var(--primary-color);
		}
		.recordAdd {
			border-bottom: 1px grey solid;
			padding-bottom: 10px;
		}
	}

	.header {
		display: flex;
		:deep() .el-input:first-child {
			width: 100px;
		}
		:deep() .el-input:nth-child(2) {
			width: 300px;
		}
		:deep().el-button {
			margin-left: 20px;
		}
	}
	.disabled {
		color: #c0c4cc;
	}
</style>
