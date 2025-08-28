<template>
	<div>
        <!-- -----------------------搜索栏开始-------------------------- -->
        <el-form :model="form" inline>
            <el-form-item>
                <el-input placeholder="请输入关键词" v-model="form.searchKey"></el-input>
            </el-form-item>
            <el-form-item>
                <el-input placeholder="项目负责人" v-model="form.searchKey"></el-input>
            </el-form-item>
            <el-form-item>
                <el-input placeholder="项目来源" v-model="form.searchKey"></el-input>
            </el-form-item>
            <el-form-item>
                <el-input placeholder="备注" v-model="form.searchKey"></el-input>
            </el-form-item>
            <!-- 时间选择器 -->
            <el-form-item class="example-basic">
                <el-time-picker v-model="value1" placeholder="开始时间" />
                <el-time-picker v-model="value2" arrow-control placeholder="结束时间" />
            </el-form-item>
            <el-form-item>
                <el-button type="primary">查询</el-button>
                <el-button>重置</el-button>
            </el-form-item>
        </el-form>
        <!-- -----------搜索栏结束------------------------- -->
        <el-table :data="tableList" border :headerCellStyle="{ backgroundColor: '#f5f5f5' }" class="tableAuto">
            <el-table-column
                v-for="item in ChartreviewHeaders"
                :key="item.key"
                :prop="item.prop"
                :label="item.label"
            />
            <el-table-column label="操作" />
        </el-table>
        <!-- -----------表单结束------------------------- -->
        <el-pagination
			background layout="prev, pager, next" :total="1000" 
		/>
	</div>
</template>

<script setup>
	import { ChartreviewHeaders } from '@/views/drawingManage/constants.js'
	const form = reactive({
		searchKey: ''
	})
	// 时间选择器
	import { ref } from 'vue'
	const value1 = ref()
	const value2 = ref()
    const tableList = ref([])

</script>
<!-- 时间选择器 -->
<style>
	.example-basic .el-date-editor {
		margin: 8px;
	}
</style>
