<template>
	<div style="display: flex; justify-content: center">
		<div id="printArea" style="width: 999px">
			<div flex="main:justify">
				<h2>外访登记单</h2>
				<!-- <div>
							<p style="margin-top: 25px">流水号 {{ formData.sn || '--' }}</p>
						</div> -->
			</div>
			<div class="pra-line"></div>

			<el-form ref="vForm" label-position="top" label-width="80px" size="large" :disabled="isDisabled">
				<h4>设置审核人 (默认为部门负责人，可手动修改为直属上级)</h4>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell requiredFixed" style="width: 130px">
									<div class="static-content-item">审核人</div>
								</td>
								<td colspan="7">
									<el-select filterable v-model="formData.reviewedUserId" placeholder="">
										<el-option
											v-for="item in userDictionary"
											:key="item.id"
											:label="item.name + '—' + item.firstOrgName"
											:value="item.id"
										></el-option>
									</el-select>
								</td>
							</tr>
						</tbody>
					</table>
				</div>

				<h4>出行计划 Go Information</h4>
				<!-- rowspan="1" colspan="1" -->
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell requiredFixed" style="width: 130px">
									<div class="static-content-item">外访目的</div>
								</td>
								<td colspan="7">
									<el-input placeholder="明确本次出访目的" v-model="formData.purpose"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">出访人员</div>
								</td>
								<td colspan="7">
									<!-- <el-input placeholder="列出公司出访人员名单" v-model="formData.person"></el-input> -->
									<JkUserSelect v-model="formData.person"></JkUserSelect>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">外访单位及<br />主要领导情况</div>
								</td>
								<td colspan="7">
									<!-- 外访单位业务范围、资质、业绩、经营模式等其他应说明的情况；\n主要领导工作经历、曾任职务、就读院校等其他应说明的情况； -->
									<el-input
										rows="4"
										type="textarea"
										clearable
										v-model="formData.unit"
										:placeholder="`请填写外访单位名称，主要领导职务等其他应说明的情况`"
									></el-input>
								</td>
							</tr>

							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">出访地点</div>
								</td>
								<td colspan="7">
									<el-input clearable v-model="formData.tripLocation"></el-input>
								</td>
								<!-- <td class="table-cell">
									<div class="static-content-item">出差人员</div>
								</td>
								<td colspan="3">
									<el-input clearable v-model="formData.tripPerson"></el-input>
								</td> -->
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">出发时间</div>
								</td>
								<td colspan="3">
									<el-date-picker
										class="time-picker"
										type="date"
										v-model="formData.goTime"
										placeholder="选择日期"
										style="width: 100%"
										value-format="YYYY-MM-DD"
									></el-date-picker>
								</td>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">出发地点</div>
								</td>
								<td colspan="3">
									<el-input clearable v-model="formData.goLocation"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">交通工具（市内）</div>
								</td>
								<td colspan="3">
									<el-input clearable v-model="formData.cityVehicle"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">交通工具（市外）</div>
								</td>
								<td colspan="3">
									<el-input clearable v-model="formData.tripVehicle"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">航班号/车次</div>
								</td>
								<td>
									<el-input clearable v-model="formData.goNo"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">飞机/火车(起始时间)</div>
								</td>
								<td>
									<el-input clearable v-model="formData.goStart"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">抵达目的地交通</div>
								</td>
								<td>
									<el-input clearable v-model="formData.arriveVehicle"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">入住酒店(房型、数量)</div>
								</td>
								<td>
									<el-input clearable v-model="formData.goHotel"></el-input>
								</td>
							</tr>
							<!-- <tr>
								<td class="table-cell">
									<div class="static-content-item">当地天气及气温</div>
								</td>
								<td colspan="7">
									<el-input clearable v-model="formData.goWeather"></el-input>
								</td>
							</tr> -->
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">外访工作任务</div>
								</td>
								<td colspan="7">
									<el-input rows="3" type="textarea" clearable v-model="formData.goMemo"></el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>

				<div flex="main:justify">
					<h4>计划路线表 Allocation Details</h4>
					<p>
						<el-button type="primary" size="default" @click="addParamList"> 添加 </el-button>
					</p>
				</div>
				<div class="table-container">
					<table
						class="table-layout"
						v-for="(item, index) in formData.paramList"
						:key="index"
						style="position: relative; margin-bottom: 5px"
					>
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">计划时间</div>
								</td>
								<td>
									<el-date-picker
										class="time-picker"
										type="date"
										v-model="item.planDate"
										placeholder="选择日期"
										style="width: 100%"
										value-format="YYYY-MM-DD"
									></el-date-picker>
								</td>
								<td class="table-cell">
									<div class="static-content-item">拜访单位</div>
								</td>
								<td>
									<el-input placeholder="" v-model="item.visitUnit"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">主题</div>
								</td>
								<td>
									<el-input placeholder="" v-model="item.theme"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">主要人员</div>
								</td>
								<td>
									<el-input placeholder="" v-model="item.mainPerson"></el-input>
								</td>
								<div class="delIcon">
									<delete-outlined v-if="!isDisabled" @click="delParamList(index)" />
								</div>
							</tr>
						</tbody>
					</table>
				</div>

				<div flex="main:justify">
					<h4>出差物料领用单 Allocation Details</h4>
					<p>
						<el-button type="primary" size="default" @click="addMaterialList"> 添加 </el-button>
					</p>
				</div>
				<div class="mt-1 mb-1 text-red-500">如需使用宣传片，请联系企划部</div>
				<div class="table-container">
					<table class="table-layout" style="position: relative">
						<tbody>
							<tr>
								<td class="table-cell" style="width: 50px; line-height: 32px">
									<div class="static-content-item">序号</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">领用人</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">录音笔</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">翻页笔</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">文件夹</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">宣传册</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">宣传片</div>
								</td>
								<td class="table-cell">
									<div class="static-content-item">伴手礼</div>
								</td>
								<td class="table-cell" colspan="2">
									<div class="static-content-item">其他</div>
								</td>
							</tr>
							<tr v-for="(item, index) in formData.materialList" :key="index">
								<td style="text-align: center">{{ index + 1 }}</td>
								<td>
									<el-input placeholder="" v-model="item.recipient"></el-input>
								</td>
								<td>
									<el-input placeholder="" v-model="item.recorder"></el-input>
								</td>
								<td>
									<el-input placeholder="" v-model="item.pen"></el-input>
								</td>
								<td>
									<el-input placeholder="" v-model="item.folder"></el-input>
								</td>
								<td>
									<el-input placeholder="" v-model="item.brochure"></el-input>
								</td>
								<td>
									<el-input placeholder="" v-model="item.promo"></el-input>
								</td>
								<td>
									<el-input placeholder="" v-model="item.souvenir"></el-input>
								</td>
								<td>
									<el-input placeholder="" v-model="item.other"></el-input>
								</td>

								<div class="delIcon">
									<delete-outlined v-if="!isDisabled" @click="delMaterialList(index)" />
								</div>
							</tr>
						</tbody>
					</table>
				</div>
				<h4>返程计划 Back Information</h4>
				<div class="mt-1 mb-1 text-red-500">返程出发时间不明确，可先选择预估时间</div>
				<div class="table-container">
					<table class="table-layout">
						<tbody>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">出发地点</div>
								</td>
								<td colspan="3">
									<el-input placeholder="" v-model="formData.backLocation"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">返程人员</div>
								</td>
								<td colspan="3">
									<el-input placeholder="" v-model="formData.backPerson"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell requiredFixed">
									<div class="static-content-item">出发时间</div>
								</td>
								<td colspan="3">
									<el-date-picker
										class="time-picker"
										type="date"
										v-model="formData.backTime"
										placeholder="选择日期"
										style="width: 100%"
										value-format="YYYY-MM-DD"
									></el-date-picker>
								</td>
								<td class="table-cell">
									<div class="static-content-item">外访地接送人及电话</div>
								</td>
								<td colspan="3">
									<el-input placeholder="" v-model="formData.pickPerson"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">接送交通工具及车牌号</div>
								</td>
								<td colspan="3">
									<el-input placeholder="" v-model="formData.pickVehicle"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">返程乘坐交通工具</div>
								</td>
								<td colspan="3">
									<el-input placeholder="" v-model="formData.backVehicle"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">航班号/车次</div>
								</td>
								<td colspan="3">
									<el-input placeholder="" v-model="formData.backNo"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">飞机/火车(起始时间)</div>
								</td>
								<td colspan="3">
									<el-input placeholder="" v-model="formData.backStart"></el-input>
								</td>
							</tr>
							<tr>
								<td class="table-cell">
									<div class="static-content-item">返程后接送人及电话</div>
								</td>
								<td colspan="3">
									<el-input placeholder="" v-model="formData.backPickPerson"></el-input>
								</td>
								<td class="table-cell">
									<div class="static-content-item">返程后接送车牌号</div>
								</td>
								<td colspan="3">
									<el-input placeholder="" v-model="formData.backPickVehicle"></el-input>
								</td>
							</tr>
							<!-- <tr>
								<td class="table-cell">
									<div class="static-content-item">当地天气及气温</div>
								</td>
								<td colspan="7">
									<el-input placeholder="" v-model="formData.backWeather"></el-input>
								</td>
							</tr> -->
							<tr>
								<td class="table-cell">
									<div class="static-content-item">备注</div>
								</td>
								<td colspan="7">
									<el-input rows="3" type="textarea" clearable v-model="formData.backMemo"></el-input>
								</td>
							</tr>
						</tbody>
					</table>
				</div>
			</el-form>
		</div>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import SnowflakeId from 'snowflake-id'
	import visitApi from '@/api/info/visitApi'
	import { ElMessageBox, ElMessage } from 'element-plus'
	import processApi from '@/api/flw/processApi'
	import { processCopy } from '@/utils/index'
	const snowflake = new SnowflakeId({
		mid: 42,
		offset: (2019 - 1970) * 31536000 * 1000
	})
	// 用户字典
	const userInfo = ref()
	userInfo.value = tool.data.get('USER_INFO')

	const userDictionary = ref(tool.data.get('userDictionary'))
	// ------------------------------------------------------业务固定模板开始-------------------------------------------------------
	const formRef = ref()
	const formData = ref({
		paramList: [
			{
				planDate: '',
				visitUnit: '',
				theme: '',
				mainPerson: '',
				type: ''
			}
		],
		materialList: [
			{
				recipient: '',
				recorder: '',
				pen: '',
				folder: '',
				brochure: '',
				souvenir: '',
				other: ''
			}
		]
	})

	// ------------------------------------------------------业务固定模板结束-------------------------------------------------------
	// ------------------------------------------------------流程固定模板开始-------------------------------------------------------
	const props = defineProps({
		value: {
			type: Object,
			default: () => {}
		},
		disabled: {
			type: Boolean,
			default: () => false
		},
		buttonInfo: {
			type: Array,
			default: () => []
		},
		rowData: {
			type: Object,
			default: () => {}
		}
	})

	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)
	const Upload = ref()
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				formData.value = { ...newVal }
				console.log('formData.value', formData.value)
				if (formData.value.person && typeof formData.value.person == 'string') {
					formData.value.person = JSON.parse(formData.value.person)
				}
			}
		},
		{ immediate: true }
	)
	function addParamList() {
		nextTick(() => {
			formData.value.paramList.push({
				id: snowflake.generate(),
				planDate: '',
				visitUnit: '',
				theme: '',
				mainPerson: '',
				type: ''
			})
		})
	}
	function addMaterialList() {
		nextTick(() => {
			formData.value.materialList.push({
				planDate: '',
				visitUnit: '',
				theme: '',
				mainPerson: '',
				type: ''
			})
		})
	}
	function delParamList(index) {
		if (formData.value.paramList.length == 1) {
			return ElMessage.warning('至少保留一条')
		}
		formData.value.paramList.splice(index, 1)
	}
	function delMaterialList(index) {
		if (formData.value.materialList.length == 1) {
			return ElMessage.warning('至少保留一条')
		}
		formData.value.materialList.splice(index, 1)
	}
	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		formData.value = JSON.parse(data)
	}

	//增加或者修改业务表:新增时为isDisabled：false，修改时isDisabled：true
	const formDataFmt = ref()
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			try {
				let params = { ...formDataFmt.value }

				params.processInstanceId = value
				console.log('formData.value', formData.value)
				const ret = isDisabled.value ? await visitApi.edit(params) : await visitApi.add(params)
				if (ret.code == 200) {
					resolve(ret)
				} else {
					// await processApi.processEnd([{ id: value }])
					await processCopy(isDisabled.value, value)
				}
			} catch (error) {
				reject()
			}
		})
	}
	// 数据提交，此方法提供给工作流界面使用
	const getData = () => {
		return new Promise((resolve, reject) => {
			try {
				submitApi().then((value) => {
					resolve(value)
				})
			} catch (error) {
				reject(error)
			}
		})
	}
	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}

	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			// 这里调用自己的api接口，完了成功后记得resolve()
			// 实际情况下这里会被统一网络请求给过滤，能到这肯定是能行的
			tool.checkRequired(
				['purpose', 'person', 'unit', 'tripLocation', 'goTime', 'goLocation', 'goMemo', 'backTime'],
				formData.value
			)

			formDataFmt.value = { ...formData.value }
			formDataFmt.value.material = JSON.stringify(formDataFmt.value.materialList)
			formDataFmt.value.person = JSON.stringify(formDataFmt.value.person)
			resolve(formDataFmt.value)
		})
		// 如果想吧这个数据存进自己的业务表，那么这里提交就行了
	}
	onBeforeMount(() => {
		nextTick(() => {
			if (!isDisabled.value) {
				formData.value.reviewedUserId = userInfo.value.firstOrgLeaderId
			}
			if (!formData.value.paramList || formData.value.paramList.length == 0) {
				formData.value.paramList = [
					{
						planDate: '',
						visitUnit: '',
						theme: '',
						mainPerson: '',
						type: ''
					}
				]
			}
			if (!formData.value.materialList || formData.value.materialList.length == 0) {
				formData.value.materialList = [
					{
						recipient: '',
						recorder: '',
						pen: '',
						folder: '',
						brochure: '',
						souvenir: '',
						other: ''
					}
				]
			}
		})
	})
	defineExpose({
		initData,
		getData,
		resetForm,
		isDisabled,
		handelBusiness
	})
	// ------------------------------------------------------流程固定模板结束-------------------------------------------------------
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
	.top-area {
		margin-right: 100px;
		margin-top: 20px;
	}
	.delIcon {
		margin: 1% 0 0 0.5%;
		position: absolute;
		cursor: pointer;
	}
</style>
