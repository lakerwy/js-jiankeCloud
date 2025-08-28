<template>
	<div class="myDetail">
		<el-tag type="info" class="h-[28px] w-[80px] text-[#333] text-[14px] mb-4 cursor-pointer" @click="clickFn">
			<arrow-left-outlined class="mr-1" />
			返回
		</el-tag>
		<div class="title" flex="">
			<h3>{{ formData.bizPrjName }}</h3>
			<div class="tags inline-block">
				<!--				<el-tag type="danger" effect="dark">回款预警</el-tag>-->
				<!--				<el-tag type="danger">回款预警</el-tag>-->
				<el-tag v-if="formData.projectStatus" type="warning">{{ formData.projectStatus }}</el-tag>
				<el-tag type="info" effect="plain">进度{{ formData.reportRate || 0 }}%</el-tag>
				<el-tag type="info" effect="plain">回款{{ formData.prjRcmRate || 0 }}%</el-tag>
			</div>
		</div>

		<el-form class="grid grid-cols-4 gap-x-4 form" label-position="right" label-width="100">
			<el-form-item label="项目类型"> {{ formData.bizPrjType }} </el-form-item>
			<el-form-item label="责任部门"> {{ formData.dutyDeptName }} </el-form-item>
			<el-form-item label="计划工期" label-width="140">
				{{ formData.planStartDate ? formData.planStartDate + ' ~ ' + (formData.planEndDate || '') : '' }}
			</el-form-item>
			<el-form-item label="实际工期">
				{{ formData.realStartDate ? formData.realStartDate + ' ~ ' + (formData.realEndDate || '') : '' }}
			</el-form-item>
			<el-form-item label="项目属性"> {{ formData.bizPrjSource }} </el-form-item>
			<el-form-item label="责任人"> {{ formData.dutyName }} </el-form-item>
			<el-form-item label="计划工期总日历天数" label-width="140"> {{ formData.planDates }} </el-form-item>
			<el-form-item label="实际工期天数"> {{ formData.realDates }} </el-form-item>
			<el-form-item label="建设地点"> {{ formData.bizPrjLocation }} </el-form-item>
			<el-form-item label="投资额"> {{ formData.prjScaleSum }} </el-form-item>
			<el-form-item label="预计完工时间" label-width="140"> {{ formData.reportPreEndDate }} </el-form-item>
			<el-form-item label="回款缺口">
				<div class="w-full">
					<el-progress class="h-[30px]" :percentage="formData.prjRcmLostRate || 0" />
				</div>
			</el-form-item>
		</el-form>
		<ul class="grid grid-cols-6 gap-4 list">
			<li v-for="(item, index) in numList" :key="index">
				<div class="list-title">{{ item.title }}</div>
				<div class="list-num">{{ formData[item.field] }}</div>
				<div class="list-type">
					<template v-if="item.title2">
						<span>{{ item.title2 }}</span> {{ formData[item.field2] || 0 }} {{ item.title2Unit }}
					</template>
					<template v-if="item.title3">
						<span class="ml-[30px]">{{ item.title3 }}</span> {{ formData[item.field3] }}%
					</template>
				</div>
				<div class="list-icon">
					<img src="./icon-wdxm.svg" alt="" />
				</div>
			</li>
		</ul>
		<el-tabs v-model="activeName">
			<el-tab-pane v-for="(item, index) in tabList" :key="index" :label="item.label" :name="item.name"></el-tab-pane>
		</el-tabs>
		<component v-if="tabComponent" :is="tabComponent" />
	</div>
</template>

<script setup name="myProjectDetail">
	import myProjectApi from '@/api/projectLedger/myProjectApi'

	const modules = import.meta.glob('./myPrjComponent/**.vue')

	function loadComponent(component) {
		if (component) {
			const link = modules[`./myPrjComponent/${component}.vue`]
			return markRaw(defineAsyncComponent(link))
		}
	}
	const formData = ref({})
	const activeName = ref('项目计划')
	const tabList = ref([
		{ label: '项目计划', name: '项目计划', component: 'ProjectPlan' },
		{ label: '项目周报/月报', name: '项目周报/月报', component: 'WeeklyReport' },
		{ label: '收入合同', name: '收入合同', component: 'IncomeContract' },
		{ label: '回款计划', name: '回款计划', component: 'CollectionPlan' },
		{ label: '业主结算', name: '业主结算', component: 'OwnerSet' },
		{ label: '项目回款', name: '项目回款', component: 'PaymentCollection' },
		{ label: '分包合同', name: '分包合同', component: 'Subcontract' },
		{ label: '分包结算', name: '分包结算', component: 'SubcontractSet' },
		{ label: '项目拨付明细', name: '项目拨付明细', component: 'DisDetail' },
		{ label: '责任上缴', name: '责任上缴', component: 'ResponsSurrender' },
		{ label: '签字费', name: '签字费', component: 'SignatureFee' },
		{ label: '项目现场管理费', name: '项目现场管理费', component: 'ManagementFee' },
		{ label: '项目主要成员', name: '项目主要成员', component: 'MainMembers' },
		{ label: '预警记录', name: '预警记录', component: 'WarningRecord' }
	])
	const tabComponent = ref()
	watch(
		() => activeName.value,
		(newVal, oldVal) => {
			if (newVal) {
				tabComponent.value = loadComponent(tabList.value.find((item) => item.name === newVal)?.component)
			}
		},
		{ deep: true, immediate: true }
	)
	const router = useRouter()
	const clickFn = () => {
		router.push('/projectLedger/myProject')
	}
	const route = useRoute()
	const detailId = ref(route.query?.id)
	provide('detailId', detailId)
	provide('formProject', formData)
	async function getDetail() {
		const res = await myProjectApi.detail({ id: detailId.value })
		if (res.code === 200) {
			formData.value = res.data
		}
	}
	const numList = ref([
		{ title: '项目合同总金额(元)', field: 'prjHtSum', title2: '合同/协议数', field2: 'prjHtNum' },
		{ title: '建科所占金额(元)', field: 'prjJkSum', title2: '合同总金额占比', field2: 'prjJkRate', title2Unit: '%' },
		{
			title: '应收款金额(元)',
			field: 'prjYsSum',
			title2: '已收',
			field2: 'prjHsSum',
			title2Unit: '元',
			title3: '占比',
			field3: 'prjHsRate'
		},
		{ title: '待收款金额(元)', field: 'prjDsSum', title2: '待收款占比', field2: 'prjDsRate', title2Unit: '%' },
		{ title: '分包合同总额(元)', field: 'prjSubSum', title2: '分包合同数', field2: 'prjSubNum' },
		{
			title: '应付金额合计(元)',
			field: 'prjYfSum',
			title2: '已付',
			field2: 'prjHfSum',
			title2Unit: '元',
			title3: '占比',
			field3: 'prjHfRate'
		},
		{ title: '责任上缴费用(元)', field: 'prjRpmSum' },
		{
			title: '签字审图费(元)',
			field: 'prjSignYfSum',
			title2: '已付',
			field2: 'prjSignHfSum',
			title2Unit: '元',
			title3: '占比',
			field3: 'prjSignHfRate'
		},
		{
			title: '分包费应付(元)',
			field: 'prjSubYfSum',
			title2: '已付',
			field2: 'prjSubHfSum',
			title2Unit: '元',
			title3: '占比',
			field3: 'prjSubHfRate'
		},
		{
			title: '经营费应付(元)',
			field: 'prjOemYfSum',
			title2: '已付',
			field2: 'prjOemHfSum',
			title3: '占比',
			field3: 'prjOemHfRate'
		},
		{ title: '项目现场管理费用累计(元)', field: 'prjSiteSum' },
		{ title: '税费实付(元)', field: 'prjTaxSum' }
	])
	onMounted(() => {
		getDetail()
	})
</script>

<style scoped lang="scss">
	ul,
	li {
		list-style: none;
	}
	.myDetail {
		padding: 10px 20px 20px 20px;
		.title {
			margin-bottom: 15px;
			vertical-align: middle;
			h3 {
				font-size: 18px;
				font-weight: bold;
				margin: 0;
			}
			.tags {
				height: 28px;
				margin-left: 10px;
				.el-tag {
					margin-right: 5px;
				}
			}
		}
		.form {
			width: 100%;
			height: 120px;
			background: #f4f5f7;
			border-radius: 8px;
			.el-form-item {
				margin-bottom: 0;
				align-items: center;
			}
		}
		.list {
			margin-top: 20px;
			li {
				height: 100px;
				width: 100%;
				background: #f3f5f9;
				border-radius: 8px;
				padding-left: 14px;
				font-size: 14px;
				line-height: 1.6em;
				color: #333333;
				position: relative;
				.list-title {
					margin-top: 18px;
					color: #666666;
				}
				.list-num {
					font-size: 20px;
					font-weight: bold;
				}
				.list-type {
					margin-top: 5px;
					span {
						color: #999;
					}
				}
				.list-icon {
					background: #dcebfa;
					width: 44px;
					height: 44px;
					border-radius: 50%;
					text-align: center;
					line-height: 40px;
					position: absolute;
					right: 25px;
					top: 15px;
				}
			}
		}
	}
</style>
