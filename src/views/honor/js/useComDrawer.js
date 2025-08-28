import tool from '@/utils/tool'
import { Swall } from '@/utils/common'

export function useComDrawer({ form, rules, comApi, hasType, hasAttachments }) {
	const route = useRoute()
	const tableRef = ref()
	function reset() {
		Object.keys(form).forEach((key) => {
			if (key !== 'type') form[key] = ''
		})
		tableRef.value.getList(true)
	}
	function query() {
		tableRef.value.getList()
	}
	// -----------------------抽屉部分--------------------------
	const drawer = ref(false)
	const actionType = ref()
	const formData = ref({
		attachments: [{}]
	})
	function add() {
		actionType.value = ''
		drawer.value = true
	}
	async function toEdit(row, type) {
		formData.value = {
			...row
		}
		if (formData.value.attachments) formData.value.attachments = JSON.parse(formData.value.attachments)
		actionType.value = type
		drawer.value = true
	}
	const save = async () => {
		let formDataFmt = {
			...formData.value
		}
		if (hasType) formDataFmt.type = route.meta.title || ''
		try {
			tool.checkRequired(rules, formDataFmt)
			if (!hasAttachments) {
				for (const item of formData.value.attachments) {
					tool.checkRequired([{ label: '附件', prop: 'attach' }], item)
				}
			}
		} catch (error) {
			return false
		}
		if (!hasAttachments) formDataFmt.attachments = JSON.stringify(formDataFmt.attachments)
		const ret = actionType.value == 'edit' ? await comApi.edit(formDataFmt) : await comApi.add(formDataFmt)
		if (ret.code == 200) {
			Swall('success', '操作成功')
			query()
			drawer.value = false
			actionType.value = 'see'
		} else {
			Swall('error', ret.msg)
		}
	}
	function resetInfo() {
		formData.value = {
			attachments: [{}]
		}
	}
	// -----------------------抽屉部分结束--------------------------
	return {
		tableRef,
		reset,
		query,
		drawer,
		actionType,
		formData,
		add,
		toEdit,
		save,
		resetInfo
	}
}
