<template>
  <div>
    <ul class="city-selector">
      <li @click="selectCity(city)" :class="{ isSelected: city.selected }" v-for="city in cities" :key="city.code">
        {{ city.label }}</li>
    </ul>
  </div>
</template>

<script setup>
import { ref } from 'vue';
function selectCity(city) {
  city.selected = !city.selected;
  emit('selectCity', city);
}

const emit = defineEmits(['selectCity'])


const cities = ref([{ code: "Seoul", label: "Seoul", selected: false },
{ code: "Tokyo", label: "Tokyo", selected: false },
{ code: "London", label: "London", selected: false },
{ code: "New York", label: "New York", selected: false },
{ code: "Busan", label: "Busan", selected: false },
])
</script>

<style scoped>
.city-selector {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
}

.city-selector li {
  display: flex;
  justify-content: center;
  align-items: center;
  border: 0.05em solid cornflowerblue;
  padding: 0.3em;
  cursor: pointer;
}

.isSelected {
  background: grey;
  color: azure;
}
</style>