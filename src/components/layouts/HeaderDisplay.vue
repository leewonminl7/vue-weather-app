<template>
  <div>
    <header class="header">
      <h2>Weather Application</h2>
      <p>welcome, {{ name }}</p>
    </header>
  </div>
</template>

<script setup>
const name = "leewon"
</script>

<style scoped>
.header {
  background: linear-gradient(15deg, #6dd5ed, #2193b0);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1em;
}

.header h2 {
  color: #fff;
}

.header p {
  font-size: 18px;
  color: #fff;
}
</style>