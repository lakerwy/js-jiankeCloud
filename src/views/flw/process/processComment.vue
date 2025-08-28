<template>
	<div>
		<el-form :model="formData" label-width="70px">
			<h2>评论信息</h2>
			<el-form-item label="意见">
				<el-input rows="5" type="textarea" v-model="formData.comment"></el-input>
			</el-form-item>
			<el-form-item label="附件">
				<XnUpload ref="uploadRef" :uploadNumber="10" />
			</el-form-item>
			<el-form-item label="评论通知">
				<el-radio-group v-model="formData.auditorIds" size="small">
					<el-radio label="NOM">通知指定人</el-radio>
					<el-radio label="ALL">通知全部审批人</el-radio>
				</el-radio-group>
			</el-form-item>
			<el-form-item label="审批人" v-if="formData.auditorIds == 'NOM'">
				<el-select v-model="auditor" multiple collapse-tags clearable>
					<el-option
						v-for="(item, index) in userList"
						:key="index"
						:label="item.userName"
						:value="item.assign"
					></el-option>
				</el-select>
			</el-form-item>
			<el-form-item style="position: fixed; bottom: 20px; right: 20px" class="mt-5">
				<el-button type="primary" :loading="loading" @click="submit">提交</el-button>
				<el-button @click="cancel">取消</el-button>
			</el-form-item>
		</el-form>
	</div>
</template>

<script setup>
	import taskApi from '@/api/flw/taskApi'
	import tool from '@/utils/tool'
	const props = defineProps({
		recordData: {
			type: Object,
			default: {}
		}
	})
	const uploadRef = ref()
	const loading = ref(false)
	const formData = ref({})
	const onClose = inject('onClose', null)
	async function submit() {
		loading.value = true
		const fileList = uploadRef.value.uploadFileList()
		if (fileList) {
			const attachmentList = []
			fileList.forEach((item) => {
				const fileObj = {
					attachmentName: item.name,
					attachmentUrl: item.url
				}
				attachmentList.push(fileObj)
			})
			formData.value.attachmentList = attachmentList
		}
		let param = {
			id: props.recordData.id,
			processInstanceId: props.recordData.processInstanceId ?? props.recordData.id,
			flag: props.recordData.stateCode != 'ACTIVE',
			...formData.value
		}
		if (param.auditorIds == 'NOM') {
			param.auditorIds = auditor.value.join(',')
			let temp = auditor.value.map((v) => userDictionary[v]?.name)
			param.comment = param.comment + '@' + temp.join(',')
		} else if (param.auditorIds == 'ALL') {
			param.comment = param.comment + '@全员'
		}
		await taskApi.addComment({
			...param
		})
		loading.value = false
		if (onClose) {
			onClose()
		}
		closeReview()
	}
	function cancel() {
		if (onClose) {
			onClose()
		}
		closeReview()
	}
	function closeReview() {
		formData.value = {}
		auditor.value = []
	}

	const userList = ref([])
	const userDictionary = tool.data.get('userDictionary')
	const auditor = ref()
	async function getTaskAuditors() {
		let ret = await taskApi.getTaskAuditors({
			processInstanceId: props.recordData.processInstanceId || props.recordData.id
		})
		if (ret && ret.length) {
			const uniqueArray = ret.filter((item, index, self) => index === self.findIndex((t) => t.assign === item.assign))
			userList.value = uniqueArray
				.map((item) => {
					return {
						...item,
						userName: userDictionary[item.assign]?.name
					}
				})
				.filter((v) => v.userName != 'AUTO_COMPLETE')
		}
	}
	watch(
		() => props.recordData,
		(newVal) => {
			if (newVal.processInstanceId || newVal.id) {
				getTaskAuditors()
			}
		},
		{ immediate: true }
	)
</script>

<style lang="scss" scoped></style>
