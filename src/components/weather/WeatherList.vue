<template>
  <div>
    <ul class="weather-list">
      <WeatherItem v-for="weather in weatherList" :key="weather.code" :weather="weather" />
    </ul>
  </div>
</template>

<script setup>
import WeatherItem from './WeatherItem.vue';
const props = defineProps({
  weatherList: {
    type: Array
  }
})
</script>

<style scoped>
.weather-list {
  display: grid;
  margin-top: 1em;
  grid-template-columns: repeat(4, 1fr);
  grid-gap: 1em;
}
</style>