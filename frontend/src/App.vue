<script setup>
import { ref, onMounted } from "vue";
import axios from "axios";

const items = ref([]);
const name = ref("");
const description = ref("");
const editingId = ref(null);

const fetchItems = async () => {
  try {
    const response = await axios.get("http://localhost:3000/api/items");
    items.value = response.data;
  } catch (error) {
    console.error(error);
  }
};

const addItem = async () => {
  try {
    await axios.post("http://localhost:3000/api/items", {
      name: name.value,
      description: description.value,
    });

    name.value = "";
    description.value = "";

    fetchItems();
  } catch (error) {
    console.error(error);
  }
};

const editItem = (item) => {
  editingId.value = item.id;
  name.value = item.name;
  description.value = item.description;
};

const updateItem = async () => {
  try {
    await axios.put(`http://localhost:3000/api/items/${editingId.value}`, {
      name: name.value,
      description: description.value,
    });

    editingId.value = null;
    name.value = "";
    description.value = "";

    fetchItems();
  } catch (error) {
    console.error(error);
  }
};

const deleteItem = async (id) => {
  try {
    await axios.delete(`http://localhost:3000/api/items/${id}`);
    fetchItems();
  } catch (error) {
    console.error(error);
  }
};

onMounted(fetchItems);
</script>

<template>
  <div style="padding:20px">

    <h1>Computer Room Management System</h1>

    <h2>Chaiyawat Phongkaew</h2>

    <h3>168319010008</h3>

    <hr>

    <h3>เพิ่มข้อมูล</h3>

    <input
      v-model="name"
      placeholder="Name"
    />

    <input
      v-model="description"
      placeholder="Description"
    />

    <button
  v-if="editingId === null"
  @click="addItem"
>
  Add
</button>

<button
  v-else
  @click="updateItem"
>
  Update
</button>
    <hr>

    <table border="1" cellpadding="8">
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Description</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="item in items"
          :key="item.id"
        >
          <td>{{ item.id }}</td>
          <td>{{ item.name }}</td>
          <td>{{ item.description }}</td>
          <td>
          <button @click="editItem(item)">
          Edit
       </button>

        <button @click="deleteItem(item.id)">
      Delete
      </button>
</td>
        </tr>
      </tbody>

    </table>

  </div>
</template>