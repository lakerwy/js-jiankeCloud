<template>
	<div class="app-container style-fmt">
		<el-form :model="form" ref="form" label-width="80px" inline size="default">
			<el-form-item>
				<el-input v-model="form.keyWord" placeholder="请输入油卡号码"></el-input>
			</el-form-item>
			<el-form-item label="车牌号码" size="default">
				<el-select v-model="form.licenseNo" placeholder="" clearable filterable @change="query()">
					<el-option v-for="item in carAllList" :key="item.id" :label="item.licenseNo" :value="item.licenseNo">
					</el-option>
				</el-select>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="query">搜索</el-button>
				<el-button type="primary" @click="resetInfo">重置</el-button>
			</el-form-item>
		</el-form>
		<el-table :data="addOilList" border class="list_table">
			<el-table-column prop="licenseNo" label="车牌号码" />
			<el-table-column prop="oilCard" label="油卡号码" />
			<el-table-column prop="refuelDate" label="加油时间" />
			<el-table-column prop="opt" label="经办人" />
			<el-table-column prop="fuelLable" label="燃油编号" :formatter="fuelLableFmt" />
			<el-table-column prop="oilPrice" label="单价(元)" />
			<el-table-column prop="fuelCharge" label="数量(L)" />
			<el-table-column prop="amount" label="加油金额" />
			<el-table-column label="操作">
				<template #default="scope">
					<el-button size="default" type="primary" @click="del(scope.row)" class="op_button_css">删除</el-button>
				</template>
			</el-table-column>
		</el-table>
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
	import { GetFuelRegisterPageList, DeleteFuelRegister, GetVehicleInformationList } from '@/api/carKeke'
	import { fuelLableFmts } from '@/utils/carConstants'
	import moment from 'moment'

	export default {
		data() {
			return {
				form: {
					keyWord: '',
					licenseNo: ''
				},
				page: 1,
				size: 10,
				total: 0,
				addOilList: [],
				carAllList: []
			}
		},
		mounted() {
			this.getFuelRegisterPageList()
			this.getAllCarList()
		},
		methods: {
			query() {
				this.page = 1
				this.getFuelRegisterPageList()
			},
			resetInfo() {
				this.form.keyWord = ''
				this.form.licenseNo = ''
				this.page = 1
				this.getFuelRegisterPageList()
			},
			async getAllCarList() {
				const ret = await GetVehicleInformationList()
				if (ret.code !== 200) {
					ElMessage.warning('请求失败')
				}
				this.carAllList = ret.data
			},
			async del(row) {
				try {
					await ElMessageBox.confirm('确定删除吗?', '提示', {
						confirmButtonText: '确定',
						cancelButtonText: '取消',
						type: 'warning'
					}).then(async () => {
						const ret = await DeleteFuelRegister([{ id: row.id }])
						if (ret.code == 200) {
							Swall('success', '操作成功')
							this.getFuelRegisterPageList()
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
			async getFuelRegisterPageList() {
				const ret = await GetFuelRegisterPageList({
					size: this.size,
					current: this.page,
					oilCard: this.form.keyWord,
					licenseNo: this.form.licenseNo
				})
				if (ret.code !== 200) {
					return ElMessage.warning('请求失败')
				}
				this.addOilList = ret.data.records
				this.addOilList = this.addOilList.map((v) => {
					v.refuelDate = moment(v.optDate).format('YYYY-MM-DD')
					// v.fuelCharge = v.fuelCharge.toFixed(2)
					return v
				})
				this.total = ret.data.total
			},
			fuelLableFmt(row, column, cellValue, index) {
				return fuelLableFmts[cellValue]
			},
			sizeChange(e) {
				this.page = 0
				this.size = e
				this.getFuelRegisterPageList()
			},
			pageChange(e) {
				this.page = e
				this.getFuelRegisterPageList()
			}
		}
	}
</script>

<style></style>
