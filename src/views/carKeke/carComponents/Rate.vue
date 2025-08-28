<template>
	<div class="app-container style-fmt">
		<el-form :model="form" ref="form" label-width="100px" inline size="default">
			<el-form-item>
				<el-input v-model="form.keyWord" clearable placeholder="请输入流水号"></el-input>
			</el-form-item>

			<el-form-item label="驾驶员姓名" size="default">
				<el-select
					v-model="form.name"
					value-key=""
					placeholder=""
					clearable
					filterable
					@change="query"
					style="width: 180px"
				>
					<el-option v-for="item in driverAllList" :key="item.id" :label="item.name" :value="item.name"> </el-option>
				</el-select>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">搜索</el-button>
				<el-button type="primary" @click="resetInfo">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="rateList" border class="list_table">
			<el-table-column prop="vehicleApplySn" label="流水号" />
			<el-table-column prop="vehicleApplyDriver" label="司机名" width="150" />
			<el-table-column prop="vehicleApplyVehicle" label="车牌号码" />
			<el-table-column prop="driverSafe" label="安全驾驶"> </el-table-column>
			<el-table-column prop="serviceWare" label="服务意识" />
			<el-table-column prop="hygiene" label="车辆卫生" />
			<el-table-column prop="rideFeel" label="乘坐感受" />
			<el-table-column prop="overallEvaluation" label="总体评价" />
			<el-table-column prop="memo" label="备注" />
			<el-table-column prop="vehicleApplyUsers" label="用车人" />
		</el-table>
		<el-dialog title="添加评价" v-model="rateDialogVisible" width="60%" @close="reset">
			<el-form :model="useInfo" ref="useForm" inline :rules="useRules" size="default" label-width="120px">
				<el-form-item>
					<el-button type="primary" @click="saveUseCar">保存</el-button>
				</el-form-item>

				<div class="top">
					<h2>用车评价</h2>
					<div class="top-area">
						<div class="top-txt">提交人: {{ useInfo.opt }}</div>
						<div class="top-txt">提交日期: {{ useInfo.optDate }}</div>
						<div class="top-txt">SN: {{ useInfo.sn }}</div>
					</div>
				</div>
				<div class="line" />
				<el-form-item label="出车前司机是否主动联系用车人" label-width="220px">
					<el-radio-group v-model="useInfo.isContact">
						<el-radio label="1">是</el-radio>
						<el-radio label="2">否</el-radio>
					</el-radio-group>
				</el-form-item>
				<br />
				<el-form-item label="车辆(内外)卫生情况" label-width="220px">
					<el-radio-group v-model="useInfo.carStatus">
						<el-radio label="1">非常满意</el-radio>
						<el-radio label="2">满意</el-radio>
						<el-radio label="3">一般</el-radio>
					</el-radio-group>
				</el-form-item>
				<br />
				<el-form-item label="司机驾驶过程中的安全意识" label-width="220px">
					<el-radio-group v-model="useInfo.safes">
						<el-radio label="1">非常满意</el-radio>
						<el-radio label="2">满意</el-radio>
						<el-radio label="3">一般</el-radio>
					</el-radio-group>
				</el-form-item>
				<br />
				<el-form-item label="司机派车过程中的服务意识" label-width="220px">
					<el-radio-group v-model="useInfo.services">
						<el-radio label="1">非常满意</el-radio>
						<el-radio label="2">满意</el-radio>
						<el-radio label="3">一般</el-radio>
					</el-radio-group>
				</el-form-item>
				<br />
				<el-form-item label="其他用车建议" label-width="220px">
					<el-input placeholder="" clearable v-model="useInfo.carOpinion" style="width: 500px"></el-input>
				</el-form-item>
			</el-form>
		</el-dialog>
		<!-- 分页器 -->
		<el-pagination
			:total="total"
			:page-size="size"
			:current-page="page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>
	</div>
</template>

<script>
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Swall } from '@/utils/common'
	import {
		GetServiceRatingsPageList,
		AddVehicleApply,
		UpdateVehicleApply,
		DeleteVehicleApply,
		GetVehicleInformationList,
		GetDriversList
	} from '@/api/carKeke'
	import { globalStore } from '@/store'
	import { mapState } from 'pinia'
	import moment from 'moment'
	export default {
		data() {
			return {
				form: {
					keyWord: null,
					name: null
				},
				useInfo: {
					users: null,
					dept: null,
					destination: null,
					predictTransportTime: null,
					predictCarTime: null,
					carFor: null,
					projectNo: null,
					retinue: null,
					vehicle: null,
					driver: null,
					startTime: null,
					startMileage: null,
					endTime: null,
					endMileage: null,
					subtotal: null,
					notes: null,
					isContact: null,
					carStatus: null,
					safes: null,
					services: null,
					carOpinion: null
				},
				useRules: {
					users: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					predictTransportTime: [{ required: true, message: '请补全必填项', trigger: 'blur' }],
					predictCarTime: [{ required: true, message: '请补全必填项', trigger: 'blur' }]
				},
				page: 1,
				size: 10,
				total: 0,
				isEdit: false,
				rateList: [],
				carAllList: [],
				driverAllList: [],
				userName: null,
				rateDialogVisible: false
			}
		},
		computed: {
			...mapState(globalStore, ['userInfo'])
		},
		created() {
			this.userName = this.userInfo.userName
		},
		mounted() {
			this.getUseList()
			this.getAllCarList()
			this.getAllDriverList()
		},
		methods: {
			async getAllCarList() {
				const ret = await GetVehicleInformationList()
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.carAllList = ret.data
			},
			async getAllDriverList() {
				const ret = await GetDriversList()
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.driverAllList = ret.data
			},
			query() {
				this.page = 1
				this.getUseList()
			},
			resetInfo() {
				this.page = 1
				this.form.keyWord = null
				this.form.name = null
				this.getUseList()
			},
			addUser() {
				this.rateDialogVisible = true
			},
			async getUseList() {
				const ret = await GetServiceRatingsPageList({
					size: this.size,
					current: this.page,
					searchKey: this.form.keyWord,
					vehicleApplyDriver: this.form.name
				})
				if (ret.code !== 200) {
					return ElMessage.warning('请求失败')
				}
				this.rateList = ret.data.records
				this.rateList = this.rateList.map((v) => {
					v.predictTransportTime = moment(v.predictTransportTime).format('YYYY-MM-DD')
					v.predictCarTime = v.predictCarTime ? moment(v.predictCarTime).format('YYYY-MM-DD') : ''
					v.startTime = v.startTime ? moment(v.startTime).format('YYYY-MM-DD') : ''
					v.endTime = v.endTime ? moment(v.endTime).format('YYYY-MM-DD') : ''
					v.optDate = v.optDate ? moment(v.optDate).format('YYYY-MM-DD') : ''
					return v
				})
				this.total = ret.data.total
			},
			async saveUseCar() {
				this.$refs['useForm'].validate(async (valid) => {
					if (!valid) {
						return
					}
					if (!this.isEdit) {
						this.useInfo.sn = 'YC' + new Date().getTime()
						this.useInfo.optDate = moment().format('YYYY-MM-DD')
						this.useInfo.opt = this.userName
					}
					const ret = this.isEdit ? await UpdateVehicleApply(this.useInfo) : await AddVehicleApply(this.useInfo)
					if (ret.code !== 200) {
						ElMessage.warning('请求失败')
					}
					ElMessage.success('操作成功')
					this.isEdit = false
					this.getUseList()
					this.rateDialogVisible = false
					this.reset()
				})
			},
			reset() {
				Object.keys(this.useInfo).forEach((key) => {
					this.useInfo[key] = null
				})
			},
			edit(row) {
				this.isEdit = true
				this.useInfo = { ...row }
				this.rateDialogVisible = true
			},
			async del(row) {
				try {
					await ElMessageBox.confirm('确定删除吗?', '提示', {
						confirmButtonText: '确定',
						cancelButtonText: '取消',
						type: 'warning'
					}).then(async () => {
						const ret = await DeleteVehicleApply([{ id: row.id }])
						if (ret.code == 200) {
							Swall('success', '操作成功')
							this.getUseList()
						} else {
							Swall('error', ret.data.message)
						}
					})
				} catch (error) {
					if (error === 'cancel') {
						ElMessage.warning('已取消操作')
					}
				}
			},
			sizeChange(e) {
				this.page = 0
				this.size = e
				this.getUseList()
			},
			pageChange(e) {
				this.page = e
				this.getUseList()
			},
			toExcel() {}
		}
	}
</script>

<style></style>
