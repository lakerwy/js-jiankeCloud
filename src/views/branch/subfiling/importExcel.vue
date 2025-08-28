<template>
	<el-button v-bind="$attrs" type="success" @click="toImport"><slot></slot></el-button>
	<el-drawer v-model="drawer" :with-header="false" :size="1100" @closed="resetInfo">
		<div style="margin-left: 30px">
			<a-card class="steps-card" :bordered="false">
				<a-row>
					<a-col :span="20">
						<a-steps :current="current">
							<a-step title="Excel导入预览">
								<template #icon>
									<file-done-outlined />
								</template>
							</a-step>
							<a-step title="结果校验">
								<template #icon>
									<check-circle-outlined />
								</template>
							</a-step>
						</a-steps>
					</a-col>
					<a-col :span="4">
						<div style="float: right">
							<a-button :disabled="current !== 1" style="margin-left: 8px" @click="backStep"> 后退 </a-button>
							<a-button
								:loading="nextLoding && current == 0"
								:disabled="current !== 0"
								type="primary"
								style="margin-left: 8px"
								@click="nextStep"
							>
								继续
							</a-button>
						</div>
					</a-col>
				</a-row>
			</a-card>
			<template v-if="current === 0">
				<div class="mt-4">
					<div flex="" style="margin-bottom: 12px">
						<upload-excel :on-success="handleSuccess" />
					</div>
					<el-table :data="importList" border size="small" max-height="700">
						<el-table-column label="序号" type="index"></el-table-column>
						<el-table-column
							min-width="120"
							show-overflow-tooltip
							v-for="(value, key) in props.mapInfo"
							:label="key"
							:prop="value"
						></el-table-column>
					</el-table>
				</div>
			</template>

			<div class="mt-4" v-if="current === 1">
				<a-result status="success" :title="textFmt" size="mini"> </a-result>

				<div style="text-align: center" class="mt-10">
					<a-button v-if="current > 0" style="margin-right: 18px" @click="backStep">
						<template #icon>
							<arrow-left-outlined />
						</template>
						后退
					</a-button>
				</div>
			</div>
		</div>
	</el-drawer>
</template>

<script setup>
	import { Swall } from '@/utils/common'
	import { export_json_to_excel } from '@/utils/export2Excel'
	import tool from '@/utils/tool'
	import moment from 'moment'
	const current = ref(0)
	const fieldList = ref([])
	const submitLoading = ref(false)
	const props = defineProps({
		mapInfo: {
			type: Object,
			default: () => {
				return {}
			}
		},
		type: {
			type: String
		}
	})
	const importList = ref([])
	const resultList = ref([])
	const drawer = ref(false)
	const emit = defineEmits(['toNext', 'toSucess'])
	const nextLoding = ref(false)
	function handleSuccess({ header, results }) {
		nextTick(() => {
			importList.value = []
			console.log('sucResults', results)
			const res = results.map((obj) => {
				const newObj = {}
				const zhKeys = Object.keys(obj)
				console.log('zhKeys', zhKeys)
				zhKeys.forEach((zhkey) => {
					const enKey = props.mapInfo[zhkey]
					newObj[enKey] = obj[zhkey]
				})
				return newObj
			})
			console.log('sucRes', { res: res })
			importList.value = [...res].map((v) => {
				Object.keys(v).forEach((k) => {
					if (k == 'undefined') {
						delete v[k]
					}
				})
				return v
			})

			console.log('sucImp', {
				importList: importList.value
			})
		})
	}
	function templateDownload() {
		const tHeader = Object.keys(props.mapInfo)
		export_json_to_excel({
			header: tHeader,
			data: [],
			filename: `导入模板`
		})
	}
	const textFmt = ref()
	const batchId = ref()
	const batchType = ref()
	function backStep() {
		nextLoding.value = false
		current.value--
	}
	async function nextStep() {
		if (importList.value && importList.value.length > 0) {
			nextLoding.value = true
			console.log('nextStep', {
				importList: importList.value,
				fieldList: fieldList.value
			})
			emit('toNext', importList.value, fieldList.value)
		} else {
			Swall('error', '请先导入数据')
		}
	}

	function resetInfo() {
		current.value = 0
		importList.value = []
		fieldList.value = []
		nextLoding.value = false
		submitLoading.value = false
	}
	function toImport() {
		drawer.value = true
	}
	defineExpose({
		current,
		batchId,
		batchType,
		textFmt,
		resultList,
		drawer
	})
</script>

<style lang="scss" scoped>
	.steps-card {
		margin-top: -12px;
		margin-left: -22px;
		margin-right: -22px;
		margin-bottom: 10px;
		padding-top: -10px;
	}
</style>
