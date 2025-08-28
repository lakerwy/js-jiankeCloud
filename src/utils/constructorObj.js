import { Swall } from '@/utils/common'
class tableClass {
	constructor(tableList, searchKey, detail, api, fn) {
		this.tableList = tableList
		this.searchKey = searchKey
		this.detail = detail
		this.api = api
		this.fn = fn
	}
	async getTableList(isNotNest = false, dataPath = 'records') {
		const res = await this.api.page({
			...this.searchKey
		})
		console.log(res)

		if (res.code == 200) {
			this.tableList.value = isNotNest ? res.data : res.data[dataPath]
			if (this.fn) {
				this.tableList.value = this.tableList.value.map(this.fn)
				console.log(this.tableList.value)
			}
			this.searchKey.total = res.data.total
		}
		console.log(this.searchKey)
	}
	query() {
		this.searchKey.current = 1
		this.getTableList()
	}
	sizeChange(e) {
		console.log(this.searchKey)

		this.searchKey.current = 1
		this.searchKey.size = e
		this.query
	}
	currentPageChange(e) {
		console.log(this.searchKey)

		this.searchKey.current = e
		this.query
	}

	async getDetail(id) {
		const res = await this.api.detail({ id })
		this.detail.value = res.data
	}
	async delete(data) {
		const res = await this.api.delete(data)
		if (res.code == 200) {
			Swall('success', '删除成功')
			this.query()
		}
	}

	async save(data, type) {
		let res
		switch (type) {
			case 'add':
				res = await this.api.add(data)
				break
			case 'edit':
				res = await this.api.edit(data)
				break
		}
		if (res.code == 200) {
			Swall('success', `保存成功`)
			this.query()
		} else {
			Swall('warning', res.msg)
		}
	}

	async apiByName(name, data, operate) {
		let res = await this.api[name](data)
		console.log(res)
		if (res.code == 200) {
			Swall('success', `${operate}成功`)
			this.query()
			return true
		} else {
			Swall('warning', res.msg)
		}
	}
}
export { tableClass }
