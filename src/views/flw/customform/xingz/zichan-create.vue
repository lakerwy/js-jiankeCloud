<template>
	<div>
		<JkFormArea type="flow" title="资产附件申请" :sn="formData.sn" :disabled="isDisabled">
			<h4>基本信息 Basic Information</h4>
			<JkForm>
				<tr>
					<JkFormItem label="直接主管">
						<el-select clearable v-model="formData.auditor" placeholder="" filterable value-key="id">
							<el-option
								v-for="item in allUserList"
								:key="item.id"
								:label="item.name + '-' + item.firstOrgName"
								:value="item.id"
							></el-option>
						</el-select>
					</JkFormItem>
				</tr>

				<tr>
					<JkFormItem label="备注">
						<el-input type="textarea" :autosize="{ minRows: 3 }" clearable v-model="formData.memo"></el-input>
					</JkFormItem>
				</tr>
			</JkForm>

			<h4>资产附件信息</h4>
			<el-form :disabled="isBoth" size="large">
				<JkDynamicTable v-model="formData.jkAssetManageRelationList" :idFlag="false">
					<el-table-column label="资产标题" width="200">
						<template #default="scope">
							<el-select
								:disabled="isDisabled"
								clearable
								v-model="scope.row.title"
								@change="changeAsset(scope.$index, scope.row)"
								placeholder=""
								filterable
								value-key="id"
							>
								<el-option
									v-for="zichan in zichanList"
									:key="zichan.id"
									:label="zichan.assetTitle"
									:value="zichan"
								></el-option>
							</el-select>
						</template>
					</el-table-column>
					<el-table-column label="资产类别" prop="assetType" width="100">
						<template #default="scope">
							<el-input disabled placeholder="" v-model="scope.row.assetType" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="资产简介" prop="assetIntroduce" width="200">
						<template #default="scope">
							<el-input disabled placeholder="" v-model="scope.row.assetIntroduce" size="small"></el-input>
						</template>
					</el-table-column>
					<el-table-column label="是否通过" width="80" labelClassName="labelRequired">
						<template #default="scope">
							<el-select :disabled="isApproval" v-model="scope.row.isPass" clearable placeholder="请选择" size="small">
								<el-option label="是" value="1" />
								<el-option label="否" value="0" />
							</el-select>
						</template>
					</el-table-column>
					<el-table-column label="缩略图" prop="urlBase64" width="100">
						<template #default="scope">
							<el-image
								v-show="scope.row.urlBase64"
								@contextmenu.prevent
								:src="scope.row.urlBase64"
								fit="contain"
							></el-image>
						</template>
					</el-table-column>
					<el-table-column label="附件" prop="certSubject" width="80">
						<template #default="scope">
							<!-- v-if="assetFlow.status == 1 && scope.row.isPass == 1" -->
							<el-form
								><el-button
									v-if="assetFlow.createUser == userInfo.id && assetFlow.status == 1 && scope.row.isPass == 1"
									type="primary"
									size="small"
									@click="downloadAsset(scope.row)"
									>下载</el-button
								></el-form
							>
						</template>
					</el-table-column>
					<el-table-column label="备注" prop="remark" width="200">
						<template #default="scope">
							<el-input
								disabled
								type="textarea"
								:autosize="{ minRows: 3 }"
								placeholder=""
								v-model="scope.row.remark"
								size="small"
							></el-input>
						</template>
					</el-table-column>
				</JkDynamicTable>
			</el-form>
		</JkFormArea>
	</div>
</template>

<script setup>
	import tool from '@/utils/tool'
	import zichanApi from '@/api/xingz/zichanApi'
	import { Swall } from '@/utils/common'
	import downloadUtil from '@/utils/downloadUtil'

	const formData = ref({})
	const assetFlow = ref({})
	const userInfo = ref(tool.data.get('USER_INFO'))
	const allUserList = ref(tool.data.get('allUserList'))

	const zichanList = tool.data.get('zichanList')
	// 图片转 base64
	async function getBase64(row, index) {
		fetch(row.url, {
			responseType: 'blob'
		})
			.then((response) => {
				return response.blob()
			})
			.then((blob) => {
				let oFileReader = new FileReader()
				oFileReader.onloadend = function (e) {
					// base64结果
					row.urlBase64 = e.target.result

					formData.value.jkAssetManageRelationList[index] = { ...row }
				}
				oFileReader.readAsDataURL(blob)
			})
	}

	async function changeAsset(index, rowData) {
		let row = rowData.title

		row.title = rowData.title?.assetTitle
		row.userId = userInfo.value.id

		getBase64(row, index)
	}
	const props = defineProps({
		value: {
			type: Object,
			default: () => {}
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
	// 初始化方法
	const initData = (data) => {
		if (!data) {
			return
		}
		// 加入数据
		formData.value = JSON.parse(data)
		console.log('formData.value', formData.value)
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
	watch(
		() => props.value,
		(newVal, oldVal) => {
			if (newVal) {
				nextTick(() => {
					formData.value = { ...newVal }
					console.log('watch', formData.value)
					if (formData.value.businessKey) {
						flowDetail(formData.value.businessKey)
					}
				})
			}
		},
		{ deep: true, immediate: true }
	)

	// 详情
	async function flowDetail(id) {
		const ret = await zichanApi.detail({ id: id })
		if (ret.code == 200) {
			assetFlow.value = ret.data
		} else {
			Swall('error', ret.msg)
		}
	}

	// 下载附件
	const downloadAsset = async (row) => {
		zichanApi
			.downloadAsset({
				assetId: row.id,
				userId: userInfo.value.id
			})
			.then((res) => {
				downloadUtil.resultDownload(res)
			})
	}

	// 重置
	const resetForm = () => {
		formRef.value.resetFields()
	}

	const formDataFmt = ref({})
	// 自定义数据去除
	const submitApi = () => {
		return new Promise(async (resolve, reject) => {
			let checkArrary = []
			tool.checkRequired(checkArrary, formData.value)

			formData.value.jkAssetManageRelationList.map((item) => {
				tool.checkRequired(['title'], item)
			})
			formDataFmt.value = { ...formData.value }

			console.log('formDataFmt.value', formDataFmt.value)
			resolve(formDataFmt.value)
		})
	}
	async function handelBusiness(value) {
		return new Promise(async (resolve, reject) => {
			formDataFmt.value.processInstanceId = value
			delete formDataFmt.value.status
			const ret = isDisabled.value ? await zichanApi.edit(formDataFmt.value) : await zichanApi.add(formDataFmt.value)
			if (ret.code == 200) {
				resolve()
			} else {
				reject()
			}
		})
	}
	// 判断是否禁用
	const isDisabled = ref()
	isDisabled.value = tool.getIsDisabled(props.buttonInfo)

	const isApproval = ref()
	isApproval.value = tool.getIsApprovel(props.buttonInfo)

	const isBoth = ref()
	isBoth.value = tool.getIsApprovelAndSave(props.buttonInfo)

	onBeforeMount(async () => {
		nextTick(() => {
			if (!isDisabled.value) {
				formData.value.auditor = userInfo.value.firstOrgLeaderId
			}
		})
	})
	defineExpose({
		initData,
		getData,
		resetForm,
		handelBusiness,
		isDisabled
	})
</script>

<style lang="scss" scoped>
	@import '@/style/printArea.scss';
</style>
