export const insUnitOptions = [
	{ value: '总部' },
	{ value: '分公司' },
	{ value: '暂未参保' },
	{ value: '退休返聘不参保' }
]
export const highTitleLeverOptions = [
	{ value: '正高级工程师' },
	{ value: '高级工程师' },
	{ value: '工程师' },
	{ value: '助理工程师' },
	{ value: '无' },
	{ value: '其他' }
]

// 总部人员
export const columns = [
	{
		title: '档案号',
		dataIndex: 'fileNo',
		fixed: 'left',
		width: 100
	},
	{
		title: '姓名',
		dataIndex: 'name',
		ellipsis: true,
		fixed: 'left',
		width: 100
	},
	{
		title: '电话',
		dataIndex: 'phone',
		ellipsis: true
	},
	{
		width: 100,
		title: '性别',
		dataIndex: 'sex'
	},
	{
		title: '身份证号',
		dataIndex: 'idNumber',
		width: '180px'
	},
	{
		width: 100,
		title: '入职日期',
		ellipsis: true,
		dataIndex: 'hireDate'
	},
	{
		width: 100,
		title: '转正时间',
		ellipsis: true,
		dataIndex: 'positiveTime'
	},
	{
		title: '部门',
		dataIndex: 'dept',
		width: '220px'
	},
	{
		title: '职务',
		dataIndex: 'duty',
		ellipsis: true,
		width: '150px'
	},
	{
		width: 100,
		title: '入职司龄',
		ellipsis: true,
		dataIndex: 'enterage'
	},
	{
		width: 100,
		title: '转正司龄',
		ellipsis: true,
		dataIndex: 'positiveAge'
	},
	{
		width: 100,
		title: '用工性质',
		dataIndex: 'employNature'
	}
]

export const fields = [
	'sex',
	'idNumber',
	'age',
	'politicsStatus',
	'origo',
	'census',
	'phone',
	'email',
	'highestEducation',
	'graduateSchool',
	'major',
	'maritalStatus',
	'address',
	'firstDegree',
	'firstDegreeClass',
	'firstGraduateSchool',
	'firstMajor',
	'secondDegree',
	'secondDegreeClass',
	'secondGraduateSchool',
	'secondMajor',
	'thirdDegree',
	'thirdDegreeClass',
	'thirdGraduateSchool',
	'thirdMajor',
	'workExperience'
]

/**
<h4>职称信息 Positional Titles</h4>
<JkDynamicTable v-model="formData.personnelFileTitleList">
	<el-table-column label="职称等级">
		<template #default="scope">
			<el-select v-model="scope.row.titleLever" placeholder="" filterable>
				<el-option value="技术员"></el-option>
				<el-option value="助理工程师"></el-option>
				<el-option value="工程师"></el-option>
				<el-option value="高级工程师"></el-option>
				<el-option value="正高级工程师"></el-option>
			</el-select>
		</template>
	</el-table-column>
	<el-table-column label="职称专业">
		<template #default="scope">
			<el-input v-model="scope.row.titleProfession"></el-input>
		</template>
	</el-table-column>
	<el-table-column label="职称编号">
		<template #default="scope">
			<el-input v-model="scope.row.titleNo"></el-input>
		</template>
	</el-table-column>
	<el-table-column label="发证日期">
		<template #default="scope">
			<el-date-picker
				type="date"
				v-model="scope.row.certificateDate"
				placeholder="选择日期"
				value-format="YYYY-MM-DD"
			></el-date-picker>
		</template>
	</el-table-column>
	<el-table-column label="发证机关">
		<template #default="scope">
			<el-input v-model="scope.row.reviewOrgan"></el-input>
		</template>
	</el-table-column>
	<el-table-column label="附件" width="200">
		<template #default="scope">
			<XnNewUpload :limitNumber="1" v-model="scope.row.attachments"></XnNewUpload>
		</template>
	</el-table-column>
</JkDynamicTable>
<h4>证书信息 Certificate Information</h4>
<JkDynamicTable v-model="formData.personnelFileCertList">
	<el-table-column label="证书类别">
		<template #default="scope">
			<el-input v-model="scope.row.certType"> </el-input>
		</template>
	</el-table-column>
	<el-table-column label="工种/专业">
		<template #default="scope">
			<el-input v-model="scope.row.major"></el-input>
		</template>
	</el-table-column>
	<el-table-column label="证书号">
		<template #default="scope">
			<el-input v-model="scope.row.certNo"></el-input>
		</template>
	</el-table-column>
	<el-table-column label="印章号">
		<template #default="scope">
			<el-input v-model="scope.row.stampNo"></el-input>
		</template>
	</el-table-column>
	<el-table-column label="有效期至">
		<template #default="scope">
			<el-date-picker
				type="date"
				v-model="scope.row.invalidDate"
				placeholder="选择日期"
				value-format="YYYY-MM-DD"
			></el-date-picker>
		</template>
	</el-table-column>
	<el-table-column label="附件" width="200">
		<template #default="scope">
			<XnNewUpload :limitNumber="1" v-model="scope.row.attachments"></XnNewUpload>
		</template>
	</el-table-column>
</JkDynamicTable> 
 */
