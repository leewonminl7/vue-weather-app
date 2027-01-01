<template>
  <div>
    <li class="weather-item">
      <h3>{{ weather.label }}</h3>
      <p class="temperature">{{ weather.temperature }} &deg;c</p>
      <p class="info">
        <img :src="weather.icon" alt="any">
        <span>humidity - {{ weather.humidity }}</span>
        <span>wind - {{ weather.wind }}</span>
      </p>
    </li>

  </div>
</template>

<script setup>
const props = defineProps({
  weather: {
    type: Object,
    default: {
      label: "Seoul",
      code: "Seoul",
      temperature: 20,
      humidity: 15,
      wind: 1.5
    }
  }
})
</script>

<style scoped>
.weather-item {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: 1px solid #efefef;
  padding: 0.5em
}

.weather-item h3 {
  font-size: 14px;
  color: grey;
}

.temperature {
  font-size: 36px;
}

.info {
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 12px;
}

.info * {
  margin-right: 0.4em;
}
</style>