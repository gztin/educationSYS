import { defineStore } from "pinia";
import { ref } from "vue";

export const useToastStore = defineStore("toast", () => {
  const toasts = ref([]);
  let seed = 0;

  const remove = (id) => {
	toasts.value = toasts.value.filter(t => t.id !== id)
  }

  const add = ({ type = 'info', message = '', duration = 1500 }) => {
	const id = seed++;

	//clear
	toasts.value = [];
	
	toasts.value.push({id, type, message });
	
	if(duration > 0) {
		setTimeout(() => remove(id), duration)
	}
  }

  return {
	toasts,
	add, 
	remove
  }
});

  
