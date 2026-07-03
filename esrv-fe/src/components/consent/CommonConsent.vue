<template>
  <div class="inner_box">
    <!-- 頁面標題 -->
    <div v-if="props.title" class="consent-title">
      <h5 class="tit">
        <span>{{ props.title }}</span>
      </h5>
    </div>
    <!-- description -->
    <p class="paragraph">
      {{ props.description }}
    </p>

    <!-- 條款區塊 -->
    <template
      v-for="(section, sectionIndex) in props.contentList"
      :key="'section-' + sectionIndex"
    >
      <!-- 條款標題 -->
      <p class="blue">{{ section.title }}</p>

      <!-- 條款內容陣列 -->
      <template
        v-for="(content, contentIndex) in section.contents"
        :key="'content-' + contentIndex"
      >
        <!-- 一般段落 -->
        <p class="paragraph" v-if="content.type === 'text' && content.content">
          {{ content.content }}
        </p>
        <!-- 動態 radioButton 元件 -->
        <radioButton
          v-if="content.type === 'radio'"
          :options="content.options"
          v-model="modelSelected"
        />
        <!-- 表格資料 -->
        <table v-if="content.type === 'table'" class="society" border="1">
          <thead>
            <tr>
              <th
                class="society-th"
                v-for="(header, index) in content.table.headers"
                :key="'th-' + index"
                :width="header?.width"
              >
                {{ header.text }}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
              v-for="(row, rowIndex) in content.table.rows"
              :key="'tr-' + rowIndex"
            >
              <template
                v-for="(cell, cellIndex) in row"
                :key="'td-' + rowIndex + '-' + cellIndex"
              >
                <td :rowspan="cell.rowspan" class="society-td">
                  <p
                    v-for="(item, itemIndex) in cell.content"
                    :key="'p-' + itemIndex"
                    :style="item?.customStyle"
                    :class="item?.type ? item.type : 'default'"
                  >
                    {{ item.text }}
                  </p>
                </td>
              </template>
            </tr>
          </tbody>
        </table>
        <!-- 條列清單 (有序) -->
        <ol v-if="content.type === 'number'" :class="['num', content.userChineseNumber ? 'cjk': '']" >
          <ClauseRecursiveItem
            v-for="(numberItem, index) in content.numberList"
            :key="'num-' + index"
            :item="numberItem"
          />
        </ol>
      </template>
    </template>
  </div>
</template>
<script setup>
const props = defineProps({
  title: {
    type: String,
    default: "",
  },
  description: {
    type: String,
    default: "",
  },
  contentList: {
    type: Array,
    default: () => [],
  },
});
const modelSelected = defineModel();
</script>

<style scoped>
.consent-title {
  background-color: #fff;
  padding: 20px 20px 0px 20px;
}
h5.tit {
  position: relative;
  font-size: 20px;
  margin: 0 0 20px;
  color: #bb9157;
}

h5.tit::before {
  content: "";
  position: absolute;
  left: -1rem;
  top: 0;
  bottom: 0;
  width: 4px;
  background-color: #bb9157;
}

.inner_box {
  padding: 1rem 2rem;
}

p {
  font-size: 14px;
  margin: 0 0 15px 0;
}

p.blue {
  color: #0081cc;
  font-weight: bold;
  margin-top: 8px; /* 原本可能太小，這樣比較舒服 */
  margin-bottom: 8px;
  font-size: 18px;
}
a {
  color: #0081cc;
}

.paragraph {
  margin: 0;
  text-align: justify;
  text-justify: distribute;
  color: #333;
}

.num {
  padding-left: 1.2rem;
  margin-top: 8px;
  margin-bottom: 16px;
}

ol.num.cjk {
  list-style-type: cjk-ideographic;
  margin-left: 1.5rem;
}

.link-list {
  padding-left: 0.75rem;
  margin-top: 4px;
  margin-bottom: 4px;
  list-style-type: none; /* 不要原生的圓點 */
}

.link-list li {
  margin-bottom: 2px;
  color: #005bac;
}

.society {
  border-collapse: collapse;
  border: 1px solid black;
  margin: 1% auto;
  width: 97%;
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
.nested-list {
  padding-left: 1rem;
}
</style>
