<template>
  <div class="weather-wrapper">
    <ContentHeader />
    <CitySelector @selectCity="handleCity" />
    <WeatherList :weatherList="weatherList" />
  </div>
</template>

<script setup>
import { getInfo } from '@/composables/weatherComposables';
import ContentHeader from './ContentHeader.vue';
import CitySelector from './CitySelector.vue';
import WeatherList from './WeatherList.vue';
import { ref } from 'vue';
const { getWeatherInfo } = getInfo()
async function handleCity(city) {
  if (city.selected) {
    const weather = await getWeatherInfo(city);
    weatherList.value.push(weather);
  } else {
    const index = weatherList.value.findIndex(weather => weather.code === city.code)
    weatherList.value.splice(index, 1);
  }
}
const weatherList = ref([])


</script>

<style scoped>
</style>