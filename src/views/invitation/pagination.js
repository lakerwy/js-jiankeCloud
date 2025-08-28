import { Swall } from '@/utils/common'

class paginationClass {
	constructor(queryParms) {
		this.queryParms = queryParms
	}
	sizeChange(e, fn) {
		this.queryParms.page = 1
		this.queryParms.size = e
		fn()
	}
	currentPageChange(e, fn) {
		this.queryParms.page = e
		fn()
	}
}

class tableClass {
	constructor(tableList, queryParms, detail, api) {
		this.tableList = tableList
		this.queryParms = queryParms
		this.detail = detail
		this.api = api
	}

	async getTableList(exData, isRecord = true) {
		const res = await this.api.page({
			size: this.queryParms.size,
			current: this.queryParms.page,
			...exData
		})
		this.tableList.value = isRecord ? res.data.records : res.data
		this.queryParms.total = res.data.total
	}

	query() {
		queryParms.page = 1
		getTableList()
	}

	async getDetail(api, id) {
		const res = await api.detail({ id })
		this.detail.value = res.data
	}

	async delete(api, id) {
		const res = await api.detail({ id })
		if (res.code == 200) {
			Swall('success', '删除成功')
		}
	}

	async save(api, data, type) {
		let res
		switch (type) {
			case 'add':
				res = await api.add(data)
				break
			case 'edit':
				res = await api.edit(data)
				break
		}
		if (res.code == 200) {
			Swall('success', `成功`)
		}
	}
}
export { paginationClass, tableClass }
