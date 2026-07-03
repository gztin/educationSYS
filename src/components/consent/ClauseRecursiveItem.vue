<template>
  <!-- <pre>{{ item }}</pre> -->
  <li class="clause-item">
    <!-- 主標題文字 -->
    <p v-if="item.link" class="paragraph">
      {{ item.text }}
      <a
        :href="item.link.url"
        target="_blank"
        rel="noopener noreferrer"
        class="blue tB"
      >
        {{ item.link.label }}
      </a>
      {{ item.suffix }}
    </p>
    <p v-if="item.title" class="paragraph">{{ item.title }}</p>
    <p v-if="item.text" class="paragraph">{{ item.text }}</p>
    <p v-if="item.content" class="paragraph">
      <template v-if="item?.content.type == 'suffix'">
        {{ item.content.text }}
        <a
          :href="item.content.link.url"
          target="_blank"
          rel="noopener noreferrer"
          class="blue tB"
        >
          {{ item.content.link.label }}
        </a>
        {{ item.content.suffix }}
      </template>
      <template v-else>
        {{ item.content }}
      </template>
    </p>

    <!--  URL 型 childList -->
    <ul
      v-if="item.childList && item.childList[0]?.type === 'url'"
      class="link-list"
    >
      <li v-for="(link, index) in item.childList" :key="'url-' + index">
        <a :href="link.url" :target="link.target || '_blank'" class="blue">
          {{ link.label }}
        </a>
      </li>
    </ul>

    <!-- 表格資料 -->
    <table
      v-if="item.childList && item.childList[0]?.type === 'table'"
      class="society"
      border="1"
    >
      <thead>
        <tr>
          <th
            v-for="(header, index) in item.childList[0].table.headers"
            :key="'th-' + index"
            :width="header.width"
          >
            {{ header.text }}
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="(row, rowIndex) in item.childList[0].table.rows"
          :key="'tr-' + rowIndex"
        >
          <template
            v-for="(cell, cellIndex) in row"
            :key="'td-' + rowIndex + '-' + cellIndex"
          >
            <td :rowspan="cell.rowspan">
              <p
                v-for="(item, itemIndex) in cell.content"
                :key="'p-' + itemIndex"
              >
                {{ item }}
              </p>
            </td>
          </template>
        </tr>
      </tbody>
    </table>
    <!--  遞迴渲染更深層 childList -->
    <ul v-else-if="item.childList" class="nested-list">
      <ClauseRecursiveItem
        v-for="(child, index) in item.childList"
        :key="'child-' + index"
        :item="child"
      />
    </ul>
  </li>
</template>

<script setup>
defineProps({ item: Object });
</script>
<style scoped>
ul {
  list-style-type: none;
}
.clause-item {
  margin-bottom: 12px;
}

.clause-item > .paragraph {
  margin-bottom: 8px;
  color: #333;
}

.nested-list {
  padding-left: 1.2rem;
  margin-top: 8px;
  margin-bottom: 8px;
}

.nested-list li {
  margin-bottom: 6px;
}

.link-list {
  padding-left: 1rem;
  margin: 4px 0;
  list-style-type: none;
}

.link-list li a {
  color: #0081cc;
  text-decoration: underline;
}

.link-list li {
  margin-bottom: 2px;
}

p {
  font-size: 14px;
}

.th-cell,
.td-cell {
  border: 1px solid black;
  padding: 8px 12px;
  vertical-align: top;
}

.cell-paragraph {
  text-align: left;
  margin: 0;
}

.society {
  border-collapse: collapse;
  border: 1px solid black;
  margin: 1% auto;
  width: 97%;
}

.society th {
  background-color: #d9d9d9;
  border-bottom: 1px solid black;
  border-right: 1px solid black;
  padding: 3px 20px;
}

.society td {
  border-right: 1px solid black;
  border-bottom: 1px solid black;
  padding: 0;
}

.society td p {
  text-align: left;
  padding-left: 10px;
}
</style>
