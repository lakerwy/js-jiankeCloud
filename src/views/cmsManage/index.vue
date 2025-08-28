<template>
	<div class="app-container style-fmt">
		<el-form :model="form" inline size="default">
			<el-form-item>
				<el-button type="primary" @click="addClick"><plus-outlined style="margin-right: 8px" />发布文章</el-button>
			</el-form-item>

			<el-form-item label="">
				<el-input v-model="form.keyWord" placeholder="请输入关键词"></el-input>
			</el-form-item>
			<el-form-item label="">
				<el-select v-model="form.type" value-key="" placeholder="请选择类型" clearable filterable @change="query">
					<el-option v-for="item in typeOptions" :key="item.label" :label="item.label" :value="item.label"> </el-option>
				</el-select>
			</el-form-item>
			<el-form-item>
				<el-button type="primary" @click="query">查询</el-button>

				<el-button @click="reset">重置</el-button>
			</el-form-item>

			<el-form-item>
				<el-button type="primary" @click="handleShelf(1)">发布</el-button>

				<el-button type="warning" @click="handleShelf(0)">下线</el-button>
			</el-form-item>
		</el-form>

		<el-table
			:data="tableList"
			row-key="sid"
			border
			style="width: 100%"
			@selection-change="handleSelectionChange"
			@row-dblclick="(row) => toEdit(row.id, 'see')"
		>
			<!-- <el-table-column label="ID" prop="id"> </el-table-column> -->
			<el-table-column type="selection" prop="id" width="60" />
			<el-table-column label="序号" prop="sid" sortable width="120"> </el-table-column>
			<el-table-column label="标题" show-overflow-tooltip>
				<template #default="scope">
					<span @click="leaveFor(scope.row.id)" style="cursor: pointer">{{ scope.row.title }}</span>
				</template>
			</el-table-column>

			<el-table-column label="类型" prop="type" width="60"> </el-table-column>
			<el-table-column label="发布者" prop="createUserName" width="80"> </el-table-column>
			<el-table-column label="点击量" prop="hits" width="80"> </el-table-column>

			<el-table-column label="可见范围" width="100">
				<template #default="scope">
					<el-tag v-if="scope.row.isAuth === 0" type="success">全员</el-tag>
					<el-tag v-if="scope.row.isAuth === 1" type="info">部分</el-tag>
				</template>
			</el-table-column>
			<el-table-column label="是否置顶" width="120">
				<template #default="scope">
					<el-switch
						v-model="scope.row.isTop"
						:active-value="1"
						active-text="置顶"
						:inactive-value="0"
						inactive-text="否"
						@change="switchTop($event, scope.row)"
						class="mt-2"
						size="large"
						inline-prompt
						style="--el-switch-on-color: red"
				/></template>
			</el-table-column>
			<el-table-column label="是否发布" width="120">
				<template #default="scope">
					<el-switch
						v-model="scope.row.isShelf"
						:active-value="1"
						active-text="是"
						:inactive-value="0"
						inactive-text="否"
						@change="switchChange($event, scope.row)"
						class="mt-2"
						size="large"
						inline-prompt
				/></template>
			</el-table-column>
			<el-table-column label="发布时间" prop="shelfTimeText" sortable width="160"> </el-table-column>
			<el-table-column label="操作" width="200" fixed="right">
				<template #default="scope">
					<el-button type="primary" @click="toEdit(scope.row.id, 'see')" class="op_button_css">查看</el-button>
					<el-button type="primary" @click="del(scope.row.id)" class="op_button_css">删除</el-button>
				</template>
			</el-table-column>
		</el-table>
		<!-- 分页器 -->
		<el-pagination
			:total="queryParms.total"
			:page-size="queryParms.size"
			:current-page="queryParms.page"
			layout="total, prev, pager, next, sizes"
			@size-change="sizeChange"
			@current-change="pageChange"
		/>

		<!-- 抽屉 -->
		<a-drawer v-model:visible="drawer" :with-header="false" width="90%" :z-index="9" :append-to-body="true">
			<div style="padding: 10px 0 0 30px">
				<div style="margin-bottom: 10px">
					<el-button v-if="actionType !== 'see'" type="primary" @click="save" class="el-icon-circle-check">
						保存</el-button
					>
					<el-button v-if="actionType !== 'see' && actionType !== ''" type="warning" @click="closeDrawer">
						取消</el-button
					>
					<el-button
						v-show="actionType == 'see'"
						type="primary"
						class="el-icon-circle-check"
						@click="actionType = 'edit'"
					>
						编辑</el-button
					>
				</div>

				<el-form
					ref="cmsRef"
					:model="detail"
					:rules="formRules"
					label-position="right"
					label-width="120px"
					size="default"
					:disabled="actionType == 'see'"
				>
					<el-form-item label="标题" prop="title">
						<el-input v-model="detail.title" />
					</el-form-item>
					<el-form-item label="副标题">
						<el-input v-model="detail.subTitle" />
					</el-form-item>

					<el-form-item label="文章分类" prop="type">
						<el-select v-model="detail.type" placeholder="请选择文章分类" clearable>
							<el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.label">
							</el-option>
						</el-select>
					</el-form-item>

					<!-- 标签 -->
					<el-form-item label="标签" class="article-tags">
						<el-select
							v-model="articleTags"
							multiple
							placeholder=""
							clearable
							filterable
							allow-create
							value-key="id"
							@change="selectTag"
							style="width: 100%"
						>
							<el-option
								v-for="item in tagsOptions"
								:key="item.dictValue"
								:label="item.dictLabel"
								:value="item.dictLabel"
							>
							</el-option>
						</el-select>
					</el-form-item>
					<el-form-item label="是否发布">
						<el-radio-group v-model="detail.isShelf">
							<el-radio-button label="1"> 是 </el-radio-button>
							<el-radio-button label="0"> 否 </el-radio-button>
						</el-radio-group>
					</el-form-item>

					<el-form-item label="发布时间">
						<el-date-picker v-model="detail.shelfTime" type="datetime" placeholder="请选择" format="YYYY-MM-DD HH:mm" />
					</el-form-item>

					<el-form-item label="全员可见">
						<el-radio-group v-model="detail.isAuth">
							<el-radio-button label="0"> 是 </el-radio-button>
							<el-radio-button label="1"> 否 </el-radio-button>
						</el-radio-group>
					</el-form-item>

					<el-form-item v-if="detail.isAuth == 1" label="">
						<el-button @click="openTree"> 选择部门</el-button>

						<el-button @click="openRoleUserSelector()"> 选择用户</el-button>
					</el-form-item>

					<el-form-item label="" class="article-auth">
						<el-tag
							v-for="tag in authDepts"
							:key="tag"
							class="mx-1"
							closable
							:disable-transitions="false"
							@close="deptRemove(tag)"
						>
							{{ deptDictionary[tag]?.name || '' }}
						</el-tag>
					</el-form-item>

					<el-form-item label="" class="article-auth">
						<el-tag
							v-for="tag in authUsers"
							:key="tag"
							class="mx-1"
							closable
							:disable-transitions="false"
							@close="userRemove(tag)"
						>
							{{ tag.name }}
						</el-tag>
					</el-form-item>

					<el-form-item label="封面图片">
						<el-upload
							class="cover-uploader"
							:action="fileAction"
							:show-file-list="false"
							:on-success="handleCoverSuccess"
							:before-upload="beforeCoverUpload"
						>
							<img v-if="detail.coverPhoto" :src="detail.coverPhoto" class="cover-photo" />
							<el-icon v-else class="cover-uploader-icon"><Plus /></el-icon>
						</el-upload>
					</el-form-item>

					<el-form-item label="附件">
						<XnNewUpload  v-model="detail.attach"></XnNewUpload >
					</el-form-item>

					<el-form-item label="内容详情" prop="content">
						<div style="border: 1px solid #ccc">
							<Toolbar
								:editor="editorRef"
								:defaultConfig="toolbarConfig"
								:mode="mode"
								style="border-bottom: 1px solid #ccc"
							/>
							<Editor
								:defaultConfig="editorConfig"
								:mode="mode"
								v-model="valueHtml"
								style="height: 600px; overflow-y: hidden"
								@onCreated="handleCreated"
								@onChange="handleChange"
								@onDestroyed="handleDestroyed"
								@onFocus="handleFocus"
								@onBlur="handleBlur"
								@customAlert="customAlert"
								@customPaste="customPaste"
							/>
						</div>
					</el-form-item>
				</el-form>
				<div style="height: 120px"></div>
			</div>
		</a-drawer>

		<!-- 选择部门，用户 -->
		<deptTree ref="deptTreeRef" @setDept="setDept"></deptTree>
		<user-selector-plus
			ref="userselectorPlusRef"
			:org-tree-api="selectorApiFunction.orgTreeApi"
			:user-page-api="selectorApiFunction.userPageApi"
			:checked-user-list-api="selectorApiFunction.checkedUserListApi"
			@onBack="userCallBack"
		/>
	</div>
</template>

<script setup>
	import router from '@/router'
	import deptTree from '@/components/DeptTree/index.vue'
	import userSelectorPlus from '@/components/Selector/userSelectorPlus.vue'
	import dictApi from '@/api/dev/dictApi'
	import roleApi from '@/api/sys/roleApi'
	import {
		getCmsArticlePage,
		getCmsArticleDetail,
		addCmsArticle,
		editCmsArticle,
		deleteCmsArticle,
		articleShelf,
		articleTop
	} from '@/api/yun/cms'
	import { ElMessage, ElMessageBox } from 'element-plus'
	import { Plus } from '@element-plus/icons'
	import { Editor, Toolbar } from '@wangeditor/editor-for-vue'
	import { required } from '@/utils/formRules'
	import _ from 'lodash'
	import pinyin from 'js-pinyin'
	import moment from 'moment'
	import sysConfig from '@/config/index'
	import { Swall } from '@/utils/common'
	import tool from '@/utils/tool'
	import { globalStore } from '@/store'

	const store = globalStore()

	// -----------------------检索部分开始--------------------------
	const baseUrl = import.meta.env.VITE_API_BASEURL
	const queryParms = reactive({
		size: 10,
		page: 0,
		total: 0
	})
	const form = ref({
		keyWord: '',
		type: ''
	})
	function query() {
		queryParms.page = 0
		getTableList()
	}
	function sizeChange(e) {
		queryParms.page = 0
		queryParms.size = e
		getTableList()
	}
	function pageChange(e) {
		queryParms.page = e
		getTableList()
	}
	const tableList = ref()
	const userDictionary = ref(tool.data.get('userDictionary'))
	const sortField = ref('shelfTime')
	const sortOrder = ref('DESCEND')

	async function getTableList() {
		const ret = await getCmsArticlePage({
			searchKey: form.value.keyWord || undefined,
			type: form.value.type || undefined,
			size: queryParms.size,
			current: queryParms.page
		})
		if (ret.code == 200) {
			tableList.value = ret.data.records.map((v) => {
				v.createUserName = v.createUser ? userDictionary.value[v.createUser]?.name : ''
				v.shelfStatus = v.isShelf ? true : false
				v.shelfTimeText = v.shelfTime ? moment(v.shelfTime).format('YYYY-MM-DD HH:mm') : ''

				return v
			})
			queryParms.total = ret.data.total
		}
	}
	// 置顶
	const switchTop = async (state, row) => {
		let params = {
			id: row.id,
			isTop: state
		}
		const ret = await articleTop(params)
		if (ret.code === 200) {
			Swall('success', '操作成功')
			getTableList()
		} else {
			Swall('error', ret.msg)
		}
	}

	// 上架|下架
	const switchChange = async (state, row) => {
		let params = {
			ids: [row.id],
			isShelf: state
		}
		const ret = await articleShelf(params)
		if (ret.code === 200) {
			Swall('success', '操作成功')
			getTableList()
		} else {
			Swall('error', ret.msg)
		}
	}

	// -----------------------检索部分结束--------------------------
	function reset() {
		form.value = {
			keyWord: '',
			type: ''
		}
		query()
	}

	// 发布文章
	// 抽屉部分
	// isShelf 0 未上架，  1 已上架
	// isAuth 0 全员， 1 非全员
	const articleTags = ref([])
	const authDepts = ref([])
	const authUsers = ref([])
	const detail = ref({
		id: null,
		title: '',
		subTitle: '',
		type: '',
		articleAuths: [],
		isAuth: 0,
		isShelf: 0,
		shelfTime: new Date(),
		coverPhoto: '',
		attach: '',
		content: '',
		tags: ''
	})

	const formRules = {
		title: [required('请输入标题')],
		type: [required('请选择分类')],
		content: [required('请输入内容')]
	}
	const leaveFor = (id) => {
		router.push({
			path: '/cms/detail',
			query: {
				id: id
			}
		})
	}
	// 数据重置
	function resetDetail() {
		detail.value = {
			id: null,
			title: '',
			subTitle: '',
			type: '',
			articleAuths: [],
			isAuth: 0,
			isShelf: 0,
			shelfTime: new Date(),
			coverPhoto: '',
			attach: '',
			content: '',
			tags: ''
		}

		currentId.value = null
		articleTags.value = []
		authDepts.value = []
		authUsers.value = []
		valueHtml.value = ''
	}

	// 附件
	const Upload = ref()
	// function setAttachment(obj) {
	// 	detail.value.attach = obj
	// }
	function setAttachments(val, refName) {
		detail.value[`${refName}`] = val
	}

	const currentId = ref(null)
	function addClick() {
		actionType.value = 'edit'
		currentId.value = null
		drawer.value = true

		resetDetail()
	}

	const selectedLen = ref(0)
	const selectedId = ref([])
	function handleSelectionChange(params) {
		selectedLen.value = params.length

		selectedId.value = []
		params.map((item) => {
			selectedId.value.push(item.id)
		})
	}

	// 发布， 下线
	async function handleShelf(status) {
		if (selectedId.value && selectedId.value.length) {
			let params = {
				ids: selectedId.value,
				isShelf: status
			}

			const ret = await articleShelf(params)
			if (ret.code === 200) {
				Swall('success', '操作成功')
				getTableList()
			} else {
				Swall('error', ret.msg)
			}
		} else {
			Swall('error', '请先选择文章')
		}
	}
	async function toEdit(id, type) {
		actionType.value = type
		currentId.value = id
		drawer.value = true

		getDetail()
	}

	// ----------------------- 抽屉 start --------------------------
	const drawer = ref(false)

	function closeDrawer() {
		drawer.value = false
	}
	const actionType = ref('see')
	// const domain = ref(sysConfig.YUN_DOMAIN)
	const domain = ref(baseUrl)
	const fileAction = ref(`${baseUrl}/api/webapp/dev/attachment/fileUpload`)
	const fileList = ref([])
	function beforeCoverUpload(rawFile) {}

	function handleCoverSuccess(res, file) {
		detail.value.coverPhoto = domain.value + res.data[0].url
	}
	function handleRemove() {}

	// ueditor 配置
	// 编辑器实例，必须用 shallowRef，重要！
	const editorRef = shallowRef()
	const mode = ref('default')
	// 内容 HTML
	const valueHtml = ref('')

	const toolbarConfig = {}
	const editorConfig = { placeholder: '', MENU_CONF: {} }

	editorConfig.MENU_CONF['uploadImage'] = {
		server: `${baseUrl}/api/webapp/dev/attachment/fileUpload`,
		fieldName: 'file',
		onSuccess(file, res) {
			// JS 语法
			console.log(`${file.name} 上传成功`, res)
		},
		// 单个文件上传失败
		onFailed(file, res) {
			// JS 语法
			console.log(`${file.name} 上传失败`, res)
		},

		// 上传错误，或者触发 timeout 超时
		onError(file, err, res) {
			// JS 语法
			console.log(`${file.name} 上传出错`, err, res)
		},

		customInsert(res, insertFn) {
			// JS 语法
			// res 即服务端的返回结果
			const data = res.data[0]
			let url = domain.value + data.url
			let alt = data.name
			let href = domain.value + data.url
			// 从 res 中找到 url alt href ，然后插入图片
			insertFn(url, alt, href)
		}
	}

	// 组件销毁时，也及时销毁编辑器，重要！
	onBeforeUnmount(() => {
		const editor = editorRef.value
		if (editor == null) return
		editor.destroy()
	})

	// 编辑器回调函数
	const handleCreated = (editor) => {
		editorRef.value = editor // 记录 editor 实例，重要！
	}
	const handleChange = (editor) => {
		console.log('change:', editor.getHtml())
	}
	const handleDestroyed = (editor) => {
		console.log('destroyed', editor)
	}
	const handleFocus = (editor) => {
		console.log('focus', editor)
	}
	const handleBlur = (editor) => {
		console.log('blur', editor)
	}
	const customAlert = (info, type) => {
		alert(`【自定义提示】${type} - ${info}`)
	}
	const customPaste = (editor, event, callback) => {
		// 自定义插入内容
		// editor.insertText('xxx')

		// 返回值（注意，vue 事件的返回值，不能用 return）
		// callback(false) // 返回 false ，阻止默认粘贴行为
		callback(true) // 返回 true ，继续默认的粘贴行为
	}

	const insertText = () => {
		const editor = editorRef.value
		if (editor == null) return

		editor.insertText('hello world')
	}

	const printHtml = () => {
		const editor = editorRef.value
		if (editor == null) return
	}

	// 编辑器禁用，激活
	const disable = () => {
		const editor = editorRef.value
		if (editor == null) return
		editor.disable()
	}

	const enable = () => {
		const editor = editorRef.value
		if (editor == null) return
		editor.enable()
	}

	watchEffect(() => {
		if (actionType.value == 'edit') {
			enable()
		} else {
			disable()
		}
	})

	// 下拉框
	const typeOptions = ref(tool.dictList('CMSCATE'))
	const tagsOptions = ref([])
	const tagParentid = ref(null)

	// 获取标签字典
	const getDictTree = () => {
		dictApi.dictTree({ category: 'BIZ' }).then((resp) => {
			resp.map((item) => {
				if (item.dictValue === 'TAGS') {
					tagParentid.value = item.id

					tagsOptions.value = item.children
				}
			})
		})
	}

	function selectTag(val) {
		// val 是所有数据，取最后一个
		if (val && val.length) {
			const activeTag = val[val.length - 1]

			let flag = false
			for (let i = 0; i < tagsOptions.value.length; i++) {
				if (activeTag === tagsOptions.value[i].dictLabel) {
					flag = true
					break
				}
			}

			// 添加新标签
			if (!flag) {
				const params = {
					category: 'BIZ',
					parentId: tagParentid.value,
					dictLabel: activeTag,
					dictValue: pinyin.getFullChars(activeTag),
					sortCode: 99
				}

				dictApi.submitForm(params, true).then((resp) => {
					nextTick(() => {
						getDictTree()
					})
				})
			}
		}
	}

	async function getDetail() {
		// type 1个人 2部门
		authDepts.value = []
		authUsers.value = []
		if (currentId.value) {
			const ret = await getCmsArticleDetail({ id: currentId.value })
			if (ret.code === 200) {
				detail.value = { ...ret.data }
				if (ret.data.tags && ret.data.tags.length) {
					articleTags.value = ret.data.tags.split(',')
				} else {
					articleTags.value = []
				}

				valueHtml.value = ret.data.content
				ret.data.articleAuths.map((item) => {
					if (item.type === '1') {
						let elm = {
							id: item.objId,
							name: userDictionary.value[item.objId]?.name || ''
						}

						authUsers.value.push(elm)
					}

					if (item.type === '2') {
						authDepts.value.push(item.objId)
					}
				})

				nextTick(() => {
					Upload.value.getFileById(detail.value.attach)
					disable()
				})
			} else {
				Swall('error', ret.msg)
			}
		} else {
			Swall('error', '参数错误')
		}
	}

	// 保存
	const cmsRef = ref()
	async function save() {
		detail.value.content = valueHtml.value
		let authElement = []
		// detail.value.articleAuths = []

		let objDict = _.keyBy(detail.value.articleAuths, 'objId')

		// type 1个人 2部门
		if (articleTags.value && articleTags.value.length) {
			detail.value.tags = articleTags.value.toString()
		}

		if (authDepts.value && authDepts.value.length) {
			authDepts.value.map((item) => {
				let elm = {
					articleId: currentId.value,
					type: '2',
					objId: item
				}

				if (objDict && objDict[item]) {
					elm.id = objDict[item].id
				}
				authElement.push(elm)
			})
		}

		if (authUsers.value && authUsers.value.length) {
			authUsers.value.map((item) => {
				let elm = {
					articleId: currentId.value,
					type: '1',
					objId: item.id
				}

				if (objDict && objDict[item.id]) {
					elm.id = objDict[item.id].id
				}
				authElement.push(elm)
			})
		}

		detail.value.articleAuths = authElement

		// 发布时间
		detail.value.shelfTime = detail.value.shelfTime
			? moment(detail.value.shelfTime).format('YYYY-MM-DD HH:mm:ss')
			: moment().format('YYYY-MM-DD HH:mm:ss')

		cmsRef.value.validate(async (valid) => {
			console.log('v', valid)
			if (valid) {
				const ret = currentId.value ? await editCmsArticle(detail.value) : await addCmsArticle(detail.value)
				if (ret.code == 200) {
					Swall('success', '操作成功')

					drawer.value = false
					getTableList()
				} else {
					Swall('error', ret.msg)
				}
			} else {
				return
			}
		})
	}

	function del(id) {
		ElMessageBox.confirm('确定删除吗?', '提示', {
			confirmButtonText: '确定',
			cancelButtonText: '取消',
			type: 'warning'
		})
			.then(async () => {
				const ret = await deleteCmsArticle([{ id: id }])
				if (ret.code == 200) {
					Swall('success', '操作成功')
					query()
				}
			})
			.catch(() => {})
	}

	// 选择部门，用户
	const deptTreeRef = ref()
	const deptDictionary = ref(tool.data.get('deptDictionary'))
	function openTree() {
		deptTreeRef.value.visibleZhuanfa = true
	}
	function setDept(val) {
		authDepts.value = val
	}

	const deptRemove = (dept) => {
		authDepts.value = authDepts.value.filter((item) => {
			return item !== dept
		})
	}
	// 打开用户选择器
	// 记录数据
	// const recordCacheData = ref({})
	const openRoleUserSelector = () => {
		// 打开人员选择器的时候，缓存一个记录数据
		// recordCacheData.value = {}
		userselectorPlusRef.value.showUserPlusModal([])
	}
	// 人员选择器回调
	const userCallBack = (value) => {
		authUsers.value = authUsers.value.concat(value)
	}

	const userRemove = (user) => {
		authUsers.value = authUsers.value.filter((item) => {
			return item.id !== user.id
		})
	}

	// 传递设计器需要的API
	const userselectorPlusRef = ref()
	const selectorApiFunction = {
		orgTreeApi: (param) => {
			return roleApi.roleOrgTreeSelector(param).then((data) => {
				return Promise.resolve(data)
			})
		},
		userPageApi: (param) => {
			console.log('page', param)
			return roleApi.roleUserSelector(param).then((data) => {
				return Promise.resolve(data)
			})
		},
		checkedUserListApi: (param) => {
			return userCenterApi.userCenterGetUserListByIdList(param).then((data) => {
				return Promise.resolve(data)
			})
		}
	}

	onMounted(async () => {
		getDictTree()
		query()
	})
</script>

<style lang="scss" scoped>
	.article-auth .el-tag {
		margin-top: 8px;
	}
	.cover-photo {
		width: 220px;
	}
	.cover-uploader-icon {
		font-size: 160px;
		color: #dcdcdc;
		border: 2px dotted grey;
	}
</style>
