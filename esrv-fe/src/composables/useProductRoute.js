import { computed } from "vue";
import { useRoute } from "vue-router";

/**
 * 判斷當前 route 是否屬於特定 productKey
 *
 * @param productKey type string | string[]
 */

export function useProductRoute(productKey) {
  const route = useRoute();
  const keys = Array.isArray(productKey) ? productKey : [productKey];

  const isProduct = computed(() => {
    return keys.some((key) => route.path.startsWith(`/${key}/`));
  });
  return { isProduct };
}
